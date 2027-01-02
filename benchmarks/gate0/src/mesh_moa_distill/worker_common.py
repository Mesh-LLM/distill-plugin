"""Shared stdlib-only domain models, atomic state I/O, and telemetry helpers for training workers."""

from __future__ import annotations

import hashlib
import importlib.metadata
import json
import math
import os
import shutil
import stat
import sys
import tempfile
from collections.abc import Callable, Mapping, Sequence
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Self, TextIO, TypeGuard


class EnvelopeError(ValueError):
    """Raised when a worker stdin job envelope is missing, malformed, or invalid."""


def is_positive_int(value: object) -> TypeGuard[int]:
    """Return True when `value` is a strictly positive `int` (excluding `bool`)."""
    return isinstance(value, int) and not isinstance(value, bool) and value > 0


def is_positive_finite(value: object) -> TypeGuard[int | float]:
    """Return True when `value` is a finite positive number (excluding `bool`)."""
    return (
        isinstance(value, (int, float))
        and not isinstance(value, bool)
        and math.isfinite(value)
        and value > 0.0
    )


def _require_non_empty_str(raw: Mapping[str, object], key: str) -> str:
    value = raw.get(key)
    if not isinstance(value, str) or not value.strip():
        raise EnvelopeError(f"spec.{key} must be a non-empty string")
    return value


def _require_non_empty_path_str(raw: Mapping[str, object], key: str) -> str:
    value = raw.get(key)
    if not isinstance(value, str) or not value:
        raise EnvelopeError(f"spec.{key} must be a non-empty path string")
    return value


def _optional_path_str(raw: Mapping[str, object], key: str) -> str | None:
    value = raw.get(key)
    if value is None:
        return None
    if not isinstance(value, str):
        raise EnvelopeError(f"spec.{key} must be a string or null")
    return value or None


def _optional_str(raw: Mapping[str, object], key: str) -> str | None:
    value = raw.get(key)
    if value is None:
        return None
    if not isinstance(value, str):
        raise EnvelopeError(f"spec.{key} must be a string or null")
    return value if value.strip() else None


def _require_non_negative_int(
    raw: Mapping[str, object], key: str, *, default: int | None = None
) -> int:
    value = raw.get(key)
    if value is None and default is not None:
        return default
    if not isinstance(value, int) or isinstance(value, bool) or value < 0:
        raise EnvelopeError(f"spec.{key} must be a non-negative integer")
    return value


def _require_positive_int(
    raw: Mapping[str, object], key: str, *, default: int | None = None
) -> int:
    value = raw.get(key)
    if value is None and default is not None:
        return default
    if not is_positive_int(value):
        raise EnvelopeError(f"spec.{key} must be a positive integer")
    return value


def _require_positive_float(
    raw: Mapping[str, object], key: str, *, default: float | None = None
) -> float:
    value = raw.get(key)
    if value is None and default is not None:
        return default
    if not is_positive_finite(value):
        raise EnvelopeError(f"spec.{key} must be a positive finite number")
    return float(value)


def _optional_positive_int(raw: Mapping[str, object], key: str) -> int | None:
    value = raw.get(key)
    if value is None:
        return None
    if not is_positive_int(value):
        raise EnvelopeError(f"spec.{key} must be a positive integer or null")
    return value


def _optional_bool(raw: Mapping[str, object], key: str, *, default: bool = False) -> bool:
    value = raw.get(key)
    if value is None:
        return default
    if not isinstance(value, bool):
        raise EnvelopeError(f"spec.{key} must be a boolean or null")
    return value


@dataclass(frozen=True, slots=True)
class WorkerJobSpec:
    """Validated training specification passed from the Rust `TrainerSupervisor`."""

    base_model: str
    base_model_revision: str | None
    train_sft_path: Path
    val_sft_path: Path | None
    train_dpo_path: Path | None
    output_dir: Path
    max_seq_len: int
    lora_r: int
    lora_alpha: int
    learning_rate: float
    sft_epochs: int
    dpo_beta: float
    dpo_learning_rate: float
    dpo_epochs: int
    checkpoint_interval_steps: int | None = None
    recipe: str | None = None
    packing: bool = False
    use_liger_kernel: bool = False
    allow_cpu_fallback: bool = False

    @classmethod
    def from_dict(cls, raw: Mapping[str, object]) -> Self:
        val_raw = _optional_path_str(raw, "val_sft_path")
        dpo_raw = _optional_path_str(raw, "train_dpo_path")
        dpo_epochs = (
            _require_positive_int(raw, "dpo_epochs", default=1)
            if dpo_raw is not None
            else _require_non_negative_int(raw, "dpo_epochs", default=1)
        )
        recipe_raw = _optional_str(raw, "recipe")
        return cls(
            base_model=_require_non_empty_str(raw, "base_model"),
            base_model_revision=_optional_str(raw, "base_model_revision"),
            train_sft_path=Path(_require_non_empty_path_str(raw, "train_sft_path")),
            val_sft_path=Path(val_raw) if val_raw is not None else None,
            train_dpo_path=Path(dpo_raw) if dpo_raw is not None else None,
            output_dir=Path(_require_non_empty_path_str(raw, "output_dir")),
            max_seq_len=_require_positive_int(raw, "max_seq_len"),
            lora_r=_require_positive_int(raw, "lora_r"),
            lora_alpha=_require_positive_int(raw, "lora_alpha"),
            learning_rate=_require_positive_float(raw, "learning_rate"),
            sft_epochs=_require_positive_int(raw, "sft_epochs"),
            dpo_beta=_require_positive_float(raw, "dpo_beta", default=0.1),
            dpo_learning_rate=_require_positive_float(raw, "dpo_learning_rate", default=1.5e-5),
            dpo_epochs=dpo_epochs,
            checkpoint_interval_steps=_optional_positive_int(raw, "checkpoint_interval_steps"),
            recipe=recipe_raw.strip().lower().replace("_", "-") if recipe_raw is not None else None,
            packing=_optional_bool(raw, "packing"),
            use_liger_kernel=_optional_bool(raw, "use_liger_kernel"),
            allow_cpu_fallback=_optional_bool(raw, "allow_cpu_fallback"),
        )

    def is_orpo(self) -> bool:
        """Return True when the job specifies the single-stage reference-free `orpo-lora` recipe."""
        return self.recipe == "orpo-lora"

    def require_valid_val_sft_path(self) -> Path | None:
        """Return `val_sft_path` after verifying it is a regular non-symlink file when set."""
        if self.val_sft_path is None:
            return None
        if self.val_sft_path.is_symlink() or not self.val_sft_path.is_file():
            raise FileNotFoundError(
                f"val_sft_path does not exist or is not a regular file: {self.val_sft_path}"
            )
        return self.val_sft_path

    def active_dpo_path(self) -> Path | None:
        """Return `train_dpo_path` when configured, failing loudly if it is missing, a symlink, or empty."""
        if self.train_dpo_path is None:
            return None
        if self.train_dpo_path.is_symlink() or not self.train_dpo_path.is_file():
            raise FileNotFoundError(
                f"train_dpo_path does not exist or is not a regular file: {self.train_dpo_path}"
            )
        if self.train_dpo_path.stat().st_size == 0:
            raise ValueError(f"train_dpo_path is empty: {self.train_dpo_path}")
        return self.train_dpo_path


@dataclass(frozen=True, slots=True)
class WorkerJobEnvelope:
    """Top-level JSON job envelope delivered on stdin to a training worker."""

    job_id: str
    spec: WorkerJobSpec

    @classmethod
    def from_dict(cls, raw: object) -> Self:
        if not isinstance(raw, Mapping):
            raise EnvelopeError("worker job envelope must be a JSON object")
        spec_raw = raw.get("spec")
        if not isinstance(spec_raw, Mapping):
            raise EnvelopeError("worker job envelope must be an object with a `spec` dict")
        job_id_raw = raw.get("job_id")
        job_id = str(job_id_raw) if job_id_raw is not None else ""
        return cls(job_id=job_id, spec=WorkerJobSpec.from_dict(spec_raw))

    @classmethod
    def read_from_stdin(cls, stream: TextIO | None = None) -> Self:
        source = sys.stdin if stream is None else stream
        line = source.readline()
        if not line.strip():
            raise EnvelopeError("missing worker job envelope on stdin")
        try:
            parsed: object = json.loads(line)
        except json.JSONDecodeError as exc:
            raise EnvelopeError(f"invalid worker job envelope JSON: {exc}") from exc
        return cls.from_dict(parsed)


@dataclass(slots=True)
class StageTelemetry:
    """Mutable accumulator for per-stage throughput and peak memory telemetry."""

    tokens_per_sec_samples: list[float] = field(default_factory=list)
    peak_mem_mib: int = 0

    def record_tokens_per_sec(self, value: float) -> None:
        if is_positive_finite(value):
            self.tokens_per_sec_samples.append(float(value))

    def record_peak_mem_mib(self, mib: int) -> None:
        if is_positive_int(mib) and mib > self.peak_mem_mib:
            self.peak_mem_mib = mib

    def merge_from(self, other: StageTelemetry) -> None:
        self.tokens_per_sec_samples.extend(other.tokens_per_sec_samples)
        self.peak_mem_mib = max(self.peak_mem_mib, other.peak_mem_mib)

    def mean_tokens_per_sec(self) -> float | None:
        if not self.tokens_per_sec_samples:
            return None
        return sum(self.tokens_per_sec_samples) / len(self.tokens_per_sec_samples)

    def to_stamp_fields(self) -> dict[str, object]:
        fields: dict[str, object] = {}
        if self.tokens_per_sec_samples:
            fields["tokens_per_sec_samples"] = list(self.tokens_per_sec_samples)
        if self.peak_mem_mib > 0:
            fields["peak_mem_mib"] = self.peak_mem_mib
        return fields


@dataclass(frozen=True, slots=True)
class MlxProfile:
    """Unified-memory-bounded Apple Silicon LoRA hyperparameters."""

    preset: str
    num_layers: int
    batch_size: int
    max_seq_len: int
    grad_checkpoint: bool = True


@dataclass(frozen=True, slots=True)
class WorkerMetrics:
    """Serialized contents of `<output_dir>/worker-metrics.json`."""

    trainer_versions: dict[str, str]
    elapsed_secs: float
    max_seq_len: int
    train_sft_sha256: str
    val_sft_sha256: str | None = None
    train_dpo_sha256: str | None = None
    tokens_per_sec: float | None = None
    peak_mem_mib: int | None = None
    seed: int = 42

    def to_dict(self) -> dict[str, object]:
        payload: dict[str, object] = {
            "trainer_versions": dict(self.trainer_versions),
            "elapsed_secs": round(self.elapsed_secs, 2),
            "seed": self.seed,
            "max_seq_len": self.max_seq_len,
        }
        if self.train_sft_sha256:
            payload["train_sft_sha256"] = self.train_sft_sha256
        if self.val_sft_sha256:
            payload["val_sft_sha256"] = self.val_sft_sha256
        if self.train_dpo_sha256:
            payload["train_dpo_sha256"] = self.train_dpo_sha256
        if self.tokens_per_sec is not None and is_positive_finite(self.tokens_per_sec):
            payload["tokens_per_sec"] = round(float(self.tokens_per_sec), 2)
        if self.peak_mem_mib is not None and is_positive_int(self.peak_mem_mib):
            payload["peak_mem_mib"] = self.peak_mem_mib
        return payload


def sha256_file(path: Path) -> str:
    """Return the lowercase hex SHA-256 digest of `path`."""
    digest = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def spec_digest(payload: Mapping[str, object]) -> str:
    """Hash a canonical sorted-key JSON mapping for stage-stamp cache invalidation."""
    canonical = json.dumps(payload, sort_keys=True, separators=(",", ":")).encode("utf-8")
    return hashlib.sha256(canonical).hexdigest()


def read_json_dict(path: Path) -> dict[str, object] | None:
    """Read a regular non-symlink JSON object file, returning `None` on error or type mismatch."""
    if path.is_symlink():
        return None
    flags = os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0) | getattr(os, "O_NONBLOCK", 0)
    try:
        fd = os.open(path, flags)
    except OSError:
        return None
    try:
        if not stat.S_ISREG(os.fstat(fd).st_mode):
            os.close(fd)
            return None
        fh = os.fdopen(fd, "r", encoding="utf-8")
    except OSError:
        os.close(fd)
        return None
    try:
        with fh:
            parsed: object = json.load(fh)
    except (OSError, UnicodeDecodeError, json.JSONDecodeError):
        return None
    return parsed if isinstance(parsed, dict) else None


def write_json_atomic_fsync(dest: Path, payload: Mapping[str, object]) -> None:
    """Atomically write a JSON object to `dest` with exclusive temp file and `fsync` before replace."""
    data = json.dumps(payload, indent=2) + "\n"
    dest.parent.mkdir(parents=True, exist_ok=True)
    tmp_path: Path | None = None
    try:
        with tempfile.NamedTemporaryFile(
            mode="w",
            encoding="utf-8",
            dir=dest.parent,
            prefix=f".{dest.name}.",
            suffix=".tmp",
            delete=False,
        ) as fh:
            tmp_path = Path(fh.name)
            fh.write(data)
            fh.flush()
            os.fsync(fh.fileno())
        tmp_path.replace(dest)
    except BaseException:
        if tmp_path is not None:
            tmp_path.unlink(missing_ok=True)
        raise


def matches_in_progress_stage(stage_dir: Path, expected_digest: str) -> bool:
    """Return True if `stage_dir/in_progress_stage.json` matches `expected_digest`."""
    parsed = read_json_dict(stage_dir / "in_progress_stage.json")
    return parsed is not None and parsed.get("spec_sha256") == expected_digest


def write_in_progress_stage(stage_dir: Path, spec_sha256: str) -> None:
    """Persist an in-progress stage marker before launching resumable training."""
    write_json_atomic_fsync(stage_dir / "in_progress_stage.json", {"spec_sha256": spec_sha256})


def clear_in_progress_stage(stage_dir: Path) -> None:
    """Remove the in-progress stage marker after successful stage completion."""
    (stage_dir / "in_progress_stage.json").unlink(missing_ok=True)


def write_stage_stamp(
    adapter_dir: Path,
    spec_sha256: str,
    telemetry: StageTelemetry | None = None,
) -> None:
    """Atomically write `worker_stage.json` for a completed stage adapter."""
    payload: dict[str, object] = {"spec_sha256": spec_sha256}
    if telemetry is not None:
        payload.update(telemetry.to_stamp_fields())
    write_json_atomic_fsync(adapter_dir / "worker_stage.json", payload)


def read_stage_stamp_telemetry(adapter_dir: Path) -> StageTelemetry:
    """Extract persisted telemetry from `adapter_dir/worker_stage.json` if present."""
    result = StageTelemetry()
    stamp = read_json_dict(adapter_dir / "worker_stage.json")
    if stamp is None:
        return result
    samples = stamp.get("tokens_per_sec_samples")
    if isinstance(samples, list):
        for item in samples:
            if is_positive_finite(item):
                result.record_tokens_per_sec(float(item))
    peak = stamp.get("peak_mem_mib")
    if is_positive_int(peak):
        result.record_peak_mem_mib(peak)
    return result


def write_selected_adapter(out_dir: Path, job_id: str, adapter_dir: Path) -> None:
    """Atomically record the final selected adapter directory for Rust post-train export."""
    write_json_atomic_fsync(
        out_dir / "export" / "selected_adapter.json",
        {"job_id": job_id, "adapter_dir": str(adapter_dir)},
    )


def write_worker_metrics(out_dir: Path, metrics: WorkerMetrics) -> None:
    """Best-effort atomic write of `worker-metrics.json`."""
    try:
        write_json_atomic_fsync(out_dir / "worker-metrics.json", metrics.to_dict())
    except OSError as exc:
        print(f"warning: failed writing worker-metrics.json: {exc}", file=sys.stderr)


def collect_trainer_versions(packages: Sequence[str]) -> dict[str, str]:
    """Return installed distribution versions for each available package in `packages`."""
    versions: dict[str, str] = {}
    for pkg in packages:
        try:
            versions[pkg] = importlib.metadata.version(pkg)
        except importlib.metadata.PackageNotFoundError:
            continue
    return versions


def emit_progress(
    stage: str,
    *,
    completed: int | None = None,
    total: int | None = None,
    loss: float | None = None,
    message: str | None = None,
) -> None:
    """Emit a structured progress line consumed by `mesh-distill`'s Rust supervisor."""
    payload: dict[str, object] = {"stage": stage}
    if completed is not None:
        payload["completed"] = completed
    if total is not None:
        payload["total"] = total
    if loss is not None:
        payload["loss"] = loss
    if message:
        payload["message"] = message
    print(f"MESH_DISTILL_PROGRESS:{json.dumps(payload, separators=(',', ':'))}", flush=True)


def atomic_replace_adapter_dir(
    output_dir: Path,
    stage: str,
    save_fn: Callable[[Path], None],
) -> Path:
    """Save an adapter into a staging directory, stamp completion, and swap into `output_dir/adapter`."""
    output_dir.mkdir(parents=True, exist_ok=True)
    adapter_dir = output_dir / "adapter"
    tmp_adapter = Path(tempfile.mkdtemp(prefix=".adapter.", suffix=".tmp", dir=output_dir))
    backup_dir = output_dir / f".adapter.{tmp_adapter.name.removeprefix('.adapter.')}.bak"
    had_existing = False
    try:
        if backup_dir.exists():
            shutil.rmtree(backup_dir)
        save_fn(tmp_adapter)
        write_json_atomic_fsync(
            tmp_adapter / "adapter_complete.json",
            {"stage": stage, "complete": True},
        )
        had_existing = adapter_dir.exists()
        if had_existing:
            adapter_dir.replace(backup_dir)
        tmp_adapter.replace(adapter_dir)
    except BaseException:
        if had_existing and backup_dir.exists() and not adapter_dir.exists():
            backup_dir.replace(adapter_dir)
        shutil.rmtree(tmp_adapter, ignore_errors=True)
        raise
    if backup_dir.exists():
        shutil.rmtree(backup_dir, ignore_errors=True)
    return adapter_dir


def append_step_metrics(metrics_path: Path, record: Mapping[str, object]) -> None:
    """Append one compact structured step-metric JSONL record for offline analysis and Web UI plotting."""
    metrics_path.parent.mkdir(parents=True, exist_ok=True)
    line = json.dumps(dict(record), separators=(",", ":"), sort_keys=True)
    with metrics_path.open("a", encoding="utf-8") as fh:
        fh.write(line + "\n")
        fh.flush()


def _finite_float_field(
    logs: Mapping[str, Any], key: str, *, digits: int | None = None
) -> float | None:
    raw = logs.get(key)
    if isinstance(raw, (int, float)) and not isinstance(raw, bool):
        val = float(raw)
        if math.isfinite(val):
            return round(val, digits) if digits is not None else val
    return None


def build_hf_progress_callback(stage: str, *, metrics_path: Path | None = None) -> Any | None:
    """Return a `transformers.TrainerCallback` emitting `MESH_DISTILL_PROGRESS:` and optional `metrics.jsonl`."""
    emit_enabled = os.environ.get("MESH_DISTILL_PROGRESS") == "1"
    if not emit_enabled and metrics_path is None:
        return None
    import time

    from transformers import TrainerCallback  # pyright: ignore[reportMissingImports]

    class _MeshProgressCallback(TrainerCallback):  # type: ignore[misc]
        def on_log(
            self,
            args: Any,
            state: Any,
            control: Any,
            logs: Any = None,
            **kwargs: Any,
        ) -> None:
            del args, control, kwargs
            step = int(getattr(state, "global_step", 0))
            total = int(getattr(state, "max_steps", 0))
            log_map: Mapping[str, Any] = logs if isinstance(logs, Mapping) else {}
            loss_val = _finite_float_field(log_map, "loss", digits=4)
            if emit_enabled:
                emit_progress(
                    stage,
                    completed=step,
                    total=total if total > 0 else None,
                    loss=loss_val,
                    message=f"step {step}/{total}" if total > 0 else None,
                )
            if metrics_path is not None and (loss_val is not None or "eval_loss" in log_map):
                row: dict[str, object] = {
                    "stage": stage,
                    "step": step,
                    "timestamp": round(time.time(), 3),
                }
                if total > 0:
                    row["max_steps"] = total
                epoch_val = _finite_float_field(log_map, "epoch", digits=4)
                if epoch_val is not None:
                    row["epoch"] = epoch_val
                if loss_val is not None:
                    row["loss"] = loss_val
                eval_loss = _finite_float_field(log_map, "eval_loss", digits=4)
                if eval_loss is not None:
                    row["eval_loss"] = eval_loss
                lr_val = _finite_float_field(log_map, "learning_rate")
                if lr_val is not None:
                    row["learning_rate"] = lr_val
                grad_norm = _finite_float_field(log_map, "grad_norm", digits=4)
                if grad_norm is not None:
                    row["grad_norm"] = grad_norm
                append_step_metrics(metrics_path, row)

    return _MeshProgressCallback()


def run_worker_cli(
    run_fn: Callable[[WorkerJobEnvelope], None],
    *,
    backend: str,
    stdin: TextIO | None = None,
) -> int:
    """Shared CLI entrypoint for isolated worker scripts with uniform exit codes."""
    try:
        envelope = WorkerJobEnvelope.read_from_stdin(stdin)
    except EnvelopeError as exc:
        print(str(exc), file=sys.stderr)
        return 2
    try:
        run_fn(envelope)
    except ModuleNotFoundError as exc:
        missing = exc.name or str(exc)
        print(
            f"missing Python dependency '{missing}'; run 'mesh-distill setup-worker --backend {backend}' "
            f"to install into the managed venv (and point worker_python to it if customized), "
            f"or install '{missing}' into the configured worker_python",
            file=sys.stderr,
        )
        return 3
    return 0
