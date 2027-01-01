<script lang="ts">
  import { formatMiB, type PreflightReport, type StatusResponse } from "../lib/api";

  let {
    status,
    preflight,
    onClose,
  }: {
    status: StatusResponse | null;
    preflight: PreflightReport | null;
    onClose: () => void;
  } = $props();

  const sup = $derived(status?.supervisor ?? null);
  const deps = $derived(preflight?.worker_deps ?? null);

  const workerPackages = $derived.by(() => {
    if (!deps) return [];
    return [
      { name: "torch", ok: Boolean(deps.torch_version) },
      { name: "transformers", ok: deps.transformers_found },
      { name: "peft", ok: deps.peft_found },
      { name: "trl", ok: deps.trl_found },
      { name: "bitsandbytes", ok: deps.bitsandbytes_found },
      { name: "datasets", ok: deps.datasets_found },
      { name: "accelerate", ok: deps.accelerate_found },
      { name: "mlx_lm", ok: deps.mlx_lm_found },
    ];
  });
</script>

<section class="panel" aria-label="System diagnostics and active guardrails">
  <div class="panel-hdr">
    <div>
      <h3>System Diagnostics &amp; Active Guardrails</h3>
      <p class="muted">
        Live hardware telemetry, Python worker toolchain, and admission limits. Edit guardrails or
        Auto-Distill under Mesh-LLM Settings → Integrations → Distillation Guardrails.
      </p>
    </div>
    <button type="button" class="btn" onclick={onClose}>Close</button>
  </div>

  <div class="diag-grid">
    <div class="subcard">
      <h4>Guardrails &amp; Auto-Distill</h4>
      {#if sup}
        <dl class="kv">
          <dt>Inference Preemption</dt>
          <dd>{sup.preempt_policy === "preempt_on_inference" ? "Enabled (yields immediately)" : "Allow concurrent"}</dd>
          <dt>Auto-Resume Cooldown</dt>
          <dd>{sup.auto_resume_idle_secs > 0 ? `${sup.auto_resume_idle_secs} s` : "Disabled"}</dd>
          <dt>Max GPU / SoC Temp</dt>
          <dd>{sup.max_temp_celsius ? `${sup.max_temp_celsius}°C` : "No ceiling"}</dd>
          <dt>Max Board / GPU Power</dt>
          <dd>{sup.max_power_mw ? `${(sup.max_power_mw / 1000).toFixed(1)} W` : "No ceiling"}</dd>
          <dt>Min Free Disk</dt>
          <dd>{sup.min_free_disk_gib ? `${sup.min_free_disk_gib} GiB` : "No ceiling"}</dd>
          <dt>Max Wall Time</dt>
          <dd>{sup.max_wall_secs ? `${sup.max_wall_secs} s` : "No ceiling"}</dd>
          <dt>Auto-Distill</dt>
          <dd>
            <span class={["pill", sup.auto_distill_enabled ? "good" : "neutral"]}>
              {sup.auto_distill_enabled ? "Enabled" : "Off"}
            </span>
            {#if sup.auto_distill_last_status}
              <span class="muted"> {sup.auto_distill_last_status}</span>
            {/if}
          </dd>
          <dt>Jobs Directory</dt>
          <dd><code>{status?.jobs_dir ?? "—"}</code></dd>
        </dl>
      {:else}
        <p class="muted">Waiting for supervisor status…</p>
      {/if}
    </div>

    <div class="subcard">
      <h4>Compute, Memory &amp; Sensors</h4>
      {#if preflight}
        <dl class="kv">
          <dt>Platform</dt>
          <dd>
            {preflight.os}/{preflight.arch}
            {#if preflight.jetson_tegra}
              <span class="pill good">Jetson Tegra</span>
            {/if}
          </dd>
          <dt>GPUs</dt>
          <dd>
            {#if preflight.gpus.length > 0}
              {#each preflight.gpus as gpu (gpu.name)}
                <div class="gpu-line">
                  <strong>{gpu.name}</strong>
                  {#if gpu.unified_memory}
                    <span class="pill">Unified</span>
                  {:else if gpu.vram_total_mib != null}
                    <span class="muted">
                      {formatMiB(gpu.vram_free_mib)} / {formatMiB(gpu.vram_total_mib)} VRAM
                    </span>
                  {/if}
                </div>
              {/each}
            {:else}
              <span class="muted">No CUDA/Metal GPU detected (CPU-only host)</span>
            {/if}
          </dd>
          <dt>RAM</dt>
          <dd>
            {formatMiB(preflight.mem_available_mib)} free / {formatMiB(preflight.mem_total_mib)} total
          </dd>
          <dt>Swap Free</dt>
          <dd>{formatMiB(preflight.swap_free_mib)}</dd>
          <dt>Free Disk</dt>
          <dd>{formatMiB(preflight.free_disk_mib)}</dd>
          <dt>Temperature</dt>
          <dd>{preflight.max_temp_celsius != null ? `${preflight.max_temp_celsius}°C` : "—"}</dd>
          <dt>Board / GPU Power</dt>
          <dd>
            {preflight.board_power_mw != null
              ? `${(preflight.board_power_mw / 1000).toFixed(2)} W`
              : "—"}
          </dd>
        </dl>
      {:else}
        <p class="muted">Probing host hardware…</p>
      {/if}
    </div>

    <div class="subcard">
      <h4>Worker &amp; Export Toolchain</h4>
      {#if preflight && deps}
        <dl class="kv">
          <dt>Worker Python</dt>
          <dd>
            <code>{deps.resolved_python}</code>
            {#if preflight.worker_python_version}
              <span class="muted"> ({preflight.worker_python_version})</span>
            {/if}
          </dd>
          <dt>Backend</dt>
          <dd>
            {#if deps.cuda_available}
              <span class="pill good">CUDA Ready</span>
            {:else if deps.mlx_lm_found}
              <span class="pill good">Apple Silicon MLX</span>
            {:else}
              <span class="pill warn">CPU / Not Ready</span>
            {/if}
          </dd>
          <dt>Quantizers</dt>
          <dd class="pill-list">
            <span class={["pill", preflight.llama_quantize_found ? "good" : "neutral"]}>
              llama-quantize: {preflight.llama_quantize_found ? "OK" : "missing"}
            </span>
            <span class={["pill", preflight.skippy_quantize_found ? "good" : "neutral"]}>
              skippy-quantize: {preflight.skippy_quantize_found ? "OK" : "missing"}
            </span>
          </dd>
          <dt>Host Binaries</dt>
          <dd>
            <code>{preflight.resolved_mesh_llm_bin}</code>
            {#if preflight.mesh_llm_version}
              <span class="muted"> ({preflight.mesh_llm_version})</span>
            {/if}
            {#if preflight.jq_version}
              <span class="muted"> · {preflight.jq_version}</span>
            {/if}
          </dd>
        </dl>
        <div class="pill-list" aria-label="Python worker package availability">
          {#each workerPackages as pkg (pkg.name)}
            <span class={["pill", pkg.ok ? "good" : "warn"]}>
              {pkg.name}: {pkg.ok ? "ok" : "missing"}
            </span>
          {/each}
        </div>
      {:else}
        <p class="muted">Checking Python worker packages…</p>
      {/if}
    </div>
  </div>
</section>

<style>
  .panel {
    background: var(--md-panel-strong);
    border: 1px solid var(--md-border);
    border-radius: var(--md-radius-lg);
    display: grid;
    gap: 12px;
    padding: 14px 16px;
  }
  .panel-hdr {
    align-items: flex-start;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: space-between;
  }
  .panel h3,
  .panel h4 {
    font-size: 1rem;
    font-weight: 600;
    margin: 0 0 2px;
  }
  .muted {
    color: var(--md-muted);
    font-size: 0.85rem;
    margin: 0;
  }
  .diag-grid {
    display: grid;
    gap: 12px;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  }
  .subcard {
    background: var(--md-panel);
    border: 1px solid var(--md-border-soft);
    border-radius: var(--md-radius);
    display: grid;
    gap: 10px;
    padding: 12px;
  }
  .kv {
    display: grid;
    gap: 6px 12px;
    grid-template-columns: minmax(110px, auto) 1fr;
    margin: 0;
  }
  .kv dt {
    color: var(--md-muted);
    font-size: 0.85rem;
    font-weight: 600;
  }
  .kv dd {
    font-size: 0.85rem;
    margin: 0;
    word-break: break-word;
  }
  .gpu-line {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .pill-list {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .pill {
    border: 1px solid var(--md-border);
    border-radius: 999px;
    display: inline-block;
    font-size: 0.78rem;
    font-weight: 600;
    padding: 2px 9px;
  }
  .pill.good {
    border-color: var(--md-good);
    color: var(--md-good);
  }
  .pill.warn {
    border-color: var(--md-warn);
    color: var(--md-warn);
  }
  .pill.neutral {
    border-color: var(--md-border);
    color: var(--md-muted);
  }
  .btn {
    background: var(--md-panel);
    border: 1px solid var(--md-border);
    border-radius: var(--md-radius);
    color: var(--md-fg);
    cursor: pointer;
    font: inherit;
    font-size: 0.85rem;
    padding: 6px 12px;
  }
  .btn:focus-visible {
    outline: 2px solid var(--md-accent);
    outline-offset: 2px;
  }
</style>
