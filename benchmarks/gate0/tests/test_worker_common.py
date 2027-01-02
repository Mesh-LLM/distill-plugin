"""Unit tests for shared `worker_common` domain models and injected CUDA stage runner."""

from __future__ import annotations

import importlib.util
import io
import json
import math
import os
import tempfile
import unittest
from pathlib import Path
from typing import Any
from unittest import mock

from mesh_moa_distill.worker_common import (
    EnvelopeError,
    StageTelemetry,
    WorkerJobEnvelope,
    atomic_replace_adapter_dir,
    read_json_dict,
    read_stage_stamp_telemetry,
    run_worker_cli,
    write_in_progress_stage,
    write_stage_stamp,
)


def _load_cuda_worker_module() -> Any:
    worker_path = Path(__file__).resolve().parents[3] / "workers" / "cuda-qlora" / "worker.py"
    spec_obj = importlib.util.spec_from_file_location("cuda_qlora_worker_di", worker_path)
    assert spec_obj is not None and spec_obj.loader is not None
    mod = importlib.util.module_from_spec(spec_obj)
    spec_obj.loader.exec_module(mod)
    return mod


def _sample_envelope_dict(root: Path) -> dict[str, object]:
    sft_file = root / "train_sft.jsonl"
    sft_file.write_text('{"messages":[]}\n', encoding="utf-8")
    return {
        "job_id": "job-di-1",
        "spec": {
            "base_model": "Qwen/Qwen3-4B",
            "train_sft_path": str(sft_file),
            "output_dir": str(root / "out"),
            "max_seq_len": 1024,
            "lora_r": 8,
            "lora_alpha": 16,
            "learning_rate": 5e-5,
            "sft_epochs": 2,
            "checkpoint_interval_steps": 10,
        },
    }


class WorkerCommonTests(unittest.TestCase):
    def test_envelope_validation_rejects_malformed_and_bool_fields(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            valid = _sample_envelope_dict(Path(tmp))
            parsed = WorkerJobEnvelope.from_dict(valid)
            self.assertEqual(parsed.job_id, "job-di-1")
            self.assertEqual(parsed.spec.max_seq_len, 1024)
            self.assertEqual(parsed.spec.checkpoint_interval_steps, 10)
            self.assertAlmostEqual(parsed.spec.dpo_beta, 0.1)

            bad_bool = json.loads(json.dumps(valid))
            bad_bool["spec"]["max_seq_len"] = True
            with self.assertRaises(EnvelopeError):
                WorkerJobEnvelope.from_dict(bad_bool)

            bad_lr = json.loads(json.dumps(valid))
            bad_lr["spec"]["learning_rate"] = math.nan
            with self.assertRaises(EnvelopeError):
                WorkerJobEnvelope.from_dict(bad_lr)

            bad_empty_model = json.loads(json.dumps(valid))
            bad_empty_model["spec"]["base_model"] = "   "
            with self.assertRaises(EnvelopeError):
                WorkerJobEnvelope.from_dict(bad_empty_model)

            # SFT-only jobs (train_dpo_path absent) allow dpo_epochs=0; DPO jobs require dpo_epochs > 0.
            sft_zero_dpo = json.loads(json.dumps(valid))
            sft_zero_dpo["spec"]["dpo_epochs"] = 0
            parsed_zero = WorkerJobEnvelope.from_dict(sft_zero_dpo)
            self.assertEqual(parsed_zero.spec.dpo_epochs, 0)

            dpo_zero = json.loads(json.dumps(valid))
            dpo_zero["spec"]["train_dpo_path"] = str(Path(tmp) / "train_dpo.jsonl")
            dpo_zero["spec"]["dpo_epochs"] = 0
            with self.assertRaises(EnvelopeError):
                WorkerJobEnvelope.from_dict(dpo_zero)

            # Whitespace-only paths must be preserved (never silently dropped to None).
            ws_paths = json.loads(json.dumps(valid))
            ws_paths["spec"]["val_sft_path"] = " "
            ws_paths["spec"]["train_dpo_path"] = " "
            parsed_ws = WorkerJobEnvelope.from_dict(ws_paths)
            self.assertEqual(parsed_ws.spec.val_sft_path, Path(" "))
            self.assertEqual(parsed_ws.spec.train_dpo_path, Path(" "))
            with self.assertRaises(FileNotFoundError):
                parsed_ws.spec.require_valid_val_sft_path()

        with self.assertRaises(EnvelopeError):
            WorkerJobEnvelope.read_from_stdin(io.StringIO("{not json"))
        with self.assertRaises(EnvelopeError):
            WorkerJobEnvelope.read_from_stdin(io.StringIO('{"spec": "wrong"}\n'))

    def test_stage_telemetry_filtering_and_stamp_roundtrip(self) -> None:
        tel = StageTelemetry()
        tel.record_tokens_per_sec(150.0)
        tel.record_tokens_per_sec(-10.0)
        tel.record_tokens_per_sec(math.inf)
        tel.record_tokens_per_sec(250.0)
        tel.record_peak_mem_mib(4096)
        tel.record_peak_mem_mib(2048)
        self.assertEqual(tel.mean_tokens_per_sec(), 200.0)
        self.assertEqual(tel.peak_mem_mib, 4096)

        with tempfile.TemporaryDirectory() as tmp:
            adapter_dir = Path(tmp) / "adapter"
            adapter_dir.mkdir()
            write_stage_stamp(adapter_dir, "digest-123", telemetry=tel)
            loaded = read_stage_stamp_telemetry(adapter_dir)
            self.assertEqual(loaded.tokens_per_sec_samples, [150.0, 250.0])
            self.assertEqual(loaded.peak_mem_mib, 4096)

    def test_run_worker_cli_exit_codes_for_invalid_json_and_missing_module(self) -> None:
        self.assertEqual(
            run_worker_cli(lambda _env: None, backend="cuda", stdin=io.StringIO("")),
            2,
        )
        with tempfile.TemporaryDirectory() as tmp:
            line = json.dumps(_sample_envelope_dict(Path(tmp))) + "\n"

            def _raise_missing(_env: WorkerJobEnvelope) -> None:
                raise ModuleNotFoundError("No module named 'torch'", name="torch")

            self.assertEqual(
                run_worker_cli(_raise_missing, backend="cuda", stdin=io.StringIO(line)),
                3,
            )

    def test_cuda_worker_injected_runner_recovers_valid_checkpoint_and_prunes_truncated(
        self,
    ) -> None:
        cuda_mod = _load_cuda_worker_module()
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            env_dict = _sample_envelope_dict(root)
            job = WorkerJobEnvelope.from_dict(env_dict)
            out_dir = job.spec.output_dir
            sft_dir = out_dir / "sft"

            # Prepare an in-progress SFT stage with one valid checkpoint-10 and one truncated checkpoint-20.
            preset = cuda_mod._select_preset()
            sft_sha = cuda_mod.sha256_file(job.spec.train_sft_path)
            sft_digest = cuda_mod._sft_stage_digest(job, preset, sft_sha, "")
            write_in_progress_stage(sft_dir, sft_digest)

            ckpt_valid = sft_dir / "checkpoint-10"
            ckpt_valid.mkdir(parents=True)
            (ckpt_valid / "trainer_state.json").write_text('{"global_step": 10}', encoding="utf-8")
            for fname in ("adapter_model.safetensors", "adapter_config.json", "optimizer.pt"):
                (ckpt_valid / fname).write_bytes(b"ok")

            ckpt_truncated = sft_dir / "checkpoint-20"
            ckpt_truncated.mkdir(parents=True)
            (ckpt_truncated / "trainer_state.json").write_text("{truncated", encoding="utf-8")

            recorded_sft_argv: list[str] = []
            recorded_fuse_argv: list[str] = []

            class _FakeRunner:
                def run_sft(self, argv: list[str]) -> int:
                    recorded_sft_argv.extend(argv)
                    ad = sft_dir / "adapter"
                    ad.mkdir(parents=True, exist_ok=True)
                    for fname in (
                        "adapter_model.safetensors",
                        "adapter_config.json",
                        "tokenizer_config.json",
                    ):
                        (ad / fname).write_text("{}", encoding="utf-8")
                    return 0

                def run_dpo(self, argv: list[str]) -> int:
                    raise AssertionError(f"unexpected DPO call: {argv}")

                def run_orpo(self, argv: list[str]) -> int:
                    raise AssertionError(f"unexpected ORPO call: {argv}")

                def run_fuse(self, argv: list[str]) -> int:
                    recorded_fuse_argv.extend(argv)
                    return 0

            cuda_mod.run_worker_job(job, runner=_FakeRunner())

            self.assertFalse(ckpt_truncated.exists())
            self.assertIn("--resume-from-checkpoint", recorded_sft_argv)
            resume_idx = recorded_sft_argv.index("--resume-from-checkpoint")
            self.assertEqual(recorded_sft_argv[resume_idx + 1], str(ckpt_valid))
            self.assertIn("--save-steps", recorded_sft_argv)
            self.assertIn("--skip-quantize", recorded_fuse_argv)
            self.assertFalse((sft_dir / "in_progress_stage.json").exists())
            self.assertTrue((out_dir / "export" / "selected_adapter.json").is_file())
            self.assertTrue((out_dir / "worker-metrics.json").is_file())

    def test_active_dpo_path_rejects_missing_or_empty_and_read_json_handles_bad_utf8(
        self,
    ) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            bad_utf8 = root / "corrupt.json"
            bad_utf8.write_bytes(b"\xff\xfe{")
            self.assertIsNone(read_json_dict(bad_utf8))

            env_missing = _sample_envelope_dict(root)
            spec_missing: Any = env_missing["spec"]
            spec_missing["train_dpo_path"] = str(root / "does-not-exist.jsonl")
            job_missing = WorkerJobEnvelope.from_dict(env_missing)
            with self.assertRaises(FileNotFoundError):
                job_missing.spec.active_dpo_path()

            empty_dpo = root / "empty_dpo.jsonl"
            empty_dpo.write_bytes(b"")
            env_empty = _sample_envelope_dict(root)
            spec_empty: Any = env_empty["spec"]
            spec_empty["train_dpo_path"] = str(empty_dpo)
            job_empty = WorkerJobEnvelope.from_dict(env_empty)
            with self.assertRaises(ValueError):
                job_empty.spec.active_dpo_path()

            # atomic_replace_adapter_dir preserves existing adapter if swap fails.
            out_dir = root / "swap-test"
            existing = out_dir / "adapter"
            existing.mkdir(parents=True)
            (existing / "marker.txt").write_text("v1", encoding="utf-8")

            def _save_v2(tmp_dir: Path) -> None:
                tmp_dir.mkdir(parents=True, exist_ok=True)
                (tmp_dir / "marker.txt").write_text("v2", encoding="utf-8")

            orig_replace = Path.replace

            def _fail_second_replace(self_path: Path, target: Path) -> Path:
                if (
                    self_path.parent == out_dir
                    and self_path.name.endswith(".tmp")
                    and target == existing
                ):
                    raise OSError("simulated rename failure")
                return orig_replace(self_path, target)

            with (
                mock.patch.object(Path, "replace", _fail_second_replace),
                self.assertRaises(OSError),
            ):
                atomic_replace_adapter_dir(out_dir, "sft", _save_v2)
            self.assertEqual((existing / "marker.txt").read_text(encoding="utf-8"), "v1")

            atomic_replace_adapter_dir(out_dir, "sft", _save_v2)
            self.assertEqual((existing / "marker.txt").read_text(encoding="utf-8"), "v2")

    def test_checkpoint_interval_validation_symlink_read_and_temp_cleanup(self) -> None:
        from mesh_moa_distill.worker_common import write_json_atomic_fsync

        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            for bad_interval in (0, -5, True, "10"):
                env = _sample_envelope_dict(root)
                spec: Any = env["spec"]
                spec["checkpoint_interval_steps"] = bad_interval
                with self.assertRaises(EnvelopeError):
                    WorkerJobEnvelope.from_dict(env)

            # Symlinked JSON must be rejected by read_json_dict without following.
            real_json = root / "real.json"
            real_json.write_text('{"ok": true}\n', encoding="utf-8")
            self.assertEqual(read_json_dict(real_json), {"ok": True})
            link_json = root / "link.json"
            try:
                link_json.symlink_to(real_json)
            except OSError:
                pass
            else:
                self.assertIsNone(read_json_dict(link_json))

            # Non-serializable payload must raise TypeError without leaving .tmp files.
            bad_dest = root / "atomic.json"
            with self.assertRaises(TypeError):
                write_json_atomic_fsync(bad_dest, {"bad": object()})
            self.assertEqual(list(root.glob(".*.tmp")), [])

            # Failure after temp-file creation (e.g. fsync error) must also clean up .tmp files.
            with (
                mock.patch("os.fsync", side_effect=OSError("simulated fsync failure")),
                self.assertRaises(OSError),
            ):
                write_json_atomic_fsync(root / "fsync-fail.json", {"ok": 1})
            self.assertEqual(list(root.glob(".*.tmp")), [])

            # Named pipe (FIFO) must be rejected without blocking on Unix.
            if hasattr(os, "mkfifo"):
                fifo_path = root / "state.fifo"
                os.mkfifo(fifo_path)
                self.assertIsNone(read_json_dict(fifo_path))

            # Failing save_fn cleans up staging dir and preserves existing adapter.
            out_dir = root / "fail-save"
            existing = out_dir / "adapter"
            existing.mkdir(parents=True)
            (existing / "marker.txt").write_text("keep", encoding="utf-8")

            def _boom(_tmp_dir: Path) -> None:
                raise RuntimeError("save failed")

            with self.assertRaises(RuntimeError):
                atomic_replace_adapter_dir(out_dir, "sft", _boom)
            self.assertEqual(list(out_dir.glob(".adapter.*.tmp")), [])
            self.assertEqual((existing / "marker.txt").read_text(encoding="utf-8"), "keep")

    def test_orpo_stage_runner_packing_accelerator_and_step_metrics(self) -> None:
        from types import SimpleNamespace

        from mesh_moa_distill.train_lora import (
            _optional_trl_config_kwargs,
            resolve_torch_accelerator,
        )
        from mesh_moa_distill.worker_common import append_step_metrics

        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            dpo_file = root / "train_dpo.jsonl"
            dpo_file.write_text(
                json.dumps(
                    {
                        "prompt_messages": [{"role": "user", "content": "SELECT 1"}],
                        "chosen": "SELECT 1;",
                        "rejected": "DROP TABLE x;",
                    }
                )
                + "\n",
                encoding="utf-8",
            )
            env = _sample_envelope_dict(root)
            spec: Any = env["spec"]
            spec["recipe"] = "orpo-lora"
            spec["train_dpo_path"] = str(dpo_file)
            spec["packing"] = True
            spec["use_liger_kernel"] = True
            spec["allow_cpu_fallback"] = True
            job = WorkerJobEnvelope.from_dict(env)
            self.assertTrue(job.spec.is_orpo())
            self.assertTrue(job.spec.packing)
            self.assertTrue(job.spec.use_liger_kernel)
            self.assertTrue(job.spec.allow_cpu_fallback)

            cuda_mod = _load_cuda_worker_module()
            out_dir = job.spec.output_dir
            orpo_calls: list[list[str]] = []
            fuse_calls: list[list[str]] = []

            class _OrpoRunner:
                def run_sft(self, argv: list[str]) -> int:
                    raise AssertionError(f"SFT should not run for orpo-lora: {argv}")

                def run_dpo(self, argv: list[str]) -> int:
                    raise AssertionError(f"DPO should not run for orpo-lora: {argv}")

                def run_orpo(self, argv: list[str]) -> int:
                    orpo_calls.append(list(argv))
                    ad = out_dir / "orpo" / "adapter"
                    ad.mkdir(parents=True, exist_ok=True)
                    for fname in (
                        "adapter_model.safetensors",
                        "adapter_config.json",
                        "tokenizer_config.json",
                    ):
                        (ad / fname).write_text("{}", encoding="utf-8")
                    (out_dir / "orpo" / "orpo_config.json").write_text(
                        json.dumps(
                            {
                                "peak_vram_mib": 3210.4,
                                "tokens_per_sec": 145.5,
                                "trained_tokens": 1455,
                                "wall_seconds": 10.0,
                            }
                        ),
                        encoding="utf-8",
                    )
                    return 0

                def run_fuse(self, argv: list[str]) -> int:
                    fuse_calls.append(list(argv))
                    return 0

            cuda_mod.run_worker_job(job, runner=_OrpoRunner())
            self.assertEqual(len(orpo_calls), 1)
            self.assertIn("--use-liger-kernel", orpo_calls[0])
            self.assertIn("--allow-cpu-fallback", orpo_calls[0])
            self.assertEqual(len(fuse_calls), 1)
            metrics_doc = read_json_dict(out_dir / "worker-metrics.json")
            assert metrics_doc is not None
            self.assertEqual(metrics_doc["peak_mem_mib"], 3210)
            self.assertAlmostEqual(float(metrics_doc["tokens_per_sec"]), 145.5)  # type: ignore[arg-type]

            # Re-running with identical spec resumes cached ORPO adapter without calling run_orpo again.
            cuda_mod.run_worker_job(job, runner=_OrpoRunner())
            self.assertEqual(len(orpo_calls), 1)

            # append_step_metrics writes compact sorted JSONL rows.
            step_log = root / "metrics.jsonl"
            append_step_metrics(step_log, {"stage": "orpo", "step": 5, "loss": 0.42})
            append_step_metrics(step_log, {"stage": "orpo", "step": 10, "loss": 0.31})
            rows = [json.loads(line) for line in step_log.read_text(encoding="utf-8").splitlines()]
            self.assertEqual([r["step"] for r in rows], [5, 10])
            self.assertEqual(rows[1]["loss"], 0.31)

        # Accelerator resolution across CUDA, ROCm, XPU, and opt-in CPU fallback.
        cuda_torch = SimpleNamespace(
            bfloat16="bf16",
            float16="fp16",
            float32="fp32",
            version=SimpleNamespace(hip=None),
            cuda=SimpleNamespace(
                is_available=lambda: True, get_device_capability=lambda _i: (8, 7)
            ),
        )
        with mock.patch("importlib.util.find_spec", return_value=object()):
            self.assertEqual(
                resolve_torch_accelerator(cuda_torch, want_4bit=True, allow_cpu_fallback=False),
                ("cuda", "bf16", True, "auto"),
            )

        rocm_torch = SimpleNamespace(
            bfloat16="bf16",
            float16="fp16",
            float32="fp32",
            version=SimpleNamespace(hip="6.2"),
            cuda=SimpleNamespace(
                is_available=lambda: True, get_device_capability=lambda _i: (9, 4)
            ),
        )
        self.assertEqual(
            resolve_torch_accelerator(rocm_torch, want_4bit=True, allow_cpu_fallback=False),
            ("rocm", "bf16", False, "auto"),
        )

        xpu_torch = SimpleNamespace(
            bfloat16="bf16",
            float16="fp16",
            float32="fp32",
            version=SimpleNamespace(hip=None),
            cuda=SimpleNamespace(is_available=lambda: False),
            xpu=SimpleNamespace(is_available=lambda: True),
        )
        self.assertEqual(
            resolve_torch_accelerator(xpu_torch, want_4bit=True, allow_cpu_fallback=False),
            ("xpu", "bf16", False, "auto"),
        )

        cpu_torch = SimpleNamespace(
            bfloat16="bf16",
            float16="fp16",
            float32="fp32",
            version=SimpleNamespace(hip=None),
            cuda=SimpleNamespace(is_available=lambda: False),
        )
        with self.assertRaises(RuntimeError):
            resolve_torch_accelerator(cpu_torch, want_4bit=True, allow_cpu_fallback=False)
        self.assertEqual(
            resolve_torch_accelerator(cpu_torch, want_4bit=True, allow_cpu_fallback=True),
            ("cpu", "fp32", False, None),
        )

        class _FakeCfg:
            def __init__(self, packing: bool = False, use_liger_kernel: bool = False) -> None:
                self.packing = packing
                self.use_liger_kernel = use_liger_kernel

        with mock.patch("importlib.util.find_spec", return_value=object()):
            self.assertEqual(
                _optional_trl_config_kwargs(_FakeCfg, packing=True, use_liger_kernel=True),
                {"packing": True, "use_liger_kernel": True},
            )
        with (
            mock.patch("importlib.util.find_spec", return_value=None),
            self.assertRaises(RuntimeError),
        ):
            _optional_trl_config_kwargs(_FakeCfg, packing=False, use_liger_kernel=True)


if __name__ == "__main__":
    unittest.main()
