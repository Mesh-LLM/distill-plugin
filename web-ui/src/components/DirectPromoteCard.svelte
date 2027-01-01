<script lang="ts">
  import {
    buildPromotePayload,
    type DiscoveredPaths,
    type PromoteOpPayload,
  } from "../lib/api";

  let {
    discovered = null,
    busyOp,
    onPromote,
  }: {
    discovered?: DiscoveredPaths | null;
    busyOp: string | null;
    onPromote: (payload: PromoteOpPayload) => void;
  } = $props();

  let expanded = $state(false);
  let candidateGguf = $state("");
  let baseReportDraft = $state<string | null>(null);
  let tunedReportDraft = $state<string | null>(null);
  let slotDir = $state("");
  let allowUnverifiedDigest = $state(false);

  const defaultBaseReport = $derived(
    discovered?.eval_report_paths.find((p) => p.toLowerCase().includes("base")) ??
      discovered?.eval_report_paths[0] ??
      "",
  );
  const defaultTunedReport = $derived(
    discovered?.eval_report_paths.find((p) => p.toLowerCase().includes("tuned")) ??
      discovered?.eval_report_paths[1] ??
      "",
  );

  const effectiveBaseReport = $derived(baseReportDraft ?? defaultBaseReport);
  const effectiveTunedReport = $derived(tunedReportDraft ?? defaultTunedReport);

  const canPromote = $derived(
    busyOp === null &&
      candidateGguf.trim().length > 0 &&
      effectiveBaseReport.trim().length > 0 &&
      effectiveTunedReport.trim().length > 0,
  );

  function handleSubmit(): void {
    onPromote(
      buildPromotePayload({
        candidateGguf,
        baseReportPath: effectiveBaseReport,
        tunedReportPath: effectiveTunedReport,
        slotDir,
        allowUnverifiedDigest,
      }),
    );
  }
</script>

<section class="panel" aria-label="Promote standalone GGUF candidate">
  <div class="panel-hdr">
    <div>
      <h3>Promote Standalone GGUF</h3>
      <p class="muted">
        Atomically promote any local GGUF file into the active slot after verifying Base vs. Tuned
        Go/No-Go evaluation reports, even without a tracked distillation job.
      </p>
    </div>
    <button
      type="button"
      class="btn"
      aria-expanded={expanded}
      onclick={() => (expanded = !expanded)}
    >
      {expanded ? "Hide Form" : "Promote GGUF…"}
    </button>
  </div>

  {#if expanded}
    <div class="field-row">
      <label>
        Candidate GGUF path
        <input bind:value={candidateGguf} placeholder="staging/export/model-Q4_K_M.gguf" />
      </label>
      <label>
        Base eval report JSON
        <input
          value={effectiveBaseReport}
          placeholder="staging/eval-base.json"
          oninput={(e) => (baseReportDraft = e.currentTarget.value)}
        />
      </label>
      <label>
        Tuned eval report JSON
        <input
          value={effectiveTunedReport}
          placeholder="staging/eval-tuned.json"
          oninput={(e) => (tunedReportDraft = e.currentTarget.value)}
        />
      </label>
    </div>

    <div class="field-row">
      <label>
        Target slot directory (optional)
        <input bind:value={slotDir} placeholder="Default promoted slot" />
      </label>
      <label class="checkbox-row">
        <input type="checkbox" bind:checked={allowUnverifiedDigest} />
        <span>Allow promotion when tuned report omits model_sha256</span>
      </label>
    </div>

    <div class="row-actions">
      <button type="button" class="btn primary" disabled={!canPromote} onclick={handleSubmit}>
        {busyOp === "Promote GGUF" ? "Verifying & Promoting…" : "Verify Gate & Promote GGUF"}
      </button>
    </div>
  {/if}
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
  .panel h3 {
    font-size: 1rem;
    font-weight: 600;
    margin: 0 0 2px;
  }
  .muted {
    color: var(--md-muted);
    font-size: 0.85rem;
    margin: 0;
  }
  .field-row {
    display: grid;
    gap: 10px;
    grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  }
  label {
    color: var(--md-fg);
    display: grid;
    font-size: 0.85rem;
    gap: 4px;
  }
  .checkbox-row {
    align-items: center;
    display: flex;
    gap: 8px;
  }
  input:not([type="checkbox"]) {
    background: var(--md-panel);
    border: 1px solid var(--md-border);
    border-radius: var(--md-radius);
    color: var(--md-fg);
    font: inherit;
    min-width: 0;
    padding: 6px 10px;
  }
  input:focus-visible,
  .btn:focus-visible {
    outline: 2px solid var(--md-accent);
    outline-offset: 2px;
  }
  .row-actions {
    display: flex;
    gap: 8px;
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
  .btn.primary {
    background: var(--md-accent);
    border-color: var(--md-accent);
    color: var(--md-accent-ink);
  }
  .btn:disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }
</style>
