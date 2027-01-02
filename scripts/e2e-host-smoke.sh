#!/usr/bin/env bash
# End-to-end smoke test against a real Mesh-LLM v0.81.0 host:
# - Packages mesh-distill + plugin-manifest.json + bundle/ into a plugin archive (matching release.yml)
# - Installs it into an isolated HOME via `mesh-llm plugins install`
# - Starts `mesh-llm client --console <port> --port <api-port>`
# - Verifies plugin discovery, Web UI availability + bundle serving, and live tool RPCs
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
MESH_LLM_VERSION="0.81.0"
MESH_LLM_ASSET_LINUX_X86_64="mesh-llm-v0.81.0-x86_64-unknown-linux-gnu.tar.gz"
MESH_LLM_SHA256_LINUX_X86_64="f6fab93db43efab0c9cead1928cfd6c0c97af47b57764cfe0fa872112c525eb2"

PLUGIN_BIN="${E2E_PLUGIN_BIN:-$REPO_ROOT/target/debug/mesh-distill}"
CONSOLE_PORT="${E2E_CONSOLE_PORT:-13131}"
API_PORT="${E2E_API_PORT:-19337}"
CACHE_DIR="${E2E_CACHE_DIR:-$HOME/.cache/distill-plugin-e2e}"

if [ ! -x "$PLUGIN_BIN" ]; then
  echo "e2e: plugin binary not found or not executable: $PLUGIN_BIN" >&2
  exit 1
fi

resolve_mesh_llm() {
  if [ -n "${E2E_MESH_LLM:-}" ]; then
    echo "$E2E_MESH_LLM"
    return 0
  fi

  case "$(uname -s)/$(uname -m)" in
    Linux/x86_64)
      asset="$MESH_LLM_ASSET_LINUX_X86_64"
      expected_sha="$MESH_LLM_SHA256_LINUX_X86_64"
      ;;
    *)
      echo "e2e: set E2E_MESH_LLM for unsupported platform $(uname -s)/$(uname -m)" >&2
      exit 2
      ;;
  esac

  mkdir -p "$CACHE_DIR"
  tarball="$CACHE_DIR/$asset"
  if [ -f "$tarball" ]; then
    actual_sha="$(sha256sum "$tarball" | cut -d' ' -f1)"
    if [ "$actual_sha" != "$expected_sha" ]; then
      rm -f "$tarball"
    fi
  fi
  if [ ! -f "$tarball" ]; then
    tmp_dl="${tarball}.tmp.$$"
    curl -fsSL "https://github.com/Mesh-LLM/mesh-llm/releases/download/v${MESH_LLM_VERSION}/${asset}" -o "$tmp_dl"
    actual_sha="$(sha256sum "$tmp_dl" | cut -d' ' -f1)"
    if [ "$actual_sha" != "$expected_sha" ]; then
      rm -f "$tmp_dl"
      echo "e2e: SHA-256 mismatch for $asset: expected $expected_sha, got $actual_sha" >&2
      exit 1
    fi
    mv "$tmp_dl" "$tarball"
  fi

  extract_dir="$CACHE_DIR/mesh-llm-v${MESH_LLM_VERSION}"
  if [ ! -x "$extract_dir/mesh-llm" ]; then
    rm -rf "$extract_dir"
    mkdir -p "$extract_dir"
    tar xzf "$tarball" -C "$extract_dir"
    found="$(find "$extract_dir" -maxdepth 3 -type f -name mesh-llm | head -n 1)"
    if [ -z "$found" ]; then
      echo "e2e: mesh-llm binary not found inside $tarball" >&2
      exit 1
    fi
    if [ "$found" != "$extract_dir/mesh-llm" ]; then
      mv "$found" "$extract_dir/mesh-llm"
    fi
    chmod +x "$extract_dir/mesh-llm"
  fi
  echo "$extract_dir/mesh-llm"
}

MESH_LLM_BIN="$(resolve_mesh_llm)"
echo "e2e: using mesh-llm=${MESH_LLM_BIN} plugin=${PLUGIN_BIN}"

TMP_HOME="$(mktemp -d)"
HOST_PID=""
cleanup() {
  if [ -n "$HOST_PID" ] && kill -0 "$HOST_PID" 2>/dev/null; then
    kill "$HOST_PID" 2>/dev/null || true
    wait "$HOST_PID" 2>/dev/null || true
  fi
  rm -rf "$TMP_HOME"
}
trap cleanup EXIT

# Package a release-layout tarball and install via `mesh-llm plugins install`.
PKG_ROOT="$TMP_HOME/pkg/mesh-distill"
mkdir -p "$PKG_ROOT/workers/cuda-qlora" "$PKG_ROOT/workers/mlx-lora" "$PKG_ROOT/benchmarks/gate0/src" "$TMP_HOME/jobs"
cp "$PLUGIN_BIN" "$PKG_ROOT/mesh-distill"
chmod +x "$PKG_ROOT/mesh-distill"
"$PLUGIN_BIN" --print-package-manifest > "$PKG_ROOT/plugin-manifest.json"
cp "$REPO_ROOT/plugin.toml" "$PKG_ROOT/plugin.toml"
cp "$REPO_ROOT/workers/cuda-qlora/worker.py" "$PKG_ROOT/workers/cuda-qlora/worker.py"
cp "$REPO_ROOT/workers/mlx-lora/worker.py" "$PKG_ROOT/workers/mlx-lora/worker.py"
cp -R "$REPO_ROOT/benchmarks/gate0/src/mesh_moa_distill" "$PKG_ROOT/benchmarks/gate0/src/"
cp -R "$REPO_ROOT/skills" "$PKG_ROOT/skills"
cp -R "$REPO_ROOT/bundle" "$PKG_ROOT/bundle"
cp "$REPO_ROOT/README.md" "$PKG_ROOT/README.md"
cp "$REPO_ROOT/LICENSE" "$PKG_ROOT/LICENSE"

expected_ver="$(awk -F'"' '/^version =/{print $2; exit}' "$REPO_ROOT/plugin.toml")"
TARBALL="$TMP_HOME/mesh-distill-e2e.tar.gz"
tar czf "$TARBALL" -C "$TMP_HOME/pkg" mesh-distill

HOME="$TMP_HOME" "$MESH_LLM_BIN" plugins install --archive "$TARBALL" --name mesh-distill --version "$expected_ver"

# Enable mesh-distill with inference observation and an isolated jobs_dir.
CONFIG_TOML="$TMP_HOME/.mesh-llm/config.toml"
mkdir -p "$(dirname "$CONFIG_TOML")"
cat > "$CONFIG_TOML" <<EOF
[[plugin]]
name = "mesh-distill"
enabled = true
allow_inference_observation = true

[plugin.settings]
jobs_dir = "${TMP_HOME}/jobs"
preempt_on_inference = true
EOF

HOST_LOG="$TMP_HOME/mesh-llm.log"
HOME="$TMP_HOME" "$MESH_LLM_BIN" client --console "$CONSOLE_PORT" --port "$API_PORT" >"$HOST_LOG" 2>&1 &
HOST_PID=$!

# Wait for the console server and mesh-distill plugin to report running.
ready=0
for _ in $(seq 1 60); do
  if ! kill -0 "$HOST_PID" 2>/dev/null; then
    echo "e2e: mesh-llm exited unexpectedly:" >&2
    cat "$HOST_LOG" >&2
    exit 1
  fi
  if curl -fsS "http://127.0.0.1:${CONSOLE_PORT}/api/plugins" 2>/dev/null \
    | jq -e '.[] | select(.name == "mesh-distill" and .status == "running")' >/dev/null 2>&1; then
    ready=1
    break
  fi
  sleep 0.5
done

if [ "$ready" -ne 1 ]; then
  echo "e2e: timed out waiting for mesh-distill plugin on console port ${CONSOLE_PORT}:" >&2
  cat "$HOST_LOG" >&2
  exit 1
fi

expected_ver="$(awk -F'"' '/^version =/{print $2; exit}' "$REPO_ROOT/plugin.toml")"

# 1. Verify plugin registration, 33 ops, new AI/eval/hub/staging tools, and Web UI availability.
plugin_json="$(curl -fsS "http://127.0.0.1:${CONSOLE_PORT}/api/plugins" | jq '.[] | select(.name == "mesh-distill")')"
plugin_ver="$(printf '%s' "$plugin_json" | jq -r '.version')"
ops_count="$(printf '%s' "$plugin_json" | jq -r '.manifest.operations')"
web_ui_avail="$(printf '%s' "$plugin_json" | jq -r '.web_ui.available')"
web_ui_state="$(printf '%s' "$plugin_json" | jq -r '.web_ui.state')"
test "$plugin_ver" = "$expected_ver"
test "$ops_count" -eq 33
printf '%s' "$plugin_json" | jq -e '.tools[] | select(.name == "workflow_guide")' >/dev/null
printf '%s' "$plugin_json" | jq -e '.tools[] | select(.name == "list_reports")' >/dev/null
printf '%s' "$plugin_json" | jq -e '.tools[] | select(.name == "test_endpoint")' >/dev/null
printf '%s' "$plugin_json" | jq -e '.tools[] | select(.name == "search_hf")' >/dev/null
printf '%s' "$plugin_json" | jq -e '.tools[] | select(.name == "stage_hf_model")' >/dev/null
printf '%s' "$plugin_json" | jq -e '.tools[] | select(.name == "stage_hf_dataset")' >/dev/null
printf '%s' "$plugin_json" | jq -e '.tools[] | select(.name == "delete_job")' >/dev/null
printf '%s' "$plugin_json" | jq -e '.tools[] | select(.name == "save_profile")' >/dev/null
printf '%s' "$plugin_json" | jq -e '.tools[] | select(.name == "discover_paths")' >/dev/null
printf '%s' "$plugin_json" | jq -e '.tools[] | select(.name == "setup_worker")' >/dev/null
if [ "$web_ui_avail" != "true" ]; then
  echo "e2e: web_ui not available (state=${web_ui_state}): $(printf '%s' "$plugin_json" | jq -c '.web_ui')" >&2
  exit 1
fi
echo "e2e: plugin registered (version=${plugin_ver}, ops=${ops_count}, web_ui=${web_ui_state})"

# 2. Verify console route, /api/plugins/mesh-distill/web-ui metadata, and served JS Web UI bundle.
curl -fsS "http://127.0.0.1:${CONSOLE_PORT}/plugins/mesh-distill/jobs" >/dev/null
web_ui_meta="$(curl -fsS "http://127.0.0.1:${CONSOLE_PORT}/api/plugins/mesh-distill/web-ui")"
asset_base="$(printf '%s' "$web_ui_meta" | jq -r '.asset_base_url // empty')"
entry_script="$(printf '%s' "$web_ui_meta" | jq -r '.pages[0].entry_script // empty')"
if [ -z "$asset_base" ] || [ -z "$entry_script" ]; then
  echo "e2e: missing asset_base_url or entry_script in /api/plugins/mesh-distill/web-ui: $web_ui_meta" >&2
  exit 1
fi
bundle_url="${asset_base%/}/${entry_script#/}"
bundle_js="$(curl -fsS "http://127.0.0.1:${CONSOLE_PORT}${bundle_url}")"
test "${#bundle_js}" -gt 10000
echo "e2e: Web UI bundle served (${bundle_url}, ${#bundle_js} bytes)"

# 3. Verify live plugin RPC calls through the host console API.
call_tool() {
  local op="$1"
  local args="{}"
  if [ "$#" -ge 2 ]; then
    args="$2"
  fi
  local out http_code
  out="$(curl -sS -w '\n%{http_code}' -X POST "http://127.0.0.1:${CONSOLE_PORT}/api/plugins/mesh-distill/tools/${op}" \
    -H "content-type: application/json" \
    -d "$args")"
  http_code="${out##*$'\n'}"
  out="${out%$'\n'*}"
  if [ "$http_code" -lt 200 ] || [ "$http_code" -ge 300 ]; then
    echo "e2e: tool ${op} returned HTTP ${http_code}: ${out}" >&2
    return 1
  fi
  printf '%s' "$out"
}

status_json="$(call_tool status '{}')"
status_ver="$(printf '%s' "$status_json" | jq -r '.version')"
obs_state="$(printf '%s' "$status_json" | jq -r '.supervisor.observation_state')"
test "$status_ver" = "$expected_ver"
test "$obs_state" = "subscribed"
echo "e2e: status OK (version=${status_ver}, observation_state=${obs_state})"

check_json="$(call_tool check '{}')"
check_os="$(printf '%s' "$check_json" | jq -r '.os')"
test -n "$check_os" && test "$check_os" != "null"
echo "e2e: check OK (os=${check_os})"

jobs_json="$(call_tool list_jobs '{}')"
jobs_len="$(printf '%s' "$jobs_json" | jq -r '.jobs | length')"
test "$jobs_len" -eq 0
echo "e2e: list_jobs OK (count=${jobs_len})"

slot_json="$(call_tool slot_status '{}')"
slot_active="$(printf '%s' "$slot_json" | jq -r '.active')"
test "$slot_active" = "null"
echo "e2e: slot_status OK (active=null)"

profiles_json="$(call_tool list_profiles '{}')"
profiles_len="$(printf '%s' "$profiles_json" | jq -r '.profiles | length')"
test "$profiles_len" -ge 7
printf '%s' "$profiles_json" | jq -e '
  (.profiles | map(.id)) as $ids |
  ["edge", "apu-rocm", "workstation", "datacenter", "apple-silicon", "apple-silicon-pro", "cpu-smoke"]
  | all(. as $req | $ids | index($req) != null)
' >/dev/null
echo "e2e: list_profiles OK (count=${profiles_len})"

discover_json="$(call_tool discover_paths '{}')"
printf '%s' "$discover_json" | jq -e 'has("capture_paths") and has("eval_report_paths") and has("task_suite_paths")' >/dev/null
echo "e2e: discover_paths OK"

setup_plan_json="$(call_tool setup_worker '{"dry_run":true}')"
setup_backend="$(printf '%s' "$setup_plan_json" | jq -r '.backend')"
test "$setup_backend" = "cuda" -o "$setup_backend" = "mlx"
echo "e2e: setup_worker dry_run OK (backend=${setup_backend})"

guide_json="$(call_tool workflow_guide '{"include_guide_markdown":true}')"
printf '%s' "$guide_json" | jq -e '(.summary | length > 0) and (.recommended_next_steps | length > 0) and (.guide_markdown | length > 100)' >/dev/null
echo "e2e: workflow_guide OK"

reports_json="$(call_tool list_reports '{}')"
printf '%s' "$reports_json" | jq -e 'has("reports") and (.reports | type == "array")' >/dev/null
echo "e2e: list_reports OK"

echo "e2e: all host integration smoke checks passed"
