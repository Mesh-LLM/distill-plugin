"""Bounded QLoRA SFT trainer for Qwen3-1.7B / Qwen3-4B with Orin Nano and cloud GPU presets."""

from __future__ import annotations

import argparse
import importlib.util
import inspect
import json
import math
import time
from collections.abc import Mapping, Sequence
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Any

from .worker_common import (
    atomic_replace_adapter_dir,
    build_hf_progress_callback,
    is_positive_finite,
    is_positive_int,
    read_json_dict,
    sha256_file,
    write_json_atomic_fsync,
)


def resolve_torch_accelerator(
    torch_mod: Any,
    *,
    want_4bit: bool,
    allow_cpu_fallback: bool,
) -> tuple[str, Any, bool, str | None]:
    """Resolve `(backend, compute_dtype, effective_4bit, device_map)` for CUDA, ROCm, XPU, or CPU.

    Raises `RuntimeError` when no GPU accelerator is available and `allow_cpu_fallback` is False.
    """
    bnb_available = importlib.util.find_spec("bitsandbytes") is not None
    if torch_mod.cuda.is_available():
        hip_ver = getattr(getattr(torch_mod, "version", None), "hip", None)
        if hip_ver:
            return "rocm", torch_mod.bfloat16, False, "auto"
        use_bf16 = torch_mod.cuda.get_device_capability(0)[0] >= 8
        compute_dtype = torch_mod.bfloat16 if use_bf16 else torch_mod.float16
        return "cuda", compute_dtype, bool(want_4bit and bnb_available), "auto"

    xpu_mod = getattr(torch_mod, "xpu", None)
    if xpu_mod is not None and xpu_mod.is_available():
        return "xpu", torch_mod.bfloat16, False, "auto"

    if not allow_cpu_fallback:
        raise RuntimeError(
            "no CUDA, ROCm, or Intel XPU accelerator detected; pass --allow-cpu-fallback "
            "(or allow_cpu_fallback=true) to run LoRA training on CPU"
        )
    return "cpu", torch_mod.float32, False, None


def _optional_trl_config_kwargs(
    config_cls: Any,
    *,
    packing: bool = False,
    use_liger_kernel: bool = False,
) -> dict[str, Any]:
    """Pass supported optional TRL throughput kwargs (`packing`, `use_liger_kernel`) safely."""
    try:
        params = inspect.signature(config_cls.__init__).parameters
    except (TypeError, ValueError):
        return {}
    kwargs: dict[str, Any] = {}
    if packing and "packing" in params:
        kwargs["packing"] = True
    if use_liger_kernel:
        if importlib.util.find_spec("liger_kernel") is None:
            raise RuntimeError(
                "use_liger_kernel=True requested, but 'liger-kernel' is not installed in worker_python"
            )
        if "use_liger_kernel" in params:
            kwargs["use_liger_kernel"] = True
    return kwargs


def _pretrained_dtype_kwarg(model_cls: Any, dtype: Any) -> dict[str, Any]:
    """Select `dtype` vs `torch_dtype` according to the installed `transformers` signature."""
    try:
        params = inspect.signature(model_cls.from_pretrained).parameters
    except (TypeError, ValueError):
        return {"torch_dtype": dtype}
    return {"dtype": dtype} if "dtype" in params else {"torch_dtype": dtype}


@dataclass(frozen=True, slots=True)
class TrainPreset:
    name: str
    max_seq_len: int
    lora_r: int
    lora_alpha: int
    lora_dropout: float
    batch_size: int
    grad_accum: int
    learning_rate: float
    weight_decay: float
    max_grad_norm: float
    epochs: int
    use_4bit: bool
    gradient_checkpointing: bool
    max_steps: int


PRESETS: dict[str, TrainPreset] = {
    "orin-nano-8gb": TrainPreset(
        name="orin-nano-8gb",
        max_seq_len=1024,
        lora_r=8,
        lora_alpha=16,
        lora_dropout=0.1,
        batch_size=1,
        grad_accum=8,
        learning_rate=6e-5,
        weight_decay=0.01,
        max_grad_norm=1.0,
        epochs=3,
        use_4bit=True,
        gradient_checkpointing=True,
        max_steps=-1,
    ),
    "orin-nano-4b": TrainPreset(
        name="orin-nano-4b",
        max_seq_len=1024,
        lora_r=8,
        lora_alpha=16,
        lora_dropout=0.1,
        batch_size=1,
        grad_accum=8,
        learning_rate=5e-5,
        weight_decay=0.01,
        max_grad_norm=1.0,
        epochs=3,
        use_4bit=True,
        gradient_checkpointing=True,
        max_steps=-1,
    ),
    "cloud-24gb": TrainPreset(
        name="cloud-24gb",
        max_seq_len=1536,
        lora_r=16,
        lora_alpha=32,
        lora_dropout=0.1,
        batch_size=2,
        grad_accum=4,
        learning_rate=8e-5,
        weight_decay=0.01,
        max_grad_norm=1.0,
        epochs=3,
        use_4bit=True,
        gradient_checkpointing=True,
        max_steps=-1,
    ),
}

TARGET_MODULES = [
    "q_proj",
    "k_proj",
    "v_proj",
    "o_proj",
    "gate_proj",
    "up_proj",
    "down_proj",
]


def build_run_config(
    *,
    model: str,
    model_revision: str | None,
    preset_name: str,
    train_file: Path,
    eval_file: Path | None,
    output_dir: Path,
    seed: int = 42,
    epochs: int | None = None,
    max_steps: int | None = None,
    learning_rate: float | None = None,
    max_seq_len: int | None = None,
    lora_r: int | None = None,
    lora_alpha: int | None = None,
    packing: bool = False,
    use_liger_kernel: bool = False,
    allow_cpu_fallback: bool = False,
) -> dict[str, Any]:
    if preset_name not in PRESETS:
        raise ValueError(f"unknown preset {preset_name!r}; choose from {sorted(PRESETS)}")
    preset = PRESETS[preset_name]
    cfg = asdict(preset)
    if epochs is not None:
        if not is_positive_int(epochs):
            raise ValueError(f"epochs must be a positive integer, got {epochs!r}")
        cfg["epochs"] = epochs
    if max_steps is not None:
        if isinstance(max_steps, bool) or (max_steps != -1 and max_steps <= 0):
            raise ValueError(f"max_steps must be -1 or a positive integer, got {max_steps!r}")
        cfg["max_steps"] = max_steps
    if learning_rate is not None:
        if not is_positive_finite(learning_rate):
            raise ValueError(
                f"learning_rate must be a positive finite number, got {learning_rate!r}"
            )
        cfg["learning_rate"] = float(learning_rate)
    if max_seq_len is not None:
        if not is_positive_int(max_seq_len):
            raise ValueError(f"max_seq_len must be a positive integer, got {max_seq_len!r}")
        cfg["max_seq_len"] = max_seq_len
    if lora_r is not None:
        if not is_positive_int(lora_r):
            raise ValueError(f"lora_r must be a positive integer, got {lora_r!r}")
        cfg["lora_r"] = lora_r
    if lora_alpha is not None:
        if not is_positive_int(lora_alpha):
            raise ValueError(f"lora_alpha must be a positive integer, got {lora_alpha!r}")
        cfg["lora_alpha"] = lora_alpha
    return {
        "model": model,
        "model_revision": model_revision,
        "train_file": str(train_file),
        "train_file_sha256": sha256_file(train_file),
        "eval_file": str(eval_file) if eval_file else None,
        "eval_file_sha256": sha256_file(eval_file) if eval_file else None,
        "output_dir": str(output_dir),
        "seed": seed,
        "target_modules": list(TARGET_MODULES),
        "assistant_only_loss": True,
        "packing": bool(packing),
        "use_liger_kernel": bool(use_liger_kernel),
        "allow_cpu_fallback": bool(allow_cpu_fallback),
        "preset": cfg,
    }


def _count_jsonl_rows(path: Path) -> int:
    count = 0
    with path.open("r", encoding="utf-8") as fh:
        for lineno, line in enumerate(fh, start=1):
            if not line.strip():
                continue
            try:
                row: object = json.loads(line)
            except json.JSONDecodeError as exc:
                raise ValueError(f"invalid JSON at {path}:{lineno}") from exc
            if (
                not isinstance(row, dict)
                or not isinstance(row.get("messages"), list)
                or len(row["messages"]) < 2
            ):
                raise ValueError(
                    f"invalid SFT row at {path}:{lineno}: expected object with >=2 messages"
                )
            messages: list[object] = row["messages"]
            last_role = ""
            last_content = ""
            for idx, msg in enumerate(messages):
                if not isinstance(msg, dict):
                    raise ValueError(
                        f"invalid SFT message at {path}:{lineno} index {idx}: expected object"
                    )
                role = msg.get("role")
                content = msg.get("content")
                if not isinstance(role, str) or not role.strip():
                    raise ValueError(
                        f"invalid SFT message at {path}:{lineno} index {idx}: missing non-empty role"
                    )
                if not isinstance(content, str):
                    raise ValueError(
                        f"invalid SFT message at {path}:{lineno} index {idx}: content must be a string"
                    )
                last_role = role.strip()
                last_content = content
            if last_role != "assistant":
                raise ValueError(
                    f"invalid SFT row at {path}:{lineno}: final message must have role 'assistant'"
                )
            if not last_content.strip():
                raise ValueError(
                    f"invalid SFT row at {path}:{lineno}: final assistant message must be non-empty"
                )
            count += 1
    return count


def _apply_chat_template(
    tokenizer: Any,
    messages: Sequence[Mapping[str, str]],
    *,
    add_generation_prompt: bool,
) -> str:
    """Render messages with Qwen3 thinking disabled when supported, matching skippy's default."""
    try:
        rendered = tokenizer.apply_chat_template(
            messages,
            tokenize=False,
            add_generation_prompt=add_generation_prompt,
            enable_thinking=False,
        )
    except TypeError:
        rendered = tokenizer.apply_chat_template(
            messages,
            tokenize=False,
            add_generation_prompt=add_generation_prompt,
        )
    return str(rendered)


def messages_to_prompt_completion(
    tokenizer: Any, messages: Sequence[Mapping[str, str]]
) -> dict[str, str]:
    """Split a chat example into (prompt, completion) so TRL masks prompt tokens reliably."""
    if len(messages) < 2 or messages[-1].get("role") != "assistant":
        raise ValueError("SFT example must end with an assistant message")
    prompt = _apply_chat_template(tokenizer, messages[:-1], add_generation_prompt=True)
    full = _apply_chat_template(tokenizer, messages, add_generation_prompt=False)
    if full.startswith(prompt):
        completion = full[len(prompt) :]
    else:
        eos = getattr(tokenizer, "eos_token", None) or ""
        completion = messages[-1]["content"] + eos
    return {"prompt": prompt, "completion": completion}


def compute_tokens_per_sec(trained_tokens: int, wall_secs: float) -> float | None:
    """Return rounded training throughput in tokens/sec when both counts are positive and finite."""
    if (
        isinstance(trained_tokens, bool)
        or isinstance(wall_secs, bool)
        or trained_tokens <= 0
        or not math.isfinite(wall_secs)
        or wall_secs <= 0.0
    ):
        return None
    rate = trained_tokens / wall_secs
    return round(rate, 2) if math.isfinite(rate) and rate > 0.0 else None


def _load_sft_model_and_tokenizer(
    *,
    model_id: str,
    revision: str | None,
    use_4bit: bool,
    attn_implementation: str | None,
    torch_mod: Any,
    allow_cpu_fallback: bool = False,
) -> tuple[Any, Any, Any, str, bool]:
    from transformers import (  # pyright: ignore[reportMissingImports]
        AutoModelForCausalLM,
        AutoTokenizer,
        BitsAndBytesConfig,
    )

    backend, compute_dtype, effective_4bit, device_map = resolve_torch_accelerator(
        torch_mod, want_4bit=use_4bit, allow_cpu_fallback=allow_cpu_fallback
    )
    quant_config = (
        BitsAndBytesConfig(
            load_in_4bit=True,
            bnb_4bit_quant_type="nf4",
            bnb_4bit_use_double_quant=True,
            bnb_4bit_compute_dtype=compute_dtype,
        )
        if effective_4bit
        else None
    )
    tokenizer = AutoTokenizer.from_pretrained(model_id, revision=revision, use_fast=True)
    if tokenizer.pad_token is None:
        tokenizer.pad_token = tokenizer.eos_token

    model_kwargs: dict[str, Any] = {
        "revision": revision,
        "quantization_config": quant_config,
        **_pretrained_dtype_kwarg(AutoModelForCausalLM, compute_dtype),
        "use_safetensors": True,
    }
    if device_map is not None:
        model_kwargs["device_map"] = device_map
    if attn_implementation:
        model_kwargs["attn_implementation"] = attn_implementation
    model = AutoModelForCausalLM.from_pretrained(model_id, **model_kwargs)
    model.config.use_cache = False
    return model, tokenizer, compute_dtype, backend, effective_4bit


def _prepare_sft_datasets(
    tokenizer: Any,
    train_file: str,
    eval_file: str | None,
    max_len: int,
) -> tuple[Any, Any | None, int, int]:
    from datasets import load_dataset  # pyright: ignore[reportMissingImports]

    bos_extra = 1 if getattr(tokenizer, "bos_token_id", None) is not None else 0

    def _to_pc(row: dict[str, Any]) -> dict[str, str]:
        return messages_to_prompt_completion(tokenizer, row["messages"])

    def _fits_eos_safe(row: dict[str, str]) -> bool:
        p_ids = tokenizer.encode(row["prompt"], add_special_tokens=False)
        c_ids = tokenizer.encode(row["completion"], add_special_tokens=False)
        return len(p_ids) + len(c_ids) + bos_extra <= max_len

    raw_train = load_dataset("json", data_files=train_file, split="train")
    mapped_train = raw_train.map(_to_pc, remove_columns=list(raw_train.column_names))
    train_dataset = mapped_train.filter(_fits_eos_safe)
    dropped_over_max = len(mapped_train) - len(train_dataset)
    if len(train_dataset) == 0:
        raise ValueError(f"all {len(mapped_train)} training rows exceeded max_seq_len={max_len}")
    epoch_tokens = sum(
        len(tokenizer.encode(r["prompt"], add_special_tokens=False))
        + len(tokenizer.encode(r["completion"], add_special_tokens=False))
        + bos_extra
        for r in train_dataset
    )

    eval_dataset = None
    if eval_file:
        raw_eval = load_dataset("json", data_files=eval_file, split="train")
        filtered_eval = raw_eval.map(_to_pc, remove_columns=list(raw_eval.column_names)).filter(
            _fits_eos_safe
        )
        if len(filtered_eval) > 0:
            eval_dataset = filtered_eval
    return train_dataset, eval_dataset, dropped_over_max, epoch_tokens


def _read_resume_checkpoint_progress(resume_ckpt: object) -> tuple[int, float]:
    if not resume_ckpt:
        return 0, 0.0
    prev_state = read_json_dict(Path(str(resume_ckpt)) / "trainer_state.json")
    if prev_state is None:
        return 0, 0.0
    prev_tok = prev_state.get("num_input_tokens_seen", 0)
    start_tokens = int(prev_tok) if is_positive_finite(prev_tok) else 0
    prev_ep = prev_state.get("epoch", 0.0)
    start_epoch = float(prev_ep) if is_positive_finite(prev_ep) else 0.0
    return start_tokens, start_epoch


def _estimate_sft_trained_tokens(
    *,
    trainer_state: Any,
    train_metrics: Mapping[str, object],
    epoch_tokens: int,
    configured_epochs: float,
    start_tokens: int,
    start_epoch: float,
) -> int:
    raw_seen = getattr(trainer_state, "num_input_tokens_seen", 0)
    if is_positive_finite(raw_seen) and int(raw_seen) > start_tokens:
        return int(raw_seen) - start_tokens
    raw_metric_tokens = train_metrics.get("num_tokens")
    if is_positive_finite(raw_metric_tokens) and int(raw_metric_tokens) > start_tokens:
        return int(raw_metric_tokens) - start_tokens
    state_epoch = getattr(trainer_state, "epoch", None)
    if is_positive_finite(state_epoch):
        final_epoch = float(state_epoch)
    else:
        epochs_done = train_metrics.get("epoch", configured_epochs)
        final_epoch = float(epochs_done) if is_positive_finite(epochs_done) else configured_epochs
    return round(epoch_tokens * max(0.0, final_epoch - start_epoch))


def run_training(config: dict[str, Any]) -> dict[str, Any]:
    import peft  # pyright: ignore[reportMissingImports]
    import torch  # pyright: ignore[reportMissingImports]
    import transformers  # pyright: ignore[reportMissingImports]
    import trl  # pyright: ignore[reportMissingImports]
    from peft import LoraConfig  # pyright: ignore[reportMissingImports]
    from trl import SFTConfig, SFTTrainer  # pyright: ignore[reportMissingImports]

    bnb_version: str | None = None
    if importlib.util.find_spec("bitsandbytes") is not None:
        import bitsandbytes  # pyright: ignore[reportMissingImports]

        bnb_version = getattr(bitsandbytes, "__version__", None)

    preset = config["preset"]
    packing = bool(config.get("packing", False))
    use_liger_kernel = bool(config.get("use_liger_kernel", False))
    allow_cpu_fallback = bool(config.get("allow_cpu_fallback", False))
    out_dir = Path(config["output_dir"])
    out_dir.mkdir(parents=True, exist_ok=True)
    versions: dict[str, str] = {
        "torch": torch.__version__,
        "transformers": transformers.__version__,
        "peft": peft.__version__,
        "trl": trl.__version__,
    }
    if bnb_version is not None:
        versions["bitsandbytes"] = bnb_version
    run_record: dict[str, Any] = {
        **config,
        "versions": versions,
    }

    model, tokenizer, compute_dtype, backend, effective_4bit = _load_sft_model_and_tokenizer(
        model_id=config["model"],
        revision=config.get("model_revision"),
        use_4bit=bool(preset["use_4bit"]),
        allow_cpu_fallback=allow_cpu_fallback,
        attn_implementation=config.get("attn_implementation"),
        torch_mod=torch,
    )
    max_len = int(preset["max_seq_len"])
    train_dataset, eval_dataset, dropped_over_max, epoch_tokens = _prepare_sft_datasets(
        tokenizer, config["train_file"], config.get("eval_file"), max_len
    )

    eff_batch = max(1, int(preset["batch_size"]) * int(preset["grad_accum"]))
    effective_rows = (
        max(1, math.ceil(epoch_tokens / max(1, max_len))) if packing else len(train_dataset)
    )
    est_steps = max(1, math.ceil(effective_rows / eff_batch) * int(preset["epochs"]))
    total_steps = int(preset["max_steps"]) if int(preset["max_steps"]) > 0 else est_steps
    warmup_steps = max(1, round(total_steps * 0.05))
    save_steps_raw = config.get("save_steps")
    save_steps = save_steps_raw if is_positive_int(save_steps_raw) else None

    peft_config = LoraConfig(
        r=preset["lora_r"],
        lora_alpha=preset["lora_alpha"],
        lora_dropout=preset["lora_dropout"],
        bias="none",
        task_type="CAUSAL_LM",
        target_modules=config["target_modules"],
    )
    extra_sft_kwargs = _optional_trl_config_kwargs(
        SFTConfig,
        packing=packing,
        use_liger_kernel=use_liger_kernel,
    )
    sft_args = SFTConfig(
        output_dir=str(out_dir),
        max_length=max_len,
        per_device_train_batch_size=preset["batch_size"],
        gradient_accumulation_steps=preset["grad_accum"],
        learning_rate=preset["learning_rate"],
        weight_decay=float(preset.get("weight_decay", 0.01)),
        max_grad_norm=float(preset.get("max_grad_norm", 1.0)),
        num_train_epochs=preset["epochs"],
        max_steps=preset["max_steps"],
        gradient_checkpointing=preset["gradient_checkpointing"] and backend != "cpu",
        completion_only_loss=True,
        optim="paged_adamw_8bit" if effective_4bit else "adamw_torch",
        lr_scheduler_type="cosine",
        warmup_steps=warmup_steps,
        logging_steps=5,
        eval_strategy="epoch" if eval_dataset is not None else "no",
        save_strategy="steps" if save_steps is not None else "epoch",
        save_steps=save_steps if save_steps is not None else 500,
        save_total_limit=2,
        seed=config["seed"],
        bf16=compute_dtype == torch.bfloat16,
        # no-link: permanent precision configuration — with 4-bit NF4 on FP16-only GPUs (e.g. T4),
        # bnb_4bit_compute_dtype=float16 already runs matmuls in FP16; enabling AMP GradScaler
        # (fp16=True) trips on FP16 LoRA gradients.
        fp16=(compute_dtype == torch.float16) and not effective_4bit,
        use_cpu=backend == "cpu",
        report_to=[],
        **extra_sft_kwargs,
    )

    if torch.cuda.is_available():
        torch.cuda.reset_peak_memory_stats()

    progress_cb = build_hf_progress_callback("sft", metrics_path=out_dir / "metrics.jsonl")
    callbacks: list[Any] = [progress_cb] if progress_cb is not None else []
    trainer = SFTTrainer(
        model=model,
        args=sft_args,
        train_dataset=train_dataset,
        eval_dataset=eval_dataset,
        processing_class=tokenizer,
        peft_config=peft_config,
        callbacks=callbacks,
    )
    resume_ckpt = config.get("resume_from_checkpoint")
    start_tokens, start_epoch = _read_resume_checkpoint_progress(resume_ckpt)
    t0 = time.monotonic()
    train_output = trainer.train(resume_from_checkpoint=resume_ckpt)
    elapsed = time.monotonic() - t0
    wall_secs = round(elapsed, 2)

    trained_tokens = _estimate_sft_trained_tokens(
        trainer_state=trainer.state,
        train_metrics=train_output.metrics,
        epoch_tokens=epoch_tokens,
        configured_epochs=float(preset["epochs"]),
        start_tokens=start_tokens,
        start_epoch=start_epoch,
    )
    tokens_per_sec = compute_tokens_per_sec(trained_tokens, elapsed)

    def _save_adapter(tmp_dir: Path) -> None:
        trainer.save_model(str(tmp_dir))
        tokenizer.save_pretrained(str(tmp_dir))

    atomic_replace_adapter_dir(out_dir, "sft", _save_adapter)

    telemetry: dict[str, Any] = {
        "wall_seconds": wall_secs,
        "global_step": train_output.global_step,
        "training_loss": round(float(train_output.training_loss), 4),
        "dropped_over_max_seq_len": dropped_over_max,
        "trained_tokens": trained_tokens,
        "tokens_per_sec": tokens_per_sec,
        "peak_vram_mib": round(torch.cuda.max_memory_allocated() / (1024 * 1024), 1)
        if torch.cuda.is_available()
        else 0.0,
        "gpu_name": torch.cuda.get_device_name(0) if torch.cuda.is_available() else backend,
        "accelerator_backend": backend,
        "packing": packing,
        "use_liger_kernel": use_liger_kernel,
        "metrics": train_output.metrics,
    }
    run_record["telemetry"] = telemetry
    write_json_atomic_fsync(out_dir / "run_config.json", run_record)
    return telemetry


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Bounded QLoRA fine-tuning from captured MoA JSONL"
    )
    parser.add_argument(
        "--model",
        default="Qwen/Qwen3-1.7B",
        help="HF base model ID (e.g. Qwen/Qwen3-1.7B or Qwen/Qwen3-4B)",
    )
    parser.add_argument(
        "--model-revision", default=None, help="Pinned HF commit SHA for reproducibility"
    )
    parser.add_argument("--preset", choices=sorted(PRESETS), default="orin-nano-8gb")
    parser.add_argument("--train-file", type=Path, required=True)
    parser.add_argument(
        "--eval-file",
        type=Path,
        default=None,
        help="Optional validation SFT file carved out of train (never held-out eval)",
    )
    parser.add_argument("--output-dir", type=Path, required=True)
    parser.add_argument("--seed", type=int, default=42)
    parser.add_argument("--epochs", type=int, default=None)
    parser.add_argument("--max-steps", type=int, default=None)
    parser.add_argument(
        "--lr",
        "--learning-rate",
        dest="lr",
        type=float,
        default=None,
        help="Override preset learning rate",
    )
    parser.add_argument(
        "--max-seq-len", type=int, default=None, help="Override preset max sequence length"
    )
    parser.add_argument("--lora-r", type=int, default=None, help="Override preset LoRA rank r")
    parser.add_argument("--lora-alpha", type=int, default=None, help="Override preset LoRA alpha")
    parser.add_argument(
        "--attn-implementation",
        default=None,
        help="Optional transformers attn_implementation override (e.g. eager or sdpa)",
    )
    parser.add_argument(
        "--save-steps",
        type=int,
        default=None,
        help="Optional optimizer-step checkpoint interval for mid-epoch preemption resume",
    )
    parser.add_argument(
        "--resume-from-checkpoint",
        default=None,
        help="Optional checkpoint-* directory to resume interrupted SFT training",
    )
    parser.add_argument(
        "--packing",
        action="store_true",
        help="Enable TRL sequence packing in SFTConfig for higher token throughput",
    )
    parser.add_argument(
        "--use-liger-kernel",
        action="store_true",
        help="Enable Liger fused Triton/CUDA kernels when liger-kernel is installed",
    )
    parser.add_argument(
        "--allow-cpu-fallback",
        action="store_true",
        help="Explicitly allow CPU-only LoRA training when no CUDA/ROCm/XPU GPU is available",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Validate dataset and print resolved training config without requiring torch/CUDA",
    )
    args = parser.parse_args(argv)

    row_count = _count_jsonl_rows(args.train_file)
    if row_count == 0:
        raise SystemExit(f"error: {args.train_file} contains 0 training examples")
    eval_count = _count_jsonl_rows(args.eval_file) if args.eval_file else 0

    config = build_run_config(
        model=args.model,
        model_revision=args.model_revision,
        preset_name=args.preset,
        train_file=args.train_file,
        eval_file=args.eval_file,
        output_dir=args.output_dir,
        seed=args.seed,
        epochs=args.epochs,
        max_steps=args.max_steps,
        learning_rate=args.lr,
        max_seq_len=args.max_seq_len,
        lora_r=args.lora_r,
        lora_alpha=args.lora_alpha,
        packing=args.packing,
        use_liger_kernel=args.use_liger_kernel,
        allow_cpu_fallback=args.allow_cpu_fallback,
    )
    config["attn_implementation"] = args.attn_implementation
    if args.save_steps is not None:
        if not is_positive_int(args.save_steps):
            raise SystemExit(
                f"error: --save-steps must be a positive integer, got {args.save_steps!r}"
            )
        config["save_steps"] = args.save_steps
    if args.resume_from_checkpoint:
        config["resume_from_checkpoint"] = args.resume_from_checkpoint
    config["train_examples"] = row_count
    config["eval_examples"] = eval_count

    if args.dry_run:
        print(json.dumps(config, indent=2))
        return 0

    telemetry = run_training(config)
    print(json.dumps(telemetry, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
