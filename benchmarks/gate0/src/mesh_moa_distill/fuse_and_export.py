"""Fuse a trained PEFT LoRA into SafeTensors and convert/quantize to GGUF via skippy-quantize.

Directly implements the serving artifact path required by Mesh-LLM/mesh-llm#2575 and
#1923 (Gate 0B): mesh-llm does not currently expose a native --lora load path, so a
tuned adapter is fused back into HF SafeTensors, converted to BF16 GGUF via
skippy-quantize, quantized to Q4_K_M, hashed, and served through real `mesh-llm serve`.
"""

from __future__ import annotations

import argparse
import json
import shutil
import subprocess
from pathlib import Path
from typing import Any

from .train_lora import _pretrained_dtype_kwarg
from .worker_common import sha256_file, write_json_atomic_fsync


def hash_directory(root: Path) -> dict[str, str]:
    if not root.exists():
        return {}
    digests: dict[str, str] = {}
    for item in sorted(root.rglob("*")):
        if not item.is_symlink() and item.is_file():
            digests[str(item.relative_to(root))] = sha256_file(item)
    return digests


def _validate_disjoint_dirs(adapter_dir: Path, work_dir: Path) -> None:
    resolved_adapter = adapter_dir.resolve()
    resolved_work = work_dir.resolve()
    if (
        resolved_work == resolved_adapter
        or resolved_adapter in resolved_work.parents
        or resolved_work in resolved_adapter.parents
    ):
        raise ValueError(f"work_dir ({work_dir}) and adapter_dir ({adapter_dir}) must not overlap")


def build_export_plan(
    *,
    base_model: str,
    model_revision: str | None,
    adapter_dir: Path,
    work_dir: Path,
    quant_type: str = "Q4_K_M",
    skippy_quantize_bin: str = "skippy-quantize",
    model_slug: str | None = None,
) -> dict[str, Any]:
    _validate_disjoint_dirs(adapter_dir, work_dir)
    slug = model_slug or base_model.split("/")[-1]
    fused_dir = work_dir / "fused-safetensors"
    bf16_gguf = work_dir / "gguf" / f"{slug}-MoA-Distill-BF16.gguf"
    quant_gguf = work_dir / "gguf" / f"{slug}-MoA-Distill-{quant_type}.gguf"

    convert_cmd = [
        skippy_quantize_bin,
        "convert",
        "--output-type",
        "bf16",
        str(fused_dir),
        str(bf16_gguf),
    ]
    quantize_cmd = [
        skippy_quantize_bin,
        "quantize",
        "--backend",
        "skippy-abi",
        str(bf16_gguf),
        str(quant_gguf),
        quant_type,
    ]
    serve_cmd = [
        "mesh-llm",
        "serve",
        "--headless",
        "--model",
        str(quant_gguf),
        "--port",
        "9338",
    ]
    return {
        "base_model": base_model,
        "model_revision": model_revision,
        "adapter_dir": str(adapter_dir),
        "fused_safetensors_dir": str(fused_dir),
        "bf16_gguf": str(bf16_gguf),
        "quant_gguf": str(quant_gguf),
        "quant_type": quant_type,
        "commands": {
            "convert": convert_cmd,
            "quantize": quantize_cmd,
            "serve_verify": serve_cmd,
        },
    }


def _reject_symlinked_inputs(root: Path) -> None:
    if not root.exists():
        return
    if root.is_symlink():
        raise ValueError(f"refusing symlinked checkpoint directory: {root}")
    for item in root.rglob("*"):
        if item.is_symlink():
            raise ValueError(f"refusing symlinked checkpoint input: {item}")


def _materialize_tied_lm_head(fused_dir: Path, *, tie_word_embeddings: bool) -> None:
    # no-link: permanent compatibility behaviour — transformers intentionally omits tied
    # lm_head.weight from safetensors, which makes llama-quantize quantize the shared embedding to
    # Q4_K instead of Q6_K for output.weight; materialize it to preserve exact tensor parity with
    # base Qwen3 checkpoints.
    single_shard = fused_dir / "model.safetensors"
    index_path = fused_dir / "model.safetensors.index.json"
    if single_shard.is_file():
        index_path.unlink(missing_ok=True)
    if not tie_word_embeddings:
        return

    from safetensors import safe_open  # pyright: ignore[reportMissingImports]
    from safetensors.torch import (  # pyright: ignore[reportMissingImports]
        load_file,
        save_file,
    )

    if single_shard.is_file():
        with safe_open(str(single_shard), framework="pt", device="cpu") as sf:
            existing_keys = set(sf.keys())
        if "model.embed_tokens.weight" in existing_keys and "lm_head.weight" not in existing_keys:
            tensors = load_file(str(single_shard))
            tensors["lm_head.weight"] = tensors["model.embed_tokens.weight"].clone()
            tmp_shard = fused_dir / ".model.safetensors.tmp"
            save_file(tensors, str(tmp_shard), metadata={"format": "pt"})
            tmp_shard.replace(single_shard)
        return

    if not index_path.is_file() or index_path.is_symlink():
        return
    index_data = json.loads(index_path.read_text(encoding="utf-8"))
    weight_map = index_data.get("weight_map")
    if not isinstance(weight_map, dict):
        return
    if "lm_head.weight" in weight_map or "model.embed_tokens.weight" not in weight_map:
        return
    embed_shard_name = weight_map["model.embed_tokens.weight"]
    if not isinstance(embed_shard_name, str) or Path(embed_shard_name).name != embed_shard_name:
        raise ValueError(f"invalid safetensors shard name in index: {embed_shard_name!r}")
    embed_shard = fused_dir / embed_shard_name
    if embed_shard.is_symlink() or not embed_shard.is_file():
        raise FileNotFoundError(f"missing embedding shard referenced by index: {embed_shard}")

    tensors = load_file(str(embed_shard))
    if "model.embed_tokens.weight" not in tensors or "lm_head.weight" in tensors:
        return
    lm_head = tensors["model.embed_tokens.weight"].clone()
    tensors["lm_head.weight"] = lm_head
    tmp_shard = fused_dir / f".{embed_shard_name}.tmp"
    save_file(tensors, str(tmp_shard), metadata={"format": "pt"})
    tmp_shard.replace(embed_shard)

    weight_map["lm_head.weight"] = embed_shard_name
    metadata = index_data.get("metadata")
    if isinstance(metadata, dict) and isinstance(metadata.get("total_size"), int):
        metadata["total_size"] += int(lm_head.numel()) * int(lm_head.element_size())
    write_json_atomic_fsync(index_path, index_data)


def fuse_lora_to_safetensors(
    *,
    base_model: str,
    model_revision: str | None,
    adapter_dir: Path,
    fused_dir: Path,
) -> None:
    import torch  # pyright: ignore[reportMissingImports]
    from peft import PeftModel  # pyright: ignore[reportMissingImports]
    from transformers import AutoModelForCausalLM, AutoTokenizer  # pyright: ignore[reportMissingImports]

    _reject_symlinked_inputs(adapter_dir)
    dtype = (
        torch.bfloat16
        if torch.cuda.is_available() and torch.cuda.is_bf16_supported()
        else torch.float16
    )
    tokenizer = AutoTokenizer.from_pretrained(str(adapter_dir), use_fast=True)
    base = AutoModelForCausalLM.from_pretrained(
        base_model,
        revision=model_revision,
        device_map="cpu",
        use_safetensors=True,
        **_pretrained_dtype_kwarg(AutoModelForCausalLM, dtype),
    )
    peft_model = PeftModel.from_pretrained(base, str(adapter_dir))
    merged = peft_model.merge_and_unload()

    if fused_dir.exists() or fused_dir.is_symlink():
        if fused_dir.is_dir() and not fused_dir.is_symlink():
            shutil.rmtree(fused_dir)
        else:
            fused_dir.unlink()
    fused_dir.mkdir(parents=True, exist_ok=True)
    merged.save_pretrained(str(fused_dir), safe_serialization=True, max_shard_size="16GB")
    tokenizer.save_pretrained(str(fused_dir))

    _materialize_tied_lm_head(
        fused_dir,
        tie_word_embeddings=bool(getattr(merged.config, "tie_word_embeddings", False)),
    )


def run_export(plan: dict[str, Any], *, run_quantize: bool = True) -> dict[str, Any]:
    fused_dir = Path(plan["fused_safetensors_dir"])
    bf16_gguf = Path(plan["bf16_gguf"])
    quant_gguf = Path(plan["quant_gguf"])
    adapter_dir = Path(plan["adapter_dir"])
    manifest_dir = fused_dir.parent
    _validate_disjoint_dirs(adapter_dir, manifest_dir)

    fuse_lora_to_safetensors(
        base_model=plan["base_model"],
        model_revision=plan.get("model_revision"),
        adapter_dir=adapter_dir,
        fused_dir=fused_dir,
    )

    if run_quantize:
        sq_bin = plan["commands"]["convert"][0]
        if shutil.which(sq_bin) is None and not Path(sq_bin).is_file():
            raise FileNotFoundError(
                f"{sq_bin!r} not found on PATH; build it in Mesh-LLM/skippy via `just skippy-quantize-release-build`"
            )
        bf16_gguf.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(plan["commands"]["convert"], check=True)  # noqa: S603 - explicit argv list
        subprocess.run(plan["commands"]["quantize"], check=True)  # noqa: S603 - explicit argv list

    manifest = {
        **plan,
        "hashes": {
            "adapter": hash_directory(adapter_dir),
            "fused_safetensors": hash_directory(fused_dir),
            "bf16_gguf": sha256_file(bf16_gguf) if (run_quantize and bf16_gguf.is_file()) else None,
            "quant_gguf": sha256_file(quant_gguf)
            if (run_quantize and quant_gguf.is_file())
            else None,
        },
    }
    manifest_dir = Path(plan["fused_safetensors_dir"]).parent
    write_json_atomic_fsync(manifest_dir / "artifact-manifest.json", manifest)
    return manifest


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Fuse PEFT LoRA to SafeTensors and convert/quantize to GGUF via skippy-quantize"
    )
    parser.add_argument("--base-model", required=True, help="Base HF model ID (e.g. Qwen/Qwen3-4B)")
    parser.add_argument("--model-revision", default=None)
    parser.add_argument("--adapter-dir", type=Path, required=True)
    parser.add_argument("--work-dir", type=Path, required=True)
    parser.add_argument("--quant-type", default="Q4_K_M")
    parser.add_argument("--skippy-quantize", default="skippy-quantize")
    parser.add_argument("--model-slug", default=None)
    parser.add_argument(
        "--skip-quantize",
        action="store_true",
        help="Only fuse to SafeTensors; skip running skippy-quantize",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Print the exact fuse/convert/quantize/serve plan without running",
    )
    args = parser.parse_args(argv)

    plan = build_export_plan(
        base_model=args.base_model,
        model_revision=args.model_revision,
        adapter_dir=args.adapter_dir,
        work_dir=args.work_dir,
        quant_type=args.quant_type,
        skippy_quantize_bin=args.skippy_quantize,
        model_slug=args.model_slug,
    )
    if args.dry_run:
        print(json.dumps(plan, indent=2))
        return 0

    manifest = run_export(plan, run_quantize=not args.skip_quantize)
    print(json.dumps(manifest["hashes"], indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
