# Comparison: `mesh-distill` vs. Other Fine-Tuning & Distillation Tools

`Mesh-LLM/distill-plugin` (`mesh-distill`) is designed for **idle-GPU Mixture-of-Agents (MoA) distillation, deterministic execution verification, and gated local model promotion** on nodes running [Mesh-LLM](https://github.com/Mesh-LLM/mesh-llm).

Rather than replacing general-purpose fine-tuning frameworks, it wraps isolated training workers (`CUDA QLoRA` via `peft`/`trl`/`bitsandbytes`, `Apple Silicon MLX` via `mlx-lm`) inside a Rust supervisor, deterministic verifier, and Go/No-Go promotion gate.

## Feature Comparison

| Capability | `mesh-distill` | Unsloth | Axolotl | LLaMA-Factory | `mlx-lm` | OpenAI Fine-Tuning API |
|---|---|---|---|---|---|---|
| **Primary role** | End-to-end MoA capture → verify → idle-GPU train → GGUF export → Go/No-Go promote | High-speed QLoRA kernel & training library | YAML-driven multi-GPU training harness | Web UI + CLI fine-tuning suite | Native Apple Silicon LoRA/QLoRA CLI & library | Hosted cloud fine-tuning service |
| **Idle GPU VRAM** | **0 MB** (isolated subprocess worker) | Holds GPU during process | Holds GPU during process | Holds GPU during process | Holds Unified Mem during process | Cloud-hosted (N/A) |
| **Auto-yield to live inference** | **Yes** (`local_inference_observation.v1` instant process-group preemption + checkpoint resume) | No | No | No | No | N/A |
| **Hardware guardrails** | Built-in thermal (°C), free disk (GiB), Jetson INA3221 / `nvidia-smi` power (mW), wall-time ceiling | Manual | Manual | Manual | Manual | Managed by provider |
| **MoA capture ingestion & DPO mining** | Native `#3298` `moa-turns.jsonl` ingestion, secret scrubbing (`redact`/`drop`), holdout leak guard, worker-draft DPO mining | Bring your own dataset | Bring your own dataset | Bring your own dataset | Bring your own dataset | Bring your own JSONL |
| **Deterministic execution verification** | Built-in read-only SQLite (`rusqlite`), sandboxed `jq`, CLI rubrics, JSON-Schema / tool-call checks | External | External | External | External | Basic token/eval graders |
| **Mandatory Go/No-Go promotion gate** | Built-in paired Base vs. Tuned gate (reasoning, strict-pass, control non-regression, grounding, per-slice) + atomic SHA-256 slot + 1-click rollback | No | No | No | No | Manual model switch |
| **Supported platforms** | Linux x86_64/arm64 (NVIDIA CUDA, Jetson Orin, AMD ROCm, Intel XPU, opt-in CPU fallback), macOS Apple Silicon (MLX), Windows x86_64/arm64 | Linux/Windows NVIDIA/AMD/Intel | Linux NVIDIA/AMD | Linux/macOS/Windows | macOS Apple Silicon | Cloud API |
| **Recipes & throughput kernels** | `sft-lora`, `sft-dpo-lora`, single-stage reference-free `orpo-lora`, TRL sequence `packing`, optional `liger-kernel` fused kernels | Custom Triton/CUDA kernels + packing | SFT/DPO/ORPO/GRPO + packing + Liger | SFT/DPO/ORPO/KTO/PPO + packing | LoRA/QLoRA + DPO | SFT + DPO + RFT |
| **Experiment & metrics tracking** | Structured per-step `metrics.jsonl`, multi-run Web UI loss overlay comparison, eval leaderboard (`list_reports`), unified `plugin_status.v1` + Prometheus `/metrics` & `--metrics-textfile` | W&B / TensorBoard | W&B / MLflow / TensorBoard | TensorBoard / W&B / Gradio | Console logs | OpenAI Dashboard |
| **GGUF export + cryptographic manifest** | Built-in SafeTensors → BF16 → quantized GGUF plan + SHA-256 `bundle-manifest.json` | Built-in GGUF export | Manual / separate step | Export supported | MLX weights (separate GGUF convert) | Hosted weights only (no download) |
| **Interfaces** | Standalone CLI, Mesh-LLM Console Web UI (Simple & Advanced), 33 typed MCP / plugin tools | Python notebooks / scripts | CLI + YAML | Gradio Web UI + CLI | CLI + Python | Web dashboard + REST API |
| **Sanitized HF Hub staging** | Built-in offline Model & Dataset Card staging (strips host paths, blocks pickle files, never sends tokens) | `push_to_hub` | `hub_model_id` | Export to Hub | `--upload-repo` | No |
| **Autonomous idle-GPU loop** | Opt-in Auto-Distill watchdog (watches captures, enforces yield gate + cooldown) | No | No | No | No | No |

## When to Choose `mesh-distill`

- You run **Mesh-LLM** on shared or edge hardware (Jetson Orin, workstation GPU, Mac Studio/MacBook) and need training to **yield immediately** whenever foreground chat/inference arrives.
- You want to turn real **MoA committee traffic** (`MESH_MOA_CAPTURE_PATH`) into verified, secret-scrubbed SFT + DPO datasets without leaking held-out eval prompts.
- You require **proof before deployment**: every candidate GGUF must pass deterministic execution benchmarks and a Base vs. Tuned Go/No-Go gate (no control regression, no grounding regression, no masked per-slice regression) before entering the active model slot.
- You want **AI agents** (via MCP) or operators (via the Mesh-LLM Web Console or CLI) to run the entire lifecycle safely with `dry_run` previews, hardware profiles, and atomic rollback.

## When to Choose Something Else

- **Custom kernel throughput / cutting-edge model architectures:** Use **Unsloth** or **Axolotl** directly on a dedicated multi-GPU training cluster (you can still grade, gate, and promote the resulting GGUF with `mesh-distill grade`, `compare`, and `promote`).
- **Large-scale multi-node pretraining / FSDP / DeepSpeed:** Use **Axolotl** or **LLaMA-Factory**; `mesh-distill` intentionally targets single-node bounded LoRA/QLoRA/DPO distillation for small local student models (`1.5B–8B`).
- **Zero local GPU hardware and cloud data residency is acceptable:** Use a hosted fine-tuning API.

## Using Them Together

`mesh-distill` is intentionally modular:
1. You can train an adapter or GGUF anywhere (Unsloth, Axolotl, LLaMA-Factory, `mlx-lm`) and still use `mesh-distill grade`, `mesh-distill compare`, and `mesh-distill promote` (or the **Evaluate & Gate** and **Promote Standalone GGUF** panels in the Web UI) to enforce deterministic Go/No-Go verification and atomic SHA-256 slot management.
2. You can use `mesh-distill prepare` / `ingest` to produce secret-scrubbed, holdout-checked `train_sft.jsonl` and `train_dpo.jsonl` datasets and feed them into any external trainer.
