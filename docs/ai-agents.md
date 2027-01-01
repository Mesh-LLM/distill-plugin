# Using `mesh-distill` with AI Agents

`mesh-distill` is built for tool-calling AI agents (Mesh-LLM chat, Claude, Goose, OpenCode, Cursor, Antigravity) over Mesh-LLM v3 MCP tools, `mesh-llm plugins call`, and the standalone CLI.

## Connecting an Agent

1. **Install the plugin in Mesh-LLM:**
   ```bash
   mesh-llm plugins install mesh-distill
   ```
2. **Install the portable agent skill** (optional, bundled in every release archive):
   ```bash
   mesh-llm skills install mesh-distill
   ```
   The same playbook (`skills/mesh-distill/SKILL.md`) is also embedded directly inside the binary and returned by the `workflow_guide` operation so MCP-only clients get full instructions with zero extra setup.

## Built-In AI Ergonomics

- **MCP `server_info.instructions`:** Automatically injects the safe distillation workflow order, dry-run discipline, and Go/No-Go gate rules into the agent's context.
- **Single-call orientation (`workflow_guide`):** Returns a live summary of host readiness, active/preempted/succeeded jobs, promoted slot status, discovered file counts, deterministic `recommended_next_steps` with exact suggested tool arguments, and the embedded markdown playbook.
- **Self-describing schemas (33 operations):** Every operation carries a human/AI title, a `[Read-only]` or `[Mutating]` tag in its description, and JSON Schema property descriptions on every field (enforced by unit test in `manifest.rs`).

## Safe Agent Workflow

1. **Orient first (never guess paths):** Call `workflow_guide` or `check` + `discover_paths` + `list_profiles`.
2. **Bootstrap worker safely:** If `worker_deps.ready_to_train` is `false`, call `setup_worker` with `dry_run: true` first to inspect the exact `uv`/`pip` commands.
3. **Inspect & preview before mutating:** Call `capture_inspect` before `capture_prune` (`dry_run: true`), and `distill` with `dry_run: true` before launching training.
4. **Monitor without disturbing inference:** Use `status`, `job_status`, and `job_logs`. With `allow_inference_observation = true`, active workers yield the GPU immediately on foreground inference (0 MB idle VRAM).
5. **Rank, verify, promote, smoke-test:** Call `list_reports` to rank evaluation runs, `grade` (with `model_gguf` for tuned candidates) to produce SHA-256-bound reports, `compare` to inspect task-by-task diffs and Go/No-Go gates, `promote_job` / `promote` on `GO`, and `test_endpoint` to smoke-test the active slot (`rollback` reverts anytime).

## Read-Only vs. Mutating Operations

| Mode | Operations |
| --- | --- |
| **Read-only** (safe to call freely) | `workflow_guide`, `status`, `check`, `discover_paths`, `list_reports`, `search_hf`, `test_endpoint`, `list_profiles`, `capture_inspect`, `job_status`, `list_jobs`, `job_logs`, `verify_bundle`, `export_plan`, `compare`, `slot_status` |
| **Mutating with `dry_run`** (preview first) | `setup_worker`, `capture_prune`, `distill` |
| **Mutating** (explicit intent) | `save_profile`, `delete_profile`, `prepare`, `ingest_dataset`, `plan_job`, `run_job`, `cancel_job`, `delete_job`, `grade`, `stage_hf_model`, `stage_hf_dataset`, `promote_job`, `promote`, `rollback` |
