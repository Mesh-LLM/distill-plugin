"""Unit tests for the active Python CUDA QLoRA trainer, DPO formatter, fusion dry-run, and worker."""

from __future__ import annotations

import importlib.util
import io
import json
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from mesh_moa_distill import fuse_and_export, train_dpo, train_lora
from mesh_moa_distill.train_lora import messages_to_prompt_completion


class ActivePythonTrainerTests(unittest.TestCase):
    def test_train_lora_and_fuse_dry_run_cli(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            train_f = root / "train.jsonl"
            train_f.write_text(
                json.dumps(
                    {
                        "messages": [
                            {"role": "user", "content": "hi"},
                            {"role": "assistant", "content": "ok"},
                        ]
                    }
                )
                + "\n",
                encoding="utf-8",
            )
            self.assertEqual(
                train_lora.main(
                    [
                        "--model",
                        "Qwen/Qwen3-4B",
                        "--train-file",
                        str(train_f),
                        "--output-dir",
                        str(root / "out"),
                        "--learning-rate",
                        "7e-5",
                        "--save-steps",
                        "25",
                        "--dry-run",
                    ]
                ),
                0,
            )
            adapter_dir = root / "fake-adapter"
            adapter_dir.mkdir()
            self.assertEqual(
                fuse_and_export.main(
                    [
                        "--base-model",
                        "Qwen/Qwen3-4B",
                        "--adapter-dir",
                        str(adapter_dir),
                        "--work-dir",
                        str(root / "export"),
                        "--dry-run",
                    ]
                ),
                0,
            )

    def test_messages_to_prompt_completion_and_dpo_formatter(self) -> None:
        class _QwenTok:
            eos_token = "<|im_end|>"  # noqa: S105

            def apply_chat_template(
                self,
                msgs: list[dict[str, str]],
                *,
                tokenize: bool = False,
                add_generation_prompt: bool = False,
                enable_thinking: bool = True,
            ) -> str:
                assert not tokenize
                out = "".join(f"<{m['role']}>{m['content']}</>" for m in msgs)
                if add_generation_prompt:
                    out += "<assistant>" + ("<think></think>" if not enable_thinking else "")
                elif msgs and msgs[-1]["role"] == "assistant":
                    prefix = "".join(f"<{m['role']}>{m['content']}</>" for m in msgs[:-1])
                    out = f"{prefix}<assistant><think></think>{msgs[-1]['content']}</>"
                return out

        class _GenericTok:
            eos_token = "</s>"  # noqa: S105

            def apply_chat_template(
                self,
                msgs: list[dict[str, str]],
                *,
                tokenize: bool = False,
                add_generation_prompt: bool = False,
            ) -> str:
                assert not tokenize
                out = "".join(f"[{m['role']}]{m['content']}" for m in msgs)
                return out + "[assistant]" if add_generation_prompt else out + "</s>"

        sample = [
            {"role": "system", "content": "sys"},
            {"role": "user", "content": "hi"},
            {"role": "assistant", "content": '{"ok": true}'},
        ]
        q_pc = messages_to_prompt_completion(_QwenTok(), sample)
        self.assertTrue(q_pc["prompt"].endswith("<assistant><think></think>"))
        self.assertEqual(q_pc["completion"], '{"ok": true}</>')

        g_pc = messages_to_prompt_completion(_GenericTok(), sample)
        self.assertTrue(g_pc["prompt"].endswith("[assistant]"))
        self.assertEqual(g_pc["completion"], '{"ok": true}</s>')

        dpo_row = train_dpo.format_dpo_row(
            _GenericTok(),
            {
                "prompt_messages": [{"role": "user", "content": "hi"}],
                "chosen": "good",
                "rejected": "bad",
            },
        )
        self.assertTrue(dpo_row["prompt"].endswith("[assistant]"))
        self.assertIn("good", dpo_row["chosen"])
        self.assertIn("bad", dpo_row["rejected"])

    def test_worker_stage_stamp_resumes_completed_stages_and_invalidates_stale_adapters(
        self,
    ) -> None:
        worker_path = Path(__file__).resolve().parents[3] / "workers" / "cuda-qlora" / "worker.py"
        spec_obj = importlib.util.spec_from_file_location("cuda_qlora_worker", worker_path)
        assert spec_obj is not None and spec_obj.loader is not None
        worker_mod = importlib.util.module_from_spec(spec_obj)
        spec_obj.loader.exec_module(worker_mod)

        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            sft_file = root / "train_sft.jsonl"
            dpo_file = root / "train_dpo.jsonl"
            sft_file.write_text('{"messages":[]}\n', encoding="utf-8")
            dpo_file.write_text('{"prompt_messages":[]}\n', encoding="utf-8")
            out_dir = root / "job-out"

            calls = {"sft": 0, "dpo": 0, "fuse": 0}

            def _write_fake_adapter(adapter_dir: Path) -> None:
                adapter_dir.mkdir(parents=True, exist_ok=True)
                for fname in (
                    "adapter_model.safetensors",
                    "adapter_config.json",
                    "tokenizer_config.json",
                ):
                    (adapter_dir / fname).write_text("{}", encoding="utf-8")

            def _fake_sft(_argv: list[str]) -> int:
                calls["sft"] += 1
                _write_fake_adapter(out_dir / "sft" / "adapter")
                return 0

            def _fake_dpo(_argv: list[str]) -> int:
                calls["dpo"] += 1
                _write_fake_adapter(out_dir / "dpo" / "adapter")
                return 0

            def _fake_fuse(_argv: list[str]) -> int:
                calls["fuse"] += 1
                return 0

            envelope = {
                "job_id": "job-1",
                "spec": {
                    "base_model": "Qwen/Qwen3-4B",
                    "train_sft_path": str(sft_file),
                    "train_dpo_path": str(dpo_file),
                    "output_dir": str(out_dir),
                    "max_seq_len": 2048,
                    "lora_r": 16,
                    "lora_alpha": 32,
                    "learning_rate": 7e-5,
                    "sft_epochs": 4,
                    "dpo_beta": 0.25,
                    "dpo_learning_rate": 5e-6,
                    "dpo_epochs": 1,
                },
            }

            with (
                mock.patch.object(train_lora, "main", side_effect=_fake_sft),
                mock.patch.object(train_dpo, "main", side_effect=_fake_dpo),
                mock.patch.object(fuse_and_export, "main", side_effect=_fake_fuse),
            ):
                worker_mod.run_worker_job(envelope)
                self.assertEqual(calls, {"sft": 1, "dpo": 1, "fuse": 1})

                # Preemption resume with identical job_id + spec skips completed SFT and DPO.
                worker_mod.run_worker_job(envelope)
                self.assertEqual(calls, {"sft": 1, "dpo": 1, "fuse": 2})

                # Different job_id sharing output_dir must invalidate stale adapter stamps.
                worker_mod.run_worker_job({**envelope, "job_id": "job-2"})
                self.assertEqual(calls, {"sft": 2, "dpo": 2, "fuse": 3})

            with mock.patch.object(sys, "stdin", io.StringIO("")):
                self.assertEqual(worker_mod.main(), 2)

    def test_train_lora_rejects_malformed_jsonl_and_invalid_overrides(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            valid_f = root / "valid.jsonl"
            valid_f.write_text(
                '{"messages":[{"role":"user","content":"hi"},{"role":"assistant","content":"ok"}]}\n',
                encoding="utf-8",
            )
            non_dict_f = root / "non_dict.jsonl"
            non_dict_f.write_text("[1, 2, 3]\n", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, r"non_dict\.jsonl:1"):
                train_lora._count_jsonl_rows(non_dict_f)

            bad_json_f = root / "bad.jsonl"
            bad_json_f.write_text("{broken\n", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, r"bad\.jsonl:1"):
                train_lora._count_jsonl_rows(bad_json_f)

            for bad_kwargs in (
                {"epochs": 0},
                {"learning_rate": -1e-4},
                {"max_seq_len": 0},
                {"lora_r": 0},
                {"lora_alpha": 0},
                {"max_steps": 0},
            ):
                with self.assertRaises(ValueError):
                    train_lora.build_run_config(
                        model="Qwen/Qwen3-4B",
                        model_revision=None,
                        preset_name="orin-nano-8gb",
                        train_file=valid_f,
                        eval_file=None,
                        output_dir=root / "out",
                        **bad_kwargs,  # type: ignore[arg-type]
                    )

            with self.assertRaises(SystemExit):
                train_lora.main(
                    [
                        "--train-file",
                        str(valid_f),
                        "--output-dir",
                        str(root / "out"),
                        "--save-steps",
                        "0",
                        "--dry-run",
                    ]
                )

    def test_dpo_max_prompt_kwarg_handles_old_and_new_trl(self) -> None:
        class _OldDpoConfig:
            def __init__(self, max_length: int, max_prompt_length: int | None = 512) -> None:
                self.max_length = max_length
                self.max_prompt_length = max_prompt_length

        class _NewDpoConfig:
            def __init__(self, max_length: int) -> None:
                self.max_length = max_length

        self.assertEqual(
            train_dpo._dpo_max_prompt_kwarg(_OldDpoConfig), {"max_prompt_length": None}
        )
        self.assertEqual(train_dpo._dpo_max_prompt_kwarg(_NewDpoConfig), {})

    def test_train_lora_rejects_invalid_message_contents_and_non_assistant_final(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            cases = [
                (
                    "two_users.jsonl",
                    '{"messages":[{"role":"user","content":"a"},{"role":"user","content":"b"}]}\n',
                ),
                (
                    "non_dict_msg.jsonl",
                    '{"messages":["not-a-dict",{"role":"assistant","content":"ok"}]}\n',
                ),
                (
                    "non_str_content.jsonl",
                    '{"messages":[{"role":"user","content":123},{"role":"assistant","content":"ok"}]}\n',
                ),
                (
                    "empty_final_assistant.jsonl",
                    '{"messages":[{"role":"user","content":"hi"},{"role":"assistant","content":"   "}]}\n',
                ),
            ]
            for name, payload in cases:
                p = root / name
                p.write_text(payload, encoding="utf-8")
                with self.assertRaises(ValueError, msg=name):
                    train_lora._count_jsonl_rows(p)
                with self.assertRaises(ValueError, msg=f"dry-run {name}"):
                    train_lora.main(
                        [
                            "--train-file",
                            str(p),
                            "--output-dir",
                            str(root / "out"),
                            "--dry-run",
                        ]
                    )

    def test_dpo_adapter_kwargs_and_frozen_reference_adapter_loading(self) -> None:
        class _AdapterDpoConfig:
            def __init__(
                self,
                model_adapter_name: str | None = None,
                ref_adapter_name: str | None = None,
            ) -> None:
                self.model_adapter_name = model_adapter_name
                self.ref_adapter_name = ref_adapter_name

        self.assertEqual(
            train_dpo._dpo_adapter_kwargs(_AdapterDpoConfig),
            {"model_adapter_name": "default", "ref_adapter_name": "reference"},
        )

        class _FakePeftModel:
            def __init__(self) -> None:
                self.loaded: list[tuple[str, str, bool]] = []
                self.active: str | None = "default"
                self.peft_config: dict[str, object] = {"default": object()}

            @classmethod
            def from_pretrained(
                cls, _base: object, path: str, *, is_trainable: bool = False
            ) -> _FakePeftModel:
                inst = cls()
                inst.loaded.append((path, "default", is_trainable))
                return inst

            def load_adapter(
                self, path: str, *, adapter_name: str, is_trainable: bool = False
            ) -> None:
                self.loaded.append((path, adapter_name, is_trainable))
                self.peft_config[adapter_name] = object()

            def set_adapter(self, adapter_name: str) -> None:
                self.active = adapter_name

        class _FakeAutoModel:
            @classmethod
            def from_pretrained(cls, *_args: object, **_kwargs: object) -> object:
                class _Base:
                    class config:
                        use_cache = True

                return _Base()

        class _FakeTok:
            pad_token: str | None = None
            eos_token = "</s>"  # noqa: S105

            @classmethod
            def from_pretrained(cls, *_args: object, **_kwargs: object) -> _FakeTok:
                return cls()

        class _FakeTorch:
            bfloat16 = "bf16"
            float16 = "fp16"
            float32 = "fp32"

            class cuda:
                @staticmethod
                def is_available() -> bool:
                    return False

        fake_peft = type("peft", (), {"PeftModel": _FakePeftModel})
        fake_transformers = type(
            "transformers",
            (),
            {
                "AutoModelForCausalLM": _FakeAutoModel,
                "AutoTokenizer": _FakeTok,
                "BitsAndBytesConfig": lambda **_kw: _kw,
            },
        )
        with (
            tempfile.TemporaryDirectory() as tmp,
            mock.patch.dict(sys.modules, {"peft": fake_peft, "transformers": fake_transformers}),
        ):
            sft_dir = Path(tmp) / "sft-adapter"
            model, _tok, _dtype, _backend, _eff4 = train_dpo._load_dpo_model_and_tokenizer(
                base_model="Qwen/Qwen3-4B",
                model_revision=None,
                sft_adapter_dir=sft_dir,
                torch_mod=_FakeTorch,
                allow_cpu_fallback=True,
            )
            self.assertEqual(
                model.loaded,
                [
                    (str(sft_dir), "default", True),
                    (str(sft_dir), "reference", False),
                ],
            )
            self.assertEqual(model.active, "default")

    def test_fuse_rejects_overlapping_adapter_and_work_dirs(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            adapter_dir = root / "adapter"
            adapter_dir.mkdir()
            for work_dir in (adapter_dir, adapter_dir / "export", root):
                with self.assertRaisesRegex(ValueError, "must not overlap"):
                    fuse_and_export.build_export_plan(
                        base_model="Qwen/Qwen3-4B",
                        model_revision=None,
                        adapter_dir=adapter_dir,
                        work_dir=work_dir,
                    )

    def test_materialize_tied_lm_head_handles_sharded_checkpoints(self) -> None:
        class _FakeTensor:
            def __init__(self, data: list[int], elem_size: int = 2) -> None:
                self.data = list(data)
                self._elem_size = elem_size

            def clone(self) -> _FakeTensor:
                return _FakeTensor(self.data, self._elem_size)

            def numel(self) -> int:
                return len(self.data)

            def element_size(self) -> int:
                return self._elem_size

        with tempfile.TemporaryDirectory() as tmp:
            fused_dir = Path(tmp) / "fused"
            fused_dir.mkdir()
            shard1 = fused_dir / "model-00001-of-00002.safetensors"
            shard1.write_text("placeholder", encoding="utf-8")
            index_path = fused_dir / "model.safetensors.index.json"
            index_path.write_text(
                json.dumps(
                    {
                        "metadata": {"total_size": 100},
                        "weight_map": {
                            "model.embed_tokens.weight": shard1.name,
                            "model.layers.0.weight": "model-00002-of-00002.safetensors",
                        },
                    }
                ),
                encoding="utf-8",
            )

            saved: dict[str, dict[str, _FakeTensor]] = {}

            def _fake_load_file(path: str) -> dict[str, _FakeTensor]:
                self.assertEqual(Path(path), shard1)
                return {"model.embed_tokens.weight": _FakeTensor([1, 2, 3, 4], elem_size=2)}

            def _fake_save_file(
                tensors: dict[str, _FakeTensor], path: str, **_kwargs: object
            ) -> None:
                saved[path] = dict(tensors)
                Path(path).write_text("updated-shard", encoding="utf-8")

            fake_st = type("safetensors", (), {"safe_open": mock.MagicMock()})
            fake_st_torch = type(
                "safetensors.torch",
                (),
                {
                    "load_file": staticmethod(_fake_load_file),
                    "save_file": staticmethod(_fake_save_file),
                },
            )
            with mock.patch.dict(
                sys.modules, {"safetensors": fake_st, "safetensors.torch": fake_st_torch}
            ):
                fuse_and_export._materialize_tied_lm_head(fused_dir, tie_word_embeddings=True)

            self.assertEqual(len(saved), 1)
            written_tensors = next(iter(saved.values()))
            self.assertIn("lm_head.weight", written_tensors)
            self.assertEqual(written_tensors["lm_head.weight"].data, [1, 2, 3, 4])
            self.assertEqual(shard1.read_text(encoding="utf-8"), "updated-shard")

            updated_index = json.loads(index_path.read_text(encoding="utf-8"))
            self.assertEqual(updated_index["weight_map"]["lm_head.weight"], shard1.name)
            self.assertEqual(updated_index["metadata"]["total_size"], 108)

    def test_base_model_loaders_enforce_use_safetensors(self) -> None:
        recorded_kwargs: list[dict[str, object]] = []

        class _FakeBase:
            class config:
                use_cache = True
                tie_word_embeddings = False

        class _FakeAutoModel:
            @classmethod
            def from_pretrained(cls, *_args: object, **kwargs: object) -> _FakeBase:
                recorded_kwargs.append(dict(kwargs))
                return _FakeBase()

        class _FakeTok:
            pad_token: str | None = None
            eos_token = "</s>"  # noqa: S105

            @classmethod
            def from_pretrained(cls, *_args: object, **_kwargs: object) -> _FakeTok:
                return cls()

            def save_pretrained(self, _dst: str) -> None:
                pass

        class _FakeMerged:
            config = _FakeBase.config

            def save_pretrained(self, _dst: str, **_kwargs: object) -> None:
                pass

        class _FakePeftModel:
            @classmethod
            def from_pretrained(cls, *_args: object, **_kwargs: object) -> _FakePeftModel:
                return cls()

            def load_adapter(self, *_args: object, **_kwargs: object) -> None:
                pass

            def set_adapter(self, *_args: object, **_kwargs: object) -> None:
                pass

            def merge_and_unload(self) -> _FakeMerged:
                return _FakeMerged()

        class _FakeTorch:
            bfloat16 = "bf16"
            float16 = "fp16"
            float32 = "fp32"

            class cuda:
                @staticmethod
                def is_available() -> bool:
                    return False

                @staticmethod
                def is_bf16_supported() -> bool:
                    return False

        fake_peft = type("peft", (), {"PeftModel": _FakePeftModel})
        fake_transformers = type(
            "transformers",
            (),
            {
                "AutoModelForCausalLM": _FakeAutoModel,
                "AutoTokenizer": _FakeTok,
                "BitsAndBytesConfig": lambda **_kw: _kw,
            },
        )
        with (
            tempfile.TemporaryDirectory() as tmp,
            mock.patch.dict(
                sys.modules,
                {
                    "torch": _FakeTorch,
                    "peft": fake_peft,
                    "transformers": fake_transformers,
                },
            ),
        ):
            root = Path(tmp)
            adapter_dir = root / "adapter"
            adapter_dir.mkdir()
            (adapter_dir / "adapter_config.json").write_text("{}", encoding="utf-8")

            from mesh_moa_distill import train_orpo

            train_lora._load_sft_model_and_tokenizer(
                model_id="Qwen/Qwen3-4B",
                revision=None,
                use_4bit=True,
                attn_implementation=None,
                torch_mod=_FakeTorch,
                allow_cpu_fallback=True,
            )
            train_dpo._load_dpo_model_and_tokenizer(
                base_model="Qwen/Qwen3-4B",
                model_revision=None,
                sft_adapter_dir=adapter_dir,
                torch_mod=_FakeTorch,
                allow_cpu_fallback=True,
            )
            train_orpo._load_orpo_model_and_tokenizer(
                base_model="Qwen/Qwen3-4B",
                model_revision=None,
                torch_mod=_FakeTorch,
                allow_cpu_fallback=True,
            )
            fuse_and_export.fuse_lora_to_safetensors(
                base_model="Qwen/Qwen3-4B",
                model_revision=None,
                adapter_dir=adapter_dir,
                fused_dir=root / "fused",
            )

        self.assertEqual(len(recorded_kwargs), 4)
        for kw in recorded_kwargs:
            self.assertIs(kw.get("use_safetensors"), True)
            self.assertNotIn("trust_remote_code", kw)


if __name__ == "__main__":
    unittest.main()
