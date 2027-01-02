---
name: mesh-distill
description: "Run idle-GPU Mixture-of-Agents (MoA) distillation with the mesh-distill plugin or CLI: inspect/prune captures, prepare redacted SFT/DPO datasets, plan/run/monitor preemptible LoRA/DPO training jobs, grade models, evaluate Go/No-Go gates, promote/rollback GGUFs, and verify bundle manifests."
---

# mesh-distill

Idle-GPU MoA distillation and anti-regression promotion workflow for Mesh-LLM (`model-trainer.v1`). Every workflow step works either via `mesh-llm plugins call mesh-distill <op>` (or MCP tool `mesh-distill.<op>`) or directly via the `mesh-distill` CLI.

## Core Invariants

- **Yield to foreground inference:** Keep `allow_inference_observation = true` on `[[plugin]]` (with `preempt_on_inference = true` in `[plugin.settings]`) so active GPU workers terminate immediately when local inference starts and hold 0 MB idle VRAM.
- **Gate every promotion:** Promote a candidate GGUF only through `promote` / `promote_job` after comparing unmodified baseline vs. candidate reports on the same held-out suite (`GO` verdict required). Keep `rollback` available via `slot_status`.
- **Prevent eval leakage and secret spills:** Keep secret redaction active (`--secret-policy redact` or `drop`) on `prepare` and `ingest`, pass `--drop-secrets` (plugin: `drop_secrets: true`) on `capture prune`, and pass `--holdout-tasks` whenever preparing `--open-traffic` captures so held-out prompts are blocked from training data.
- **Verify host readiness first:** Run `check` before scheduling GPU jobs so missing worker venv packages, thermal ceilings, or low free disk surface early.

## Standard Distillation Loop

1. **Orient, preflight host & worker:** Start with `workflow_guide` (returns live state, ordered `recommended_next_steps`, and this playbook) or run `mesh-distill check` (op: `check`). If the Python worker venv is missing, preview with `setup_worker` (`dry_run: true`) before bootstrapping via `mesh-distill setup-worker`. Use `discover_paths` to locate local capture logs, eval reports, and task suites (never guess paths), and `search_hf` to browse public base models or datasets. Done when GPU/RAM/disk/worker checks report ready.
2. **Inspect and clean captures:** Run `mesh-distill capture inspect <captures.jsonl>` (op: `capture_inspect`). Preview cleanup with `capture prune ... --dry-run` before pruning stale or secret-bearing turns in place (op: `capture_prune`).
3. **Prepare verified datasets:**
   - Benchmark-driven: `mesh-distill prepare --capture <file> --tasks <suite.jsonl> --out-dir <dir> --recover-verified-drafts --secret-policy redact` (op: `prepare`).
   - Open-traffic captures: replace `--tasks <suite.jsonl>` with `--open-traffic --holdout-tasks <eval-suite.jsonl>` (`prepare` rejects `--tasks` together with `--open-traffic`).
   - Direct consented chat/tools/completions/text JSONL: `mesh-distill ingest` (op: `ingest_dataset`).
   - Done when `train_sft.jsonl` (and optional `train_dpo.jsonl`) + `manifest.json` exist with zero leaked holdout prompts.
4. **Plan, run, and monitor bounded training:**
   - Plan with `mesh-distill job plan ...` (op: `plan_job`) or run end-to-end with `mesh-distill distill ... --dry-run` first (op: `distill`).
   - Execute via `job run <job-id>` (op: `run_job`), check progress with `status` / `job_status` / `list_jobs` / `job_logs`, stop cleanly with `cancel_job`, and remove non-active job records (preserving `output_dir`) with `job delete <job-id>` (op: `delete_job`).
   - Done when the job reaches a terminal completed state and `bundle verify <output-dir>` (op: `verify_bundle`) reports `Verified`.
5. **Grade, rank, compare, promote, and smoke-test:**
   - Rank existing evaluation reports with `list_reports` before selecting baseline/candidate pairs.
   - Grade baseline and tuned endpoints on the identical task suite (`mesh-distill grade` / op `grade`, passing `--model-gguf` for the tuned candidate so `model_sha256` is recorded).
   - Evaluate with `mesh-distill compare <base.json> <tuned.json>` (op: `compare`; optional `--teacher` and `--min-slice-count`).
   - Promote on `GO` with `mesh-distill job promote <job-id> --base-report <base.json> --tuned-report <tuned.json>` (op: `promote_job`, or standalone `promote`), confirm with `slot status` (op: `slot_status`), and smoke-test the live endpoint via `test_endpoint`. Revert anytime with `rollback`.

## Plugin Operation Map

| Stage | Plugin op (`mesh-llm plugins call mesh-distill <op>`) | CLI subcommand |
| --- | --- | --- |
| Orientation & setup | `workflow_guide`, `status`, `check`, `discover_paths`, `search_hf`, `setup_worker` | `guide`, `check`, `search-hf`, `setup-worker` |
| Hardware profiles | `list_profiles`, `save_profile`, `delete_profile` | `profile list/recommend/save/delete` |
| Captures & data | `capture_inspect`, `capture_prune`, `prepare`, `ingest_dataset` | `capture inspect/prune`, `prepare`, `ingest` |
| Training jobs | `plan_job`, `run_job`, `job_status`, `list_jobs`, `job_logs`, `cancel_job`, `delete_job`, `distill` | `job plan/run/status/list/logs/cancel/delete`, `distill` |
| Eval, test & promotion | `list_reports`, `grade`, `compare`, `export_plan`, `stage_hf_model`, `stage_hf_dataset`, `promote_job`, `promote`, `rollback`, `slot_status`, `test_endpoint`, `verify_bundle` | `reports`, `grade`, `compare`, `export-plan`, `stage-hf model`, `stage-hf dataset`, `job promote`, `promote`, `rollback`, `slot status`, `test-endpoint`, `bundle verify` |

Use `mesh-distill <subcommand> --help` for full flags and defaults rather than guessing flag names.
