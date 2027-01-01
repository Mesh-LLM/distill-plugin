# distill-plugin

Idle-GPU Mixture-of-Agents (MoA) distillation, deterministic execution verification, anti-regression gating, and bounded LoRA/DPO fine-tuning CLI and Mesh-LLM v3 plugin (`model-trainer.v1`).

## Layout

| Path | What lives here |
|---|---|
| `crates/distill-core/` | `#3298` `moa-turns.jsonl` parser, `--recover-verified-drafts`, `#3298` DPO pair mining, zero-leak guard, SHA-256 `bundle-manifest.json`, and atomic restart-safe `JobStore`. |
| `crates/distill-verify/` | Deterministic execution graders (in-memory read-only SQLite via `rusqlite`, sandboxed `jq`, CLI regex rubric, plain-text controls), style-vs-reasoning split, and pre-registered `GO / NO-GO` promotion gate. |
| `crates/distill-export/` | `skippy-quantize` & `llama.cpp` GGUF conversion/quantization plans, atomic model promotion/rollback, and sanitized Hugging Face dataset/model staging. |
| `crates/distill-plugin/` | Dual-mode standalone `mesh-distill` CLI and native Mesh-LLM v3 plugin (`local_inference_observation.v1` idle-GPU admission & process-group preemption for 0 MB idle VRAM, `plugin_status.v1`, MCP tools, SEP-2663 `tasks/*`, hardware `check`). |
| `workers/` | Process-isolated Python GPU trainer workers (`cuda-qlora` for 4-bit NF4 QLoRA SFT, `#3298` DPO, and materialized `lm_head.weight` SafeTensors fusion; `mlx-lora` for Apple Silicon unified memory) invoked via JSON job spec. |
| `benchmarks/gate0/` | Complete Gate 0 empirical suites (`v1`–`v4.1`), deterministic task generators, and active PyTorch/TRL/PEFT trainer modules (`train_lora.py`, `train_dpo.py`, `fuse_and_export.py`). |
| `xtask/` | Zero-dependency Rust task runner (`cargo xtask preflight`, `fmt`, `bump`, `test-rust`, `check-versions`, `check-loc`). |
| `skills/` | Bundled portable agent skill (`skills/mesh-distill/SKILL.md`) packaged into releases for `mesh-llm skills install`. |
| `web-ui/` | Svelte 5 Mesh-LLM Console dashboard, Vitest suite, Rust-contract fixtures, and `scripts/check-ui-tokens.mjs` token audit (built to `bundle/register-mesh-plugin-ui.js`). |
| `docs/` | Architecture map (`docs/architecture.md`), AI agent/MCP guide (`docs/ai-agents.md`), and Web UI preview screenshot (`docs/web-ui-preview.png`). |
| `CHANGELOG.md` | Keep-a-Changelog release notes across all tagged versions (`v0.1.0` onward). |

## Conventions

- **Rust safety & lints:** Rust Edition 2024. Enforced via `[workspace.lints.rust]` and `[workspace.lints.clippy]` (`missing_docs`, `unreachable_pub`, `unsafe_op_in_unsafe_fn`, `clippy::pedantic`, `-D warnings`): no `.unwrap()` outside tests, no `bool` flags in public library APIs, and every `unsafe` block carries a `// SAFETY:` comment.
- **Version sync:** `Cargo.toml`, `plugin.toml`, and `web-ui/package.json` versions must match (`cargo xtask check-versions`; `cargo xtask bump <X.Y.Z>` updates all three plus lockfiles).
- **Max 2,000 LoC per source file:** Enforced on `crates/`, `xtask/`, `workers/`, `benchmarks/gate0/{src,tests}/`, and `web-ui/src/` via `cargo xtask check-loc`.
- **Web UI quality gates:** Enforced in CI and releases via `npm run check` (`svelte-check` + `web-ui/scripts/check-ui-tokens.mjs`), `npm audit --audit-level=high`, `npm test`, and `git diff --exit-code bundle/register-mesh-plugin-ui.js`.
- **Supply-chain policy:** Enforced unconditionally in CI via `deny.toml` (`cargo deny --locked check`); `cargo xtask preflight` also runs it when `cargo-deny` is on `PATH` (included in `nix develop`) and prints a warning if skipped.
- **External issue/PR links:** Reference other repositories as `Owner/repo#N` (never put GitHub closing keywords directly before external links so squash-merges do not auto-close upstream issues).
