# Changelog

All notable changes to `Mesh-LLM/distill-plugin` (`mesh-distill`) are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Expanded built-in hardware profiles to **7 factory presets** (`edge`, `apu-rocm`, `workstation`, `datacenter`, `apple-silicon`, `apple-silicon-pro`, `cpu-smoke`) carrying `packing`, `use_liger_kernel`, and `allow_cpu_fallback` flags, plus automatic hardware profile selection (`--profile auto` / `profile recommend` / `auto_distill_profile = "auto"`) and a scalable, searchable, filterable Web UI **ProfilePicker** with pinned **Auto (Hardware-Detected)** mode for 10+ profiles.
- Single-stage reference-free **ORPO** recipe (`orpo-lora` / `TrainRecipe::OrpoLora` + `benchmarks/gate0/src/mesh_moa_distill/train_orpo.py`) training SFT + preference alignment directly on `#3298` preference pairs without a reference model in VRAM.
- Optional TRL sequence packing (`--packing` / `JobSpec.packing`) and Liger fused kernel acceleration (`--use-liger-kernel` / `JobSpec.use_liger_kernel`), plus `liger_kernel_found` detection in `hw_probe`.
- Multi-accelerator PyTorch support across NVIDIA CUDA, AMD ROCm (`rocm-smi` GPU detection + `torch.version.hip`), Intel XPU (`torch.xpu`), and explicit opt-in CPU-only LoRA fallback (`--allow-cpu-fallback` / `JobSpec.allow_cpu_fallback`).
- Per-step structured `<output_dir>/metrics.jsonl` emission from workers and a **Multi-Run Loss Overlay** comparison chart (`LossCompareChart.svelte`) in the **Jobs** Web UI tab.
- Unified `DistillTelemetrySnapshot` in `crates/distill-plugin/src/mesh_adapter/telemetry.rs` feeding both `plugin_status.v1` and Prometheus exposition via `--metrics-textfile` (`MESH_DISTILL_METRICS_TEXTFILE`, atomic `node_exporter` textfile writes) and `--metrics-addr` (`MESH_DISTILL_METRICS_ADDR`, HTTP `/metrics` + `/health`).
- Mutation-killing unit tests for `distill-core::job::transitions`, `distill-verify::gate`, and `distill-verify::shell_readonly`, plus `WorkflowGuideBanner` / `DistillPage` UI tests.

### Changed
- Deduplicated `setup_worker` dispatch in `WorkflowGuideBanner.svelte` and refreshed `docs/web-ui-preview.png` from live `v0.11.0` Jetson Orin Nano GPU UI.

## [0.11.0] - 2027-01-01

### Added
- Standalone CLI parity subcommands: `mesh-distill guide`, `mesh-distill reports`, `mesh-distill test-endpoint`, and `mesh-distill search-hf`.
- `stage_hf_model` and `stage_hf_dataset` plugin/MCP operations (33 operations total) plus a collapsible **Stage for Hugging Face Hub** card (Model & Dataset modes + Copy Command) in the **Model Slot** Web UI tab for generating sanitized, host-path-free model and dataset repositories locally without sending credentials.
- **Recommended Next Step** banner (`workflow_guide`), **System Diagnostics & Active Guardrails** header drawer, **Promote Standalone GGUF** (`promote`) card in **Model Slot**, inline **Test Model** toggle in Simple mode, and **Job Configuration**, **Copy Logs**, and **Live Tail** (`Live Tail: On/Paused` 1.5s fast-refresh + `Follow Bottom` auto-scroll) in `JobInspector`.
- Automated CSS theme-token existence check in `web-ui/scripts/check-ui-tokens.mjs`.
- Side-by-side tool comparison guide ([docs/COMPARISON.md](docs/COMPARISON.md)), refreshed live NVIDIA Jetson Orin Nano GPU screenshot ([docs/web-ui-preview.png](docs/web-ui-preview.png)), and targeted mutation-killing unit tests for `distill-verify::task_diff`, `distill-core::redact`, and `distill-export::slot`.

### Fixed
- Lightweight `importlib.util.find_spec` ML dependency probe with 20s timeout and coalesced 20s in-process cache in `hw_probe` so 8 GB edge nodes (such as Jetson Orin Nano) no longer time out or spawn duplicate `import torch` processes during Web UI `check` + `workflow_guide` refreshes.
- Raised Windows MSVC main-thread stack size to 8 MiB in `crates/distill-plugin/build.rs` (matching Linux/macOS) to eliminate stack overflows in debug CLI builds.

## [0.10.0] - 2027-01-01

### Added
- **AI-first MCP / plugin ergonomics:**
  - New `workflow_guide` read-only operation returning live host/job/slot state, deterministic ordered `recommended_next_steps` with suggested arguments, and the embedded `SKILL.md` playbook.
  - Actionable workflow playbook in MCP `server_info.instructions`, explicit `.title(...)` and `[Read-only]` / `[Mutating]` descriptions on all 31 operations, and complete JSON Schema descriptions on every input parameter (enforced by unit test).
  - New `docs/ai-agents.md` integration guide for AI agents and MCP clients.
- **Evaluation leaderboard, model playground, and Hugging Face Hub search:**
  - `list_reports` operation + **Experiment Leaderboard** table inside the **Evaluate & Gate** tab with one-click `Base`, `Tuned`, and `vs #1` comparisons.
  - `test_endpoint` operation + **Quick Smoke-Test Playground** inside the **Model Slot** tab with preset JSON/SQL/reasoning prompts, latency, and token usage.
  - `search_hf` read-only catalog search + inline **Browse Hugging Face Models** picker inside the **Distill & Data** wizard.
- **Hardware profiles & Simple/Advanced Web UI:**
  - Persistent hardware training profiles (`profiles.json`, `list_profiles`, `save_profile`, `delete_profile`) with Rust–TypeScript SSOT, direct editing of all built-in and custom profiles, and cross-process `.profiles.lock` locking.
  - Simple vs. Advanced Web UI mode toggle, job phase filter chips and search, one-click **Evaluate in Gate** jump from `JobInspector`, unified-memory display (`Unified` badge / `Unified Mem`) for Jetson and Apple Silicon, capture sample previewer, `logs_request` Mesh-LLM contribution, and Setup Checklist with CPU-only guidance.
- **Cross-platform telemetry & worker features:**
  - `sysinfo` + `macmon` cross-platform RAM, disk, Apple Silicon power/thermals, desktop NVIDIA GPU power, and Jetson Orin INA3221 telemetry.
  - Opt-in autonomous idle-GPU **Auto-Distill**, Apple Silicon **MLX Stage-2 Bradley-Terry DPO**, task-by-task eval win/loss diffs, local path discovery (`discover_paths`), and managed `setup_worker` UI + Windows `cu124` PyTorch index handling.
- **Quality & release engineering:**
  - `.cargo/mutants.toml`, sharded `.github/workflows/mutants.yml` with GitHub Step Summaries, `.github/release.yml`, and PR/issue templates.

### Changed
- Decomposed large Rust modules (`distill-export/src/slot.rs`, `distill-verify/src/gate_markdown.rs`) and Svelte components (`JobInspector`, `ProfileEditorCard`, `CaptureHygienePanel`, `DatasetIngestPanel`, `ReportLeaderboard`, `ModelTestPlayground`, `HfModelSearch`).

### Fixed
- Replaced primary Windows worker process-tree reaping with Win32 Toolhelp32 snapshot BFS, creation-time ancestry check, and `TerminateProcess`, eliminating Windows CI reap timeouts.
- Hardened `ProfileStore` (locking + exact-ID lookup before alias expansion), `discover` (reject symlinked scan roots), `slot` (bounded no-symlink `active.json` reads), `hw_probe` (preserve `0` available bytes and normalize Windows `\\?\` paths), `setup_worker` (split CUDA PyTorch `--index-url` + `torch.version.cuda` verification + `ensurepip` fallback), `gate_markdown` (fail closed on invalid summaries), `workers/mlx-lora/worker.py` (atomic weight copy, exact SFT resume iterations, prompt-first DPO truncation, digest-checked DPO resume), and Web UI numeric bindings/monotonic log sequencing.

## [0.9.0] - 2027-01-01

### Added
- Svelte 5 Mesh-LLM Console Web UI (`web-ui/` -> `bundle/register-mesh-plugin-ui.js`) with Jobs, Evaluate & Gate, Distill & Data, Model Slot, and Guardrails config section.
- Per-slice anti-regression gate blocking promotion when any eligible task slice regresses.
- Bundled portable agent skill (`skills/mesh-distill/SKILL.md`) packaged into releases for `mesh-llm skills install`.
- Architecture guide (`docs/architecture.md`), `CONTRIBUTING.md`, `SECURITY.md`, and 5-platform CI + Host E2E (`mesh-llm v0.81.0`).

### Fixed
- Enforced `use_safetensors=True` when loading base models, verified loopback Skippy 16-hex local GGUF IDs, hardened supervisor lifecycle/preemption/Windows Job Objects, atomic JSON/adapter writes, `O_NOFOLLOW` reads, and secret/holdout scrubbing.

## [0.8.0] - 2026-12-22

### Added
- Native Mesh-LLM v3 plugin protocol support (`model-trainer.v1`), `local_inference_observation.v1` preemption, and `plugin_status.v1` publishing.
- Apple Silicon `mlx-lora` worker support alongside CUDA NF4 QLoRA.

## [0.7.0] - 2026-12-21

### Added
- Pure-Rust end-to-end distillation plugin deliverables: `prepare`, `ingest`, `plan`, `run`, `grade`, `compare`, `export-plan`, `promote`, `rollback`, `bundle verify`, and `distill`.

## [0.6.0] - 2026-12-21

### Added
- Secret redaction (`redact` / `drop` policies), capture retention pruning (`capture inspect` / `capture prune`), operator diagnostics, and thermal/disk/power guardrails.

## [0.5.0] - 2026-12-21

### Added
- Auto-serve memory pre-flight guard for Jetson/edge hosts and structured live job progress reporting.

## [0.4.0] - 2026-12-21

### Fixed
- Security, lifecycle, read-only shell validator, and live diagnostic hardening.

## [0.3.1] - 2026-12-20

### Fixed
- Release packaging and cross-platform binary archive fixes.

## [0.3.0] - 2026-12-20

### Added
- `init-config`, `setup-worker`, and rich `check --json` hardware and ML dependency preflight.

## [0.2.0] - 2026-12-17

### Added
- Deterministic SQLite, sandboxed `jq`, and CLI rubric verification graders with style-vs-reasoning Go/No-Go gating.

## [0.1.1] - 2026-12-17

### Fixed
- Initial plugin manifest and binary packaging polish.

## [0.1.0] - 2026-12-14

### Added
- Initial release of `mesh-distill`: MoA capture ingestion, verified-draft recovery, DPO pair mining, and Gate 0 benchmark harness.
