<script lang="ts">
  import { observationSummary, type PreflightReport, type StatusResponse } from "../lib/api";

  let {
    status,
    preflight,
    onCopy,
  }: {
    status: StatusResponse | null;
    preflight: PreflightReport | null;
    onCopy: (label: string, text: string) => void;
  } = $props();

  const needsObservation = $derived(
    status ? observationSummary(status.supervisor).needsGrant : false,
  );
  const missingDeps = $derived(preflight?.worker_deps.missing_deps ?? []);
  const needsWorkerDeps = $derived(
    preflight !== null && !preflight.worker_deps.ready_to_train,
  );
  const pluginName = $derived(status?.plugin_name ?? "mesh-distill");
  const observationSnippet = $derived(
    `[[plugin]]\nname = "${pluginName}"\nallow_inference_observation = true`,
  );
  const setupWorkerCmd = "mesh-distill setup-worker";
</script>

{#if needsObservation || needsWorkerDeps}
  <section class="checklist" aria-label="Setup checklist">
    <div class="checklist-hdr">
      <h3>Setup Checklist</h3>
      <span class="sub">Complete these items before starting local GPU training.</span>
    </div>

    <div class="items">
      {#if needsObservation}
        <div class="item">
          <div class="item-body">
            <strong>Enable idle-GPU inference observation</strong>
            <p>
              Allow <code>{pluginName}</code> to observe local host inference so active training
              yields VRAM immediately. Add this to your Mesh-LLM config and restart:
            </p>
            <pre class="snippet">{observationSnippet}</pre>
          </div>
          <button
            type="button"
            class="btn"
            onclick={() => onCopy("TOML snippet", observationSnippet)}
          >
            Copy TOML
          </button>
        </div>
      {/if}

      {#if needsWorkerDeps}
        <div class="item">
          <div class="item-body">
            <strong>Install isolated Python training worker</strong>
            <p>
              Missing packages: <code>{missingDeps.join(", ") || "training dependencies"}</code>.
              Bootstrap the managed worker venv with:
            </p>
            <pre class="snippet">{setupWorkerCmd}</pre>
          </div>
          <button
            type="button"
            class="btn"
            onclick={() => onCopy("Setup command", setupWorkerCmd)}
          >
            Copy Command
          </button>
        </div>
      {/if}
    </div>
  </section>
{/if}

<style>
  .checklist {
    background: var(--md-panel-strong);
    border: 1px solid var(--md-warn);
    border-radius: var(--md-radius-lg);
    display: grid;
    gap: 12px;
    padding: 14px 16px;
  }
  .checklist-hdr {
    align-items: baseline;
    display: flex;
    flex-wrap: wrap;
    gap: 8px 12px;
  }
  .checklist-hdr h3 {
    color: var(--md-warn);
    font-size: 1rem;
    font-weight: 600;
    margin: 0;
  }
  .sub {
    color: var(--md-muted);
    font-size: 0.85rem;
  }
  .items {
    display: grid;
    gap: 12px;
  }
  .item {
    align-items: flex-start;
    border-top: 1px solid var(--md-border-soft);
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    justify-content: space-between;
    padding-top: 12px;
  }
  .item-body {
    display: grid;
    flex: 1;
    gap: 6px;
    min-width: 240px;
  }
  .item-body strong {
    font-size: 0.9rem;
  }
  .item-body p {
    color: var(--md-muted);
    font-size: 0.85rem;
    margin: 0;
  }
  .snippet {
    background: var(--md-bg);
    border: 1px solid var(--md-border-soft);
    border-radius: var(--md-radius);
    font-size: 0.85rem;
    margin: 0;
    overflow-x: auto;
    padding: 10px 12px;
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
