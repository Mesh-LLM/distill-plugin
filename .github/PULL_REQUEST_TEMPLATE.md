## Summary

<!-- Briefly describe what changed and why. -->

## Verification

- [ ] `cargo fmt --all -- --check`
- [ ] `cargo clippy --locked --workspace --all-targets -- -D warnings`
- [ ] `cargo test --locked --workspace`
- [ ] `cargo run --locked -p xtask -- preflight`
- [ ] Web UI (`cd web-ui && npm run check && npm test && npm run build`) — if `web-ui/` changed
- [ ] Python (`ruff check`, `pyright`, `mypy --strict`, `unittest`) — if `workers/` or `benchmarks/` changed
