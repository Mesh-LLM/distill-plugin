# Architecture

High-level crate map, runtime boundaries, and navigation guide for `distill-plugin` (`mesh-distill`).

## System Overview

```mermaid
flowchart LR
  Clients["CLI Users / Mesh-LLM v3 Host"] --> Plugin["crates/distill-plugin (CLI + Mesh Adapter + TrainerSupervisor)"]
  WebUI["web-ui/ -> bundle/register-mesh-plugin-ui.js (Svelte 5 Console UI)"] --> Clients
  Plugin --> Core["crates/distill-core (Capture, Redact, JobStore, BundleManifest)"]
  Plugin --> Verify["crates/distill-verify (SQLite/jq/CLI Graders + Promotion Gate)"]
  Plugin --> Export["crates/distill-export (GGUF Plan, Atomic Promote, HF Staging)"]
  Plugin -->|"JSON job spec + process-group preemption (0 MB idle VRAM)"| CudaWorker["workers/cuda-qlora/worker.py (CUDA NF4 QLoRA + DPO)"]
  Plugin -->|"JSON job spec + process-group preemption"| MlxWorker["workers/mlx-lora/worker.py (Apple Silicon MLX LoRA)"]
  CudaWorker --> Trainers["benchmarks/gate0/src/mesh_moa_distill (train_lora, train_dpo, fuse_and_export)"]
```

## Workspace Crates & Workers

| Path | Role | Key Entry Points |
|---|---|---|
| `crates/distill-core/` | `#3298` `moa-turns.jsonl` ingestion, verified-draft recovery, DPO pair mining, zero-leak secret redaction, persistent hardware profiles (`profiles.json`), SHA-256 `bundle-manifest.json`, and atomic restart-safe `JobStore`. | `crates/distill-core/src/lib.rs`, `crates/distill-core/src/job/`, `crates/distill-core/src/profiles.rs`, `crates/distill-core/src/capture.rs`, `crates/distill-core/src/redact.rs`, `crates/distill-core/src/manifest.rs` |
| `crates/distill-verify/` | Deterministic execution graders (in-memory read-only SQLite via `rusqlite`, sandboxed `jq`, CLI regex rubric, read-only shell validator), open-traffic scoring, task-by-task diffs, and pre-registered `GO / NO-GO` promotion gate. | `crates/distill-verify/src/lib.rs`, `crates/distill-verify/src/exec.rs`, `crates/distill-verify/src/gate.rs`, `crates/distill-verify/src/gate_markdown.rs`, `crates/distill-verify/src/task_diff.rs`, `crates/distill-verify/src/rubric.rs`, `crates/distill-verify/src/shell_readonly.rs` |
| `crates/distill-export/` | `skippy-quantize` and `llama.cpp` GGUF conversion/quantization plans, atomic model promotion and rollback, SHA-256 bundle verification, and sanitized Hugging Face dataset/model staging. | `crates/distill-export/src/lib.rs`, `crates/distill-export/src/gguf.rs`, `crates/distill-export/src/slot.rs`, `crates/distill-export/src/bundle.rs`, `crates/distill-export/src/bundle_verify.rs`, `crates/distill-export/src/hf.rs` |
| `crates/distill-plugin/` | Dual-mode standalone `mesh-distill` CLI and native Mesh-LLM v3 plugin (`model-trainer.v1`), idle-GPU admission and preemption supervisor, post-train pipeline runner, hardware probe, and one-shot `distill` workflow. | `crates/distill-plugin/src/main.rs`, `crates/distill-plugin/src/cli.rs`, `crates/distill-plugin/src/mesh_adapter/`, `crates/distill-plugin/src/supervisor/`, `crates/distill-plugin/src/post_train.rs`, `crates/distill-plugin/src/distill_flow.rs` |
| `workers/cuda-qlora/` | Process-isolated PyTorch/TRL QLoRA SFT, DPO, reference-free ORPO, and SafeTensors fusion worker (CUDA, ROCm, Intel XPU, and opt-in CPU fallback; sequence packing, Liger kernels, and `metrics.jsonl`) invoked by `TrainerSupervisor` over JSON job envelopes. | `workers/cuda-qlora/worker.py` |
| `workers/mlx-lora/` | Process-isolated Apple Silicon unified-memory MLX LoRA SFT + Stage-2 Bradley-Terry DPO worker with memory-tier profiles and stage-stamp resume. | `workers/mlx-lora/worker.py` |
| `benchmarks/gate0/` | Gate 0 empirical task suites (`v1`–`v4.1`), deterministic suite builders, active PyTorch/TRL/PEFT trainer modules (`train_lora.py`, `train_dpo.py`, `train_orpo.py`, `fuse_and_export.py`), and Python unit tests. | `benchmarks/gate0/src/mesh_moa_distill/train_lora.py`, `benchmarks/gate0/src/mesh_moa_distill/train_dpo.py`, `benchmarks/gate0/src/mesh_moa_distill/train_orpo.py`, `benchmarks/gate0/src/mesh_moa_distill/fuse_and_export.py` |
| `web-ui/` | Svelte 5 Mesh-LLM Console dashboard (Jobs, Evaluate & Gate, Distill & Data, Model Slot, Settings Guardrails), Vitest suite, Rust-contract fixtures, and UI token audit compiled to `bundle/register-mesh-plugin-ui.js`. | `web-ui/src/DistillPage.svelte`, `web-ui/src/GuardrailsSection.svelte`, `web-ui/src/lib/api.ts`, `web-ui/scripts/check-ui-tokens.mjs` |
| `xtask/` | Zero-dependency Rust task runner for version sync, LoC bounds, formatting, `preflight`, and workspace test execution. | `xtask/src/main.rs` |

## Runtime Boundaries & Invariants

1. **Idle-GPU admission & process-group preemption (`0 MB` idle VRAM):** `TrainerSupervisor` in `crates/distill-plugin/src/supervisor/` listens to `local_inference_observation.v1` snapshots/batches from the Mesh-LLM host, admits GPU training only while inference is idle and thermal/disk/power guardrails pass, and preempts the worker's entire process group when foreground inference arrives.
2. **Atomic restart-safe `JobStore`:** Every job state transition in `crates/distill-core/src/job/` holds both an in-process mutex and a filesystem lock, enforces claim tokens (`transition_for_claim`, `commit_promotion_for_claim`), and writes records atomically via temp-file rename (`write_record_atomic`).
3. **Zero-leak redaction & bundle integrity:** `crates/distill-core/src/redact.rs` scrubs credentials before dataset/HF staging, and `crates/distill-export/src/bundle_verify.rs` verifies SHA-256 `bundle-manifest.json` digests end to end.
4. **Sandboxed deterministic verification:** `crates/distill-verify/src/exec.rs` grades SQL tasks in read-only in-memory SQLite and JSON tasks via bounded `jq` subprocesses; `crates/distill-verify/src/gate.rs` enforces pre-registered `GO / NO-GO` promotion thresholds.
5. **Workspace quality & supply-chain gates:** CI enforces `clippy::pedantic`, `missing_docs`, `unreachable_pub`, `unwrap_used`, `allow_attributes` with `-D warnings`, `RUSTDOCFLAGS="-D warnings"`, `cargo deny --locked check` (`deny.toml`), synced `Cargo.toml`/`plugin.toml`/`web-ui/package.json` versions (`cargo xtask check-versions`), a 2,000 LoC cap per source file across Rust, Python, and `web-ui/src/` (`cargo xtask check-loc`), Python `ruff` + `pyright` + `mypy` + `unittest`, and Web UI `npm audit --audit-level=high` + `svelte-check` + `check-ui-tokens.mjs` + Vitest + bundle parity.

## Where to Look

- **Mesh-LLM plugin manifest, MCP ops, AI workflow guide, or observation/Prometheus telemetry:** `crates/distill-plugin/src/mesh_adapter/` (`mod.rs`, `ai_guide.rs`, `args.rs`, `manifest.rs`, `telemetry.rs` — unified `DistillTelemetrySnapshot` for `plugin_status.v1`, `--metrics-textfile`, and `--metrics-addr`, `ops_jobs.rs`, `ops_pipeline.rs`)
- **Evaluation report ranking, live endpoint probing, or Hugging Face Hub search:** `crates/distill-plugin/src/reports.rs`, `crates/distill-plugin/src/eval_client.rs`, and `crates/distill-plugin/src/hf_search.rs`
- **Worker admission, preemption, auto-resume, recovery, or cancel/shutdown:** `crates/distill-plugin/src/supervisor/` (`mod.rs`, `types.rs`, `settings.rs`, `launch.rs`, `auto_resume.rs`, `lifecycle.rs`, `recovery.rs`, `telemetry.rs`)
- **Job schema, claim tokens, or atomic persistence:** `crates/distill-core/src/job/` (`mod.rs`, `types.rs`, `spec.rs`, `store.rs`, `transitions.rs`)
- **One-shot `distill` orchestration or post-train export/promote pipeline:** `crates/distill-plugin/src/distill_flow.rs` and `crates/distill-plugin/src/post_train.rs`
- **Deterministic SQLite/`jq`/rubric grading or `GO/NO-GO` gate:** `crates/distill-verify/src/exec.rs`, `crates/distill-verify/src/rubric.rs`, and `crates/distill-verify/src/gate.rs`
- **GGUF conversion plans, atomic promotion slot, bundle verification, or HF staging:** `crates/distill-export/src/gguf.rs`, `crates/distill-export/src/slot.rs`, `crates/distill-export/src/bundle_verify.rs`, and `crates/distill-export/src/hf.rs`
- **CUDA QLoRA / MLX worker training scripts:** `workers/cuda-qlora/worker.py`, `workers/mlx-lora/worker.py`, and `benchmarks/gate0/src/mesh_moa_distill/`
- **Console Web UI components, API client, and Rust-contract fixtures:** `web-ui/src/`, `web-ui/tests/fixtures/rust-contracts.json`, and `crates/distill-plugin/src/mesh_adapter/contract_fixtures_test.rs`
