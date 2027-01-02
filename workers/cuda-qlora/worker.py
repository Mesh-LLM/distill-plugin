#!/usr/bin/env python3
"""Process-isolated GPU QLoRA SFT + #3298 DPO + SafeTensors fusion worker.

Spawned on demand by `mesh-distill`'s Rust `TrainerSupervisor` in its own Unix process
group (`process_group(0)`). When local Mesh-LLM inference begins, the Rust supervisor
sends SIGKILL to the process group and reaps it synchronously so 100% of VRAM and CUDA
driver context are reclaimed immediately (`0 MB` idle GPU memory).
"""

from __future__ import annotations

import contextlib
import os
import shutil
import sys
import time
from collections.abc import Mapping
from pathlib import Path
from typing import Protocol

with contextlib.nullcontext():
    _gate0_src = Path(__file__).resolve().parents[2] / "benchmarks" / "gate0" / "src"
    if _gate0_src.is_dir():
        _gate0_src_str = str(_gate0_src)
        if not sys.path or sys.path[0] != _gate0_src_str:
            sys.path.insert(0, _gate0_src_str)
    from mesh_moa_distill.worker_common import (
        WorkerJobEnvelope,
        WorkerMetrics,
        clear_in_progress_stage,
        collect_trainer_versions,
        emit_progress,
        is_positive_finite,
        is_positive_int,
        matches_in_progress_stage,
        read_json_dict,
        run_worker_cli,
        sha256_file,
        spec_digest,
        write_in_progress_stage,
        write_selected_adapter,
        write_stage_stamp,
        write_worker_metrics,
    )

_CUDA_TRAINER_PACKAGES: tuple[str, ...] = (
    "torch",
    "transformers",
    "peft",
    "trl",
    "bitsandbytes",
)


class CudaStageRunner(Protocol):
    """Injectable trainer entrypoint contract so CUDA stage orchestration is testable without a GPU."""

    def run_sft(self, argv: list[str]) -> int: ...

    def run_dpo(self, argv: list[str]) -> int: ...

    def run_orpo(self, argv: list[str]) -> int: ...

    def run_fuse(self, argv: list[str]) -> int: ...


class _DefaultCudaStageRunner:
    def run_sft(self, argv: list[str]) -> int:
        from mesh_moa_distill import train_lora

        return train_lora.main(argv)

    def run_dpo(self, argv: list[str]) -> int:
        from mesh_moa_distill import train_dpo

        return train_dpo.main(argv)

    def run_orpo(self, argv: list[str]) -> int:
        from mesh_moa_distill import train_orpo

        return train_orpo.main(argv)

    def run_fuse(self, argv: list[str]) -> int:
        from mesh_moa_distill import fuse_and_export

        return fuse_and_export.main(argv)


def _configure_runtime_env() -> None:
    """Apply hardened Linux/NixOS runtime defaults unless explicitly overridden by the operator."""
    # Disable transformers 5.x automatic Hub kernel .so downloads (fails on noexec systemd state
    # dirs and avoids loading unpinned third-party native binaries during model load).
    os.environ.setdefault("USE_HUB_KERNELS", "0")
    # On NixOS (no /sbin/ldconfig), Triton's libcuda_dirs() crashes unless TRITON_LIBCUDA_PATH is set.
    if (
        not os.environ.get("TRITON_LIBCUDA_PATH")
        and not Path("/sbin/ldconfig").exists()
    ):
        search_dirs: list[str] = []
        ld_path = os.environ.get("LD_LIBRARY_PATH", "")
        if ld_path:
            search_dirs.extend(p for p in ld_path.split(":") if p)
        search_dirs.append("/run/opengl-driver/lib")
        for candidate in search_dirs:
            if (Path(candidate) / "libcuda.so.1").is_file():
                os.environ["TRITON_LIBCUDA_PATH"] = candidate
                break


def _is_valid_hf_checkpoint(entry: Path) -> bool:
    if entry.is_symlink() or not entry.is_dir():
        return False
    if read_json_dict(entry / "trainer_state.json") is None:
        return False
    required = ("adapter_model.safetensors", "adapter_config.json", "optimizer.pt")
    for name in required:
        path = entry / name
        if path.is_symlink() or not path.is_file() or path.stat().st_size == 0:
            return False
    return True


def _latest_hf_checkpoint(stage_dir: Path) -> Path | None:
    if not stage_dir.is_dir():
        return None
    candidates: list[tuple[int, Path]] = []
    for entry in stage_dir.iterdir():
        if (
            entry.is_symlink()
            or not entry.is_dir()
            or not entry.name.startswith("checkpoint-")
        ):
            continue
        suffix = entry.name.removeprefix("checkpoint-")
        if suffix.isdigit():
            candidates.append((int(suffix), entry))
    candidates.sort(key=lambda item: item[0], reverse=True)
    for _step, entry in candidates:
        if _is_valid_hf_checkpoint(entry):
            return entry
        # Remove SIGKILL-truncated newer checkpoint so it does not poison future resumes.
        shutil.rmtree(entry, ignore_errors=True)
    return None


def _adapter_matches_spec(adapter_dir: Path, expected_digest: str) -> bool:
    required = (
        "adapter_model.safetensors",
        "adapter_config.json",
        "tokenizer_config.json",
    )
    if not all((adapter_dir / name).is_file() for name in required):
        return False
    stamp = read_json_dict(adapter_dir / "worker_stage.json")
    return stamp is not None and stamp.get("spec_sha256") == expected_digest


def _select_preset() -> str:
    if Path("/etc/nv_tegra_release").is_file():
        return "orin-nano-8gb"
    try:
        import torch  # pyright: ignore[reportMissingImports]

        if torch.cuda.is_available():
            total_bytes = torch.cuda.get_device_properties(0).total_memory
            if total_bytes < 16 * 1024 * 1024 * 1024:
                return "orin-nano-8gb"
    except (ImportError, RuntimeError, AttributeError):
        return "cloud-24gb"
    return "cloud-24gb"


def _collect_cuda_stage_telemetry(
    out_dir: Path, *, include_dpo: bool, is_orpo: bool = False
) -> tuple[float | None, int | None]:
    peak_vram = 0.0
    stage_tps: list[float] = []
    stage_tokens: list[tuple[int, float]] = []
    all_stages_have_token_counts = True
    if is_orpo:
        stage_configs = [out_dir / "orpo" / "orpo_config.json"]
    else:
        stage_configs = [out_dir / "sft" / "run_config.json"]
        if include_dpo:
            stage_configs.append(out_dir / "dpo" / "dpo_config.json")

    for cfg_path in stage_configs:
        parsed = read_json_dict(cfg_path)
        if parsed is None:
            continue
        raw_tel = parsed.get("telemetry")
        tel: dict[str, object] = raw_tel if isinstance(raw_tel, dict) else parsed

        vram = tel.get("peak_vram_mib")
        if is_positive_finite(vram) and float(vram) > peak_vram:
            peak_vram = float(vram)

        tps = tel.get("tokens_per_sec")
        if is_positive_finite(tps):
            stage_tps.append(float(tps))
            toks = tel.get("trained_tokens")
            wall = tel.get("wall_seconds")
            if is_positive_int(toks) and is_positive_finite(wall):
                stage_tokens.append((toks, float(wall)))
            else:
                all_stages_have_token_counts = False

    peak_mem_mib = round(peak_vram) if peak_vram > 0.0 else None
    tokens_per_sec: float | None = None
    if stage_tps:
        if all_stages_have_token_counts and len(stage_tokens) == len(stage_tps):
            total_toks = sum(toks for toks, _ in stage_tokens)
            total_wall = sum(wall for _, wall in stage_tokens)
            if total_wall > 0.0:
                tokens_per_sec = total_toks / total_wall
        else:
            tokens_per_sec = sum(stage_tps) / len(stage_tps)
    return tokens_per_sec, peak_mem_mib


def _write_worker_metrics(
    out_dir: Path,
    elapsed_secs: float,
    *,
    max_seq_len: int,
    train_sft_sha256: str,
    val_sft_sha256: str | None = None,
    train_dpo_sha256: str | None = None,
    is_orpo: bool = False,
) -> None:
    tokens_per_sec, peak_mem_mib = _collect_cuda_stage_telemetry(
        out_dir, include_dpo=bool(train_dpo_sha256), is_orpo=is_orpo
    )
    write_worker_metrics(
        out_dir,
        WorkerMetrics(
            trainer_versions=collect_trainer_versions(_CUDA_TRAINER_PACKAGES),
            elapsed_secs=elapsed_secs,
            max_seq_len=max_seq_len,
            train_sft_sha256=train_sft_sha256,
            val_sft_sha256=val_sft_sha256,
            train_dpo_sha256=train_dpo_sha256,
            tokens_per_sec=tokens_per_sec,
            peak_mem_mib=peak_mem_mib,
        ),
    )


def _sft_stage_digest(
    job: WorkerJobEnvelope,
    preset: str,
    train_sft_sha256: str,
    val_sft_sha256: str,
) -> str:
    spec = job.spec
    return spec_digest(
        {
            "job_id": job.job_id,
            "stage": "sft",
            "base_model": spec.base_model,
            "base_model_revision": spec.base_model_revision,
            "preset": preset,
            "train_sft_sha256": train_sft_sha256,
            "val_sft_sha256": val_sft_sha256,
            "max_seq_len": spec.max_seq_len,
            "lora_r": spec.lora_r,
            "lora_alpha": spec.lora_alpha,
            "learning_rate": spec.learning_rate,
            "sft_epochs": spec.sft_epochs,
            "packing": spec.packing,
            "use_liger_kernel": spec.use_liger_kernel,
            "allow_cpu_fallback": spec.allow_cpu_fallback,
        }
    )


def _orpo_stage_digest(
    job: WorkerJobEnvelope,
    preset: str,
    train_dpo_sha256: str,
) -> str:
    spec = job.spec
    return spec_digest(
        {
            "job_id": job.job_id,
            "stage": "orpo",
            "base_model": spec.base_model,
            "base_model_revision": spec.base_model_revision,
            "preset": preset,
            "train_dpo_sha256": train_dpo_sha256,
            "max_seq_len": spec.max_seq_len,
            "lora_r": spec.lora_r,
            "lora_alpha": spec.lora_alpha,
            "learning_rate": spec.learning_rate,
            "dpo_beta": spec.dpo_beta,
            "dpo_epochs": spec.dpo_epochs,
            "use_liger_kernel": spec.use_liger_kernel,
            "allow_cpu_fallback": spec.allow_cpu_fallback,
        }
    )


def _dpo_stage_digest(
    job: WorkerJobEnvelope,
    sft_digest: str,
    sft_adapter: Path,
    train_dpo_sha256: str,
) -> str:
    spec = job.spec
    sft_weights = sft_adapter / "adapter_model.safetensors"
    return spec_digest(
        {
            "job_id": job.job_id,
            "stage": "dpo",
            "sft_spec_sha256": sft_digest,
            "sft_adapter_weights_sha256": sha256_file(sft_weights)
            if sft_weights.is_file()
            else "",
            "train_dpo_sha256": train_dpo_sha256,
            "max_seq_len": spec.max_seq_len,
            "dpo_beta": spec.dpo_beta,
            "dpo_learning_rate": spec.dpo_learning_rate,
            "dpo_epochs": spec.dpo_epochs,
            "use_liger_kernel": spec.use_liger_kernel,
            "allow_cpu_fallback": spec.allow_cpu_fallback,
        }
    )


def _build_sft_argv(
    job: WorkerJobEnvelope,
    preset: str,
    sft_dir: Path,
    val_sft_path: Path | None,
    resume_checkpoint: Path | None,
) -> list[str]:
    spec = job.spec
    argv = [
        "--model",
        spec.base_model,
        "--preset",
        preset,
        "--max-seq-len",
        str(spec.max_seq_len),
        "--lora-r",
        str(spec.lora_r),
        "--lora-alpha",
        str(spec.lora_alpha),
        "--lr",
        str(spec.learning_rate),
        "--epochs",
        str(spec.sft_epochs),
        "--train-file",
        str(spec.train_sft_path),
        "--output-dir",
        str(sft_dir),
    ]
    if spec.base_model_revision is not None:
        argv.extend(["--model-revision", spec.base_model_revision])
    if val_sft_path is not None:
        argv.extend(["--eval-file", str(val_sft_path)])
    if spec.checkpoint_interval_steps is not None:
        argv.extend(["--save-steps", str(spec.checkpoint_interval_steps)])
    if resume_checkpoint is not None:
        argv.extend(["--resume-from-checkpoint", str(resume_checkpoint)])
    if spec.packing:
        argv.append("--packing")
    if spec.use_liger_kernel:
        argv.append("--use-liger-kernel")
    if spec.allow_cpu_fallback:
        argv.append("--allow-cpu-fallback")
    return argv


def _build_orpo_argv(
    job: WorkerJobEnvelope,
    dpo_path: Path,
    orpo_dir: Path,
    resume_checkpoint: Path | None,
) -> list[str]:
    spec = job.spec
    argv = [
        "--base-model",
        spec.base_model,
        "--dpo-file",
        str(dpo_path),
        "--output-dir",
        str(orpo_dir),
        "--max-seq-len",
        str(spec.max_seq_len),
        "--lora-r",
        str(spec.lora_r),
        "--lora-alpha",
        str(spec.lora_alpha),
        "--beta",
        str(spec.dpo_beta),
        "--lr",
        str(spec.learning_rate),
        "--epochs",
        str(spec.dpo_epochs),
    ]
    if spec.base_model_revision is not None:
        argv.extend(["--model-revision", spec.base_model_revision])
    if spec.checkpoint_interval_steps is not None:
        argv.extend(["--save-steps", str(spec.checkpoint_interval_steps)])
    if resume_checkpoint is not None:
        argv.extend(["--resume-from-checkpoint", str(resume_checkpoint)])
    if spec.use_liger_kernel:
        argv.append("--use-liger-kernel")
    if spec.allow_cpu_fallback:
        argv.append("--allow-cpu-fallback")
    return argv


def _build_dpo_argv(
    job: WorkerJobEnvelope,
    sft_adapter: Path,
    dpo_path: Path,
    dpo_dir: Path,
) -> list[str]:
    spec = job.spec
    argv = [
        "--base-model",
        spec.base_model,
        "--sft-adapter-dir",
        str(sft_adapter),
        "--dpo-file",
        str(dpo_path),
        "--output-dir",
        str(dpo_dir),
        "--max-seq-len",
        str(spec.max_seq_len),
        "--beta",
        str(spec.dpo_beta),
        "--lr",
        str(spec.dpo_learning_rate),
        "--epochs",
        str(spec.dpo_epochs),
    ]
    if spec.base_model_revision is not None:
        argv.extend(["--model-revision", spec.base_model_revision])
    if spec.use_liger_kernel:
        argv.append("--use-liger-kernel")
    if spec.allow_cpu_fallback:
        argv.append("--allow-cpu-fallback")
    return argv


def _run_sft_stage(
    job: WorkerJobEnvelope,
    preset: str,
    sft_digest: str,
    val_sft_path: Path | None,
    runner: CudaStageRunner,
) -> Path:
    sft_dir = job.spec.output_dir / "sft"
    sft_adapter = sft_dir / "adapter"
    if _adapter_matches_spec(sft_adapter, sft_digest):
        emit_progress("sft", message="resumed cached SFT adapter")
        return sft_adapter

    emit_progress("sft", completed=0, message=f"starting SFT ({preset})")
    can_resume_mid_stage = (
        matches_in_progress_stage(sft_dir, sft_digest)
        and not (sft_adapter / "worker_stage.json").exists()
    )
    if sft_adapter.exists():
        shutil.rmtree(sft_adapter)
    if not can_resume_mid_stage and sft_dir.is_dir():
        for ckpt in sft_dir.glob("checkpoint-*"):
            if ckpt.is_dir() and not ckpt.is_symlink():
                shutil.rmtree(ckpt)
        stale_metrics = sft_dir / "metrics.jsonl"
        if stale_metrics.is_file() and not stale_metrics.is_symlink():
            stale_metrics.unlink()

    write_in_progress_stage(sft_dir, sft_digest)
    latest_ckpt = _latest_hf_checkpoint(sft_dir) if can_resume_mid_stage else None
    sft_argv = _build_sft_argv(job, preset, sft_dir, val_sft_path, latest_ckpt)
    sft_rc = runner.run_sft(sft_argv)
    if sft_rc != 0:
        raise RuntimeError(f"train_lora exited with {sft_rc}")
    if sft_adapter.is_dir():
        write_stage_stamp(sft_adapter, sft_digest)
    clear_in_progress_stage(sft_dir)
    return sft_adapter


def _run_dpo_stage(
    job: WorkerJobEnvelope,
    sft_digest: str,
    sft_adapter: Path,
    runner: CudaStageRunner,
) -> tuple[Path, str | None]:
    dpo_path = job.spec.active_dpo_path()
    if dpo_path is None:
        return sft_adapter, None

    dpo_dir = job.spec.output_dir / "dpo"
    dpo_adapter = dpo_dir / "adapter"
    train_dpo_sha256 = sha256_file(dpo_path)
    dpo_digest = _dpo_stage_digest(job, sft_digest, sft_adapter, train_dpo_sha256)
    if _adapter_matches_spec(dpo_adapter, dpo_digest):
        emit_progress("dpo", message="resumed cached DPO adapter")
        return dpo_adapter, train_dpo_sha256

    emit_progress("dpo", completed=0, message="starting DPO refinement")
    if dpo_adapter.exists():
        shutil.rmtree(dpo_adapter)
    dpo_argv = _build_dpo_argv(job, sft_adapter, dpo_path, dpo_dir)
    dpo_rc = runner.run_dpo(dpo_argv)
    if dpo_rc != 0:
        raise RuntimeError(f"train_dpo exited with {dpo_rc}")
    if dpo_adapter.is_dir():
        write_stage_stamp(dpo_adapter, dpo_digest)
    return dpo_adapter, train_dpo_sha256


def _run_orpo_stage(
    job: WorkerJobEnvelope,
    preset: str,
    runner: CudaStageRunner,
) -> tuple[Path, str]:
    dpo_path = job.spec.active_dpo_path()
    if dpo_path is None:
        raise ValueError("orpo-lora recipe requires a non-empty train_dpo_path")

    orpo_dir = job.spec.output_dir / "orpo"
    orpo_adapter = orpo_dir / "adapter"
    train_dpo_sha256 = sha256_file(dpo_path)
    orpo_digest = _orpo_stage_digest(job, preset, train_dpo_sha256)
    if _adapter_matches_spec(orpo_adapter, orpo_digest):
        emit_progress("orpo", message="resumed cached ORPO adapter")
        return orpo_adapter, train_dpo_sha256

    emit_progress(
        "orpo", completed=0, message=f"starting reference-free ORPO ({preset})"
    )
    can_resume_mid_stage = (
        matches_in_progress_stage(orpo_dir, orpo_digest)
        and not (orpo_adapter / "worker_stage.json").exists()
    )
    if orpo_adapter.exists():
        shutil.rmtree(orpo_adapter)
    if not can_resume_mid_stage and orpo_dir.is_dir():
        for ckpt in orpo_dir.glob("checkpoint-*"):
            if ckpt.is_dir() and not ckpt.is_symlink():
                shutil.rmtree(ckpt)
        stale_metrics = orpo_dir / "metrics.jsonl"
        if stale_metrics.is_file() and not stale_metrics.is_symlink():
            stale_metrics.unlink()

    write_in_progress_stage(orpo_dir, orpo_digest)
    latest_ckpt = _latest_hf_checkpoint(orpo_dir) if can_resume_mid_stage else None
    orpo_argv = _build_orpo_argv(job, dpo_path, orpo_dir, latest_ckpt)
    orpo_rc = runner.run_orpo(orpo_argv)
    if orpo_rc != 0:
        raise RuntimeError(f"train_orpo exited with {orpo_rc}")
    if orpo_adapter.is_dir():
        write_stage_stamp(orpo_adapter, orpo_digest)
    clear_in_progress_stage(orpo_dir)
    return orpo_adapter, train_dpo_sha256


def _run_fuse_stage(
    job: WorkerJobEnvelope,
    final_adapter: Path,
    runner: CudaStageRunner,
) -> None:
    spec = job.spec
    emit_progress(
        "fuse", completed=0, total=1, message="fusing LoRA adapter to SafeTensors"
    )
    fuse_argv = [
        "--base-model",
        spec.base_model,
        "--adapter-dir",
        str(final_adapter),
        "--work-dir",
        str(spec.output_dir / "export"),
        "--skip-quantize",
    ]
    if spec.base_model_revision is not None:
        fuse_argv.extend(["--model-revision", spec.base_model_revision])
    fuse_rc = runner.run_fuse(fuse_argv)
    if fuse_rc != 0:
        raise RuntimeError(f"fuse_and_export exited with {fuse_rc}")
    emit_progress("fuse", completed=1, total=1, message="fused SafeTensors ready")


def run_worker_job(
    envelope: WorkerJobEnvelope | Mapping[str, object],
    *,
    runner: CudaStageRunner | None = None,
) -> None:
    """Execute SFT, optional DPO, and SafeTensors fusion stages with restart-safe caching."""
    t0 = time.monotonic()
    _configure_runtime_env()
    os.environ["MESH_DISTILL_PROGRESS"] = "1"
    job = (
        envelope
        if isinstance(envelope, WorkerJobEnvelope)
        else WorkerJobEnvelope.from_dict(envelope)
    )
    stage_runner = _DefaultCudaStageRunner() if runner is None else runner

    val_sft_path = job.spec.require_valid_val_sft_path()
    preset = _select_preset()
    train_sft_sha256 = (
        sha256_file(job.spec.train_sft_path)
        if job.spec.train_sft_path.is_file()
        else ""
    )
    val_sft_sha256 = sha256_file(val_sft_path) if val_sft_path is not None else ""

    train_dpo_sha256: str | None
    if job.spec.is_orpo():
        final_adapter, train_dpo_sha256 = _run_orpo_stage(job, preset, stage_runner)
    else:
        sft_digest = _sft_stage_digest(job, preset, train_sft_sha256, val_sft_sha256)
        sft_adapter = _run_sft_stage(
            job, preset, sft_digest, val_sft_path, stage_runner
        )
        final_adapter, train_dpo_sha256 = _run_dpo_stage(
            job, sft_digest, sft_adapter, stage_runner
        )
    _run_fuse_stage(job, final_adapter, stage_runner)

    write_selected_adapter(job.spec.output_dir, job.job_id, final_adapter)
    _write_worker_metrics(
        job.spec.output_dir,
        time.monotonic() - t0,
        max_seq_len=job.spec.max_seq_len,
        train_sft_sha256=train_sft_sha256,
        val_sft_sha256=val_sft_sha256 or None,
        train_dpo_sha256=train_dpo_sha256,
        is_orpo=job.spec.is_orpo(),
    )


def main() -> int:
    return run_worker_cli(run_worker_job, backend="cuda")


if __name__ == "__main__":
    raise SystemExit(main())
