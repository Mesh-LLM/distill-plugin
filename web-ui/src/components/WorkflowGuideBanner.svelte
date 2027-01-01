<script lang="ts">
  import type { RecommendedStep, WorkflowGuideResponse } from "../lib/api";

  let {
    guide,
    busyOp,
    hideSetupWorker = false,
    onJumpToStep,
  }: {
    guide: WorkflowGuideResponse | null;
    busyOp: string | null;
    hideSetupWorker?: boolean;
    onJumpToStep: (step: RecommendedStep) => void;
  } = $props();

  let dismissed = $state(false);
  let showAll = $state(false);

  const steps = $derived(
    (guide?.recommended_next_steps ?? []).filter(
      (step) => !(hideSetupWorker && step.tool === "setup_worker"),
    ),
  );
  const primaryStep = $derived(steps[0] ?? null);
  const extraSteps = $derived(steps.slice(1));

  function actionButtonLabel(tool: string): string {
    switch (tool) {
      case "setup_worker":
        return "Run Worker Setup";
      case "distill":
      case "prepare":
      case "ingest_dataset":
      case "discover_paths":
        return "Open Distill & Data";
      case "compare":
      case "grade":
      case "list_reports":
        return "Open Evaluate & Gate";
      case "test_endpoint":
      case "promote":
      case "stage_hf_model":
      case "stage_hf_dataset":
        return "Open Model Slot";
      case "job_logs":
      case "job_status":
      case "run_job":
      case "promote_job":
        return "Open Job";
      default:
        return "Go";
    }
  }
</script>

{#if primaryStep && !dismissed}
  <section class="guide-banner" aria-label="Recommended next step">
    <div class="guide-main">
      <div class="guide-head">
        <span class="pill accent">Next Step</span>
        <strong>{primaryStep.action}</strong>
        <code class="tool-tag">{primaryStep.tool}</code>
      </div>
      <p class="muted">{primaryStep.reason}</p>
    </div>

    <div class="guide-actions">
      <button
        type="button"
        class="btn primary"
        disabled={busyOp !== null}
        onclick={() => onJumpToStep(primaryStep)}
      >
        {actionButtonLabel(primaryStep.tool)}
      </button>
      {#if extraSteps.length > 0}
        <button
          type="button"
          class="btn"
          aria-expanded={showAll}
          onclick={() => (showAll = !showAll)}
        >
          {showAll ? "Fewer" : `+${extraSteps.length} More`}
        </button>
      {/if}
      <button type="button" class="btn" onclick={() => (dismissed = true)}>Hide</button>
    </div>

    {#if showAll && extraSteps.length > 0}
      <ol class="extra-steps">
        {#each extraSteps as step (step.tool + ":" + step.action)}
          <li>
            <div class="extra-copy">
              <strong>{step.action}</strong>
              <code class="tool-tag">{step.tool}</code>
              <span class="muted">{step.reason}</span>
            </div>
            <button
              type="button"
              class="btn"
              disabled={busyOp !== null}
              onclick={() => onJumpToStep(step)}
            >
              {actionButtonLabel(step.tool)}
            </button>
          </li>
        {/each}
      </ol>
    {/if}
  </section>
{/if}

<style>
  .guide-banner {
    background: var(--md-panel-strong);
    border: 1px solid var(--md-border);
    border-radius: var(--md-radius-lg);
    display: grid;
    gap: 10px;
    padding: 12px 16px;
  }
  .guide-main {
    display: grid;
    gap: 4px;
  }
  .guide-head {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    font-size: 0.9rem;
    gap: 8px;
  }
  .guide-actions {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .muted {
    color: var(--md-muted);
    font-size: 0.85rem;
    margin: 0;
  }
  .pill {
    border: 1px solid var(--md-border);
    border-radius: 999px;
    display: inline-block;
    font-size: 0.78rem;
    font-weight: 600;
    padding: 2px 9px;
  }
  .pill.accent {
    border-color: var(--md-accent);
    color: var(--md-accent);
  }
  .tool-tag {
    background: var(--md-panel);
    border: 1px solid var(--md-border-soft);
    border-radius: var(--md-radius);
    color: var(--md-muted);
    font-size: 0.78rem;
    padding: 2px 6px;
  }
  .extra-steps {
    border-top: 1px solid var(--md-border-soft);
    display: grid;
    gap: 8px;
    list-style: none;
    margin: 0;
    padding: 10px 0 0;
  }
  .extra-steps li {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    justify-content: space-between;
  }
  .extra-copy {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    font-size: 0.85rem;
    gap: 6px;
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
  .btn:focus-visible {
    outline: 2px solid var(--md-accent);
    outline-offset: 2px;
  }
</style>
