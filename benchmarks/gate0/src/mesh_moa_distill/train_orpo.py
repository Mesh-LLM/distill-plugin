"""Single-stage reference-free ORPO (Odds Ratio Preference Optimization) LoRA trainer.

Trains SFT + preference alignment in a single stage directly on `#3298` preference pairs
(`train_dpo.jsonl`) without loading a separate reference model or reference adapter in VRAM,
reducing peak memory overhead on 8 GB edge GPUs such as Jetson Orin Nano.
"""

from __future__ import annotations

import argparse
import inspect
import json
import math
import time
from pathlib import Path
from typing import Any

from .train_dpo import _prepare_dpo_dataset, _resolve_dpo_final_epoch
from .train_lora import (
    TARGET_MODULES,
    _optional_trl_config_kwargs,
    _pretrained_dtype_kwarg,
    _read_resume_checkpoint_progress,
    compute_tokens_per_sec,
    resolve_torch_accelerator,
)
from .worker_common import (
    atomic_replace_adapter_dir,
    build_hf_progress_callback,
    is_positive_int,
    sha256_file,
    write_json_atomic_fsync,
)


def _import_orpo_classes() -> tuple[Any, Any]:
    """Import `(ORPOConfig, ORPOTrainer)` across TRL <0.26 (`trl`) and >=0.26 (`trl.experimental.orpo`)."""
    try:
        from trl import ORPOConfig, ORPOTrainer  # pyright: ignore[reportMissingImports]

        return ORPOConfig, ORPOTrainer
    except ImportError:
        from trl.experimental.orpo import (  # pyright: ignore[reportMissingImports]
            ORPOConfig,
            ORPOTrainer,
        )

        return ORPOConfig, ORPOTrainer


def count_orpo_epoch_tokens(tokenizer: Any, rows: Any, max_seq_len: int) -> int:
    """Count total chosen + rejected tokens per ORPO epoch without double-counting prompt tokens.

    `ORPOTrainer` pre-tokenizes `chosen_input_ids` and `rejected_input_ids` as full
    prompt+completion sequences (unlike DPO's completion-only `chosen_input_ids`).
    """
    eos_id = getattr(tokenizer, "eos_token_id", None)
    total = 0
    for row in rows:
        if "chosen_input_ids" in row and "rejected_input_ids" in row:
            total += min(len(row["chosen_input_ids"]), max_seq_len) + min(
                len(row["rejected_input_ids"]), max_seq_len
            )
            continue
        p_ids = tokenizer.encode(row["prompt"], add_special_tokens=False)
        c_ids = tokenizer.encode(row["chosen"], add_special_tokens=False)
        r_ids = tokenizer.encode(row["rejected"], add_special_tokens=False)
        c_eos = 1 if (eos_id is not None and (not c_ids or c_ids[-1] != eos_id)) else 0
        r_eos = 1 if (eos_id is not None and (not r_ids or r_ids[-1] != eos_id)) else 0
        total += min(len(p_ids) + len(c_ids) + c_eos, max_seq_len) + min(
            len(p_ids) + len(r_ids) + r_eos, max_seq_len
        )
    return total


def _orpo_prompt_kwargs(orpo_config_cls: Any, max_seq_len: int) -> dict[str, Any]:
    """Configure optional `max_prompt_length` / `max_completion_length` accepted by installed TRL."""
    try:
        params = inspect.signature(orpo_config_cls.__init__).parameters
    except (TypeError, ValueError):
        return {}
    kwargs: dict[str, Any] = {}
    if "max_prompt_length" in params:
        kwargs["max_prompt_length"] = max(128, max_seq_len // 2)
    return kwargs


def _load_orpo_model_and_tokenizer(
    *,
    base_model: str,
    model_revision: str | None,
    torch_mod: Any,
    allow_cpu_fallback: bool = False,
) -> tuple[Any, Any, Any, str, bool]:
    from transformers import (  # pyright: ignore[reportMissingImports]
        AutoModelForCausalLM,
        AutoTokenizer,
        BitsAndBytesConfig,
    )

    backend, compute_dtype, effective_4bit, device_map = resolve_torch_accelerator(
        torch_mod, want_4bit=True, allow_cpu_fallback=allow_cpu_fallback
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
    tokenizer = AutoTokenizer.from_pretrained(base_model, revision=model_revision, use_fast=True)
    if tokenizer.pad_token is None:
        tokenizer.pad_token = tokenizer.eos_token

    model_kwargs: dict[str, Any] = {
        "revision": model_revision,
        "quantization_config": quant_config,
        **_pretrained_dtype_kwarg(AutoModelForCausalLM, compute_dtype),
        "use_safetensors": True,
    }
    if device_map is not None:
        model_kwargs["device_map"] = device_map
    model = AutoModelForCausalLM.from_pretrained(base_model, **model_kwargs)
    model.config.use_cache = False
    return model, tokenizer, compute_dtype, backend, effective_4bit


def run_orpo_training(
    *,
    base_model: str,
    model_revision: str | None = None,
    dpo_file: Path,
    output_dir: Path,
    beta: float = 0.1,
    learning_rate: float = 5e-5,
    epochs: int = 2,
    lora_r: int = 16,
    lora_alpha: int = 32,
    batch_size: int = 1,
    grad_accum: int = 8,
    max_seq_len: int = 1024,
    save_steps: int | None = None,
    resume_from_checkpoint: str | None = None,
    seed: int = 42,
    use_liger_kernel: bool = False,
    allow_cpu_fallback: bool = False,
) -> dict[str, Any]:
    import torch  # pyright: ignore[reportMissingImports]
    from peft import LoraConfig  # pyright: ignore[reportMissingImports]

    orpo_config_cls, orpo_trainer_cls = _import_orpo_classes()

    output_dir.mkdir(parents=True, exist_ok=True)
    model, tokenizer, compute_dtype, backend, effective_4bit = _load_orpo_model_and_tokenizer(
        base_model=base_model,
        model_revision=model_revision,
        allow_cpu_fallback=allow_cpu_fallback,
        torch_mod=torch,
    )
    train_ds, dropped = _prepare_dpo_dataset(tokenizer, dpo_file, max_seq_len)

    eff_batch = max(1, batch_size * grad_accum)
    total_steps = max(1, math.ceil(len(train_ds) / eff_batch) * epochs)
    warmup_steps = max(1, round(total_steps * 0.1))

    peft_config = LoraConfig(
        r=lora_r,
        lora_alpha=lora_alpha,
        lora_dropout=0.05,
        bias="none",
        task_type="CAUSAL_LM",
        target_modules=list(TARGET_MODULES),
    )
    extra_orpo_kwargs = _optional_trl_config_kwargs(
        orpo_config_cls, use_liger_kernel=use_liger_kernel
    )
    orpo_args = orpo_config_cls(
        output_dir=str(output_dir),
        beta=beta,
        learning_rate=learning_rate,
        weight_decay=0.01,
        max_grad_norm=1.0,
        num_train_epochs=epochs,
        per_device_train_batch_size=batch_size,
        gradient_accumulation_steps=grad_accum,
        max_length=max_seq_len,
        **_orpo_prompt_kwargs(orpo_config_cls, max_seq_len),
        gradient_checkpointing=backend != "cpu",
        optim="paged_adamw_8bit" if effective_4bit else "adamw_torch",
        lr_scheduler_type="cosine",
        warmup_steps=warmup_steps,
        logging_steps=5,
        save_strategy="steps" if save_steps is not None else "epoch",
        save_steps=save_steps if save_steps is not None else 500,
        save_total_limit=2,
        seed=seed,
        bf16=compute_dtype == torch.bfloat16,
        fp16=(compute_dtype == torch.float16) and not effective_4bit,
        use_cpu=backend == "cpu",
        report_to=[],
        **extra_orpo_kwargs,
    )

    if torch.cuda.is_available():
        torch.cuda.reset_peak_memory_stats()

    progress_cb = build_hf_progress_callback("orpo", metrics_path=output_dir / "metrics.jsonl")
    callbacks: list[Any] = [progress_cb] if progress_cb is not None else []
    trainer = orpo_trainer_cls(
        model=model,
        args=orpo_args,
        train_dataset=train_ds,
        processing_class=tokenizer,
        peft_config=peft_config,
        callbacks=callbacks,
    )
    _start_tokens, start_epoch = _read_resume_checkpoint_progress(resume_from_checkpoint)
    t0 = time.monotonic()
    train_out = trainer.train(resume_from_checkpoint=resume_from_checkpoint)
    elapsed = time.monotonic() - t0
    wall_s = round(elapsed, 2)

    final_epoch = _resolve_dpo_final_epoch(trainer, train_out, epochs)
    tokenized_rows = getattr(trainer, "train_dataset", None)
    epoch_tokens = count_orpo_epoch_tokens(
        tokenizer, tokenized_rows if tokenized_rows is not None else train_ds, max_seq_len
    )
    trained_tokens = round(epoch_tokens * max(0.0, final_epoch - start_epoch))
    tokens_per_sec = compute_tokens_per_sec(trained_tokens, elapsed)

    def _save_adapter(tmp_dir: Path) -> None:
        trainer.save_model(str(tmp_dir))
        tokenizer.save_pretrained(str(tmp_dir))

    atomic_replace_adapter_dir(output_dir, "orpo", _save_adapter)

    telemetry: dict[str, Any] = {
        "base_model": base_model,
        "model_revision": model_revision,
        "dpo_file": str(dpo_file),
        "dpo_file_sha256": sha256_file(dpo_file),
        "pairs_used": len(train_ds),
        "dropped_over_max_seq_len": dropped,
        "beta": beta,
        "learning_rate": learning_rate,
        "epochs": epochs,
        "lora_r": lora_r,
        "lora_alpha": lora_alpha,
        "wall_seconds": wall_s,
        "trained_tokens": trained_tokens,
        "global_step": train_out.global_step,
        "training_loss": round(float(train_out.training_loss), 4),
        "peak_vram_mib": round(torch.cuda.max_memory_allocated() / (1024 * 1024), 1)
        if torch.cuda.is_available()
        else 0.0,
        "gpu_name": torch.cuda.get_device_name(0) if torch.cuda.is_available() else backend,
        "accelerator_backend": backend,
        "use_liger_kernel": use_liger_kernel,
    }
    if tokens_per_sec is not None:
        telemetry["tokens_per_sec"] = tokens_per_sec
    write_json_atomic_fsync(output_dir / "orpo_config.json", telemetry)
    return telemetry


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Reference-free ORPO LoRA preference tuning from #3298 MoA pairs"
    )
    parser.add_argument("--base-model", required=True)
    parser.add_argument("--model-revision", default=None)
    parser.add_argument("--dpo-file", type=Path, required=True)
    parser.add_argument("--output-dir", type=Path, required=True)
    parser.add_argument("--beta", type=float, default=0.1)
    parser.add_argument("--lr", "--learning-rate", dest="lr", type=float, default=5e-5)
    parser.add_argument("--epochs", type=int, default=2)
    parser.add_argument("--lora-r", type=int, default=16)
    parser.add_argument("--lora-alpha", type=int, default=32)
    parser.add_argument("--batch-size", type=int, default=1)
    parser.add_argument("--grad-accum", type=int, default=8)
    parser.add_argument("--max-seq-len", type=int, default=1024)
    parser.add_argument("--save-steps", type=int, default=None)
    parser.add_argument("--resume-from-checkpoint", default=None)
    parser.add_argument("--seed", type=int, default=42)
    parser.add_argument("--use-liger-kernel", action="store_true")
    parser.add_argument("--allow-cpu-fallback", action="store_true")
    args = parser.parse_args(argv)

    save_steps = args.save_steps
    if save_steps is not None and not is_positive_int(save_steps):
        raise SystemExit(f"error: --save-steps must be a positive integer, got {save_steps!r}")

    telemetry = run_orpo_training(
        base_model=args.base_model,
        model_revision=args.model_revision,
        dpo_file=args.dpo_file,
        output_dir=args.output_dir,
        beta=args.beta,
        learning_rate=args.lr,
        epochs=args.epochs,
        lora_r=args.lora_r,
        lora_alpha=args.lora_alpha,
        batch_size=args.batch_size,
        grad_accum=args.grad_accum,
        max_seq_len=args.max_seq_len,
        save_steps=save_steps,
        resume_from_checkpoint=args.resume_from_checkpoint,
        seed=args.seed,
        use_liger_kernel=args.use_liger_kernel,
        allow_cpu_fallback=args.allow_cpu_fallback,
    )
    print(json.dumps(telemetry, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
