<script lang="ts">
  import {
    buildCapturePrunePayload,
    buildDistillPayload,
    buildIngestPayload,
    formatBytes,
    formatUnixSecs,
    splitPathLines,
    type CaptureInspection,
    type CapturePruneOpPayload,
    type CapturePruneSummary,
    type DatasetFormat,
    type DistillOpPayload,
    type DistillReport,
    type IngestManifest,
    type IngestOpPayload,
    type PlanJobOpPayload,
    type PrepareOpPayload,
    type SecretPolicy,
    type TrainRecipe,
  } from "../lib/api";
  import CaptureAndPlanTab from "./CaptureAndPlanTab.svelte";

  let {
    busyOp,
    captureSummary,
    pruneSummary,
    distillReport,
    ingestManifest,
    onDistill,
    onInspectCapture,
    onPruneCapture,
    onIngestDataset,
    onPrepareDataset,
    onPlanJob,
  }: {
    busyOp: string | null;
    captureSummary: CaptureInspection | null;
    pruneSummary: CapturePruneSummary | null;
    distillReport: DistillReport | null;
    ingestManifest: IngestManifest | null;
    onDistill: (payload: DistillOpPayload) => Promise<void>;
    onInspectCapture: (path: string) => void;
    onPruneCapture: (payload: CapturePruneOpPayload) => Promise<void>;
    onIngestDataset: (payload: IngestOpPayload) => Promise<void>;
    onPrepareDataset: (payload: PrepareOpPayload) => Promise<boolean>;
    onPlanJob: (payload: PlanJobOpPayload) => Promise<void>;
  } = $props();

  type ModeId = "distill" | "hygiene" | "ingest" | "manual";
  let mode = $state<ModeId>("distill");

  // One-shot distill wizard state
  let distillCaptures = $state("");
  let distillWorkDir = $state("staging/distill");
  let distillSource = $state<"open_traffic" | "benchmark_tasks">("open_traffic");
  let distillTasksPath = $state("");
  let distillHoldoutPath = $state("");
  let distillBaseModel = $state("Qwen/Qwen3-4B");
  let distillRecipe = $state<TrainRecipe>("sft-dpo-lora");
  let distillSecretPolicy = $state<SecretPolicy>("redact");
  let distillRecoverDrafts = $state(true);
  let distillMinExamples = $state(10);
  let distillExportGguf = $state(true);
  let distillAutoServe = $state(false);
  let distillPromoteBaseReport = $state("");
  let distillPromoteTasks = $state("");
  let distillPromoteSlotDir = $state("");

  // Capture hygiene state
  let hygienePath = $state("");
  let pruneMaxAgeDays = $state("30");
  let pruneDropSecrets = $state(true);
  let pruneCheckEmails = $state(false);

  // Consented dataset ingest state
  let ingestInputs = $state("");
  let ingestOutDir = $state("staging/ingested");
  let ingestFormat = $state<DatasetFormat>("auto");
  let ingestValPath = $state("");
  let ingestTestPath = $state("");
  let ingestSecretPolicy = $state<SecretPolicy>("redact");
  let ingestRedactEmails = $state(false);

  const canDistill = $derived(
    busyOp === null &&
      splitPathLines(distillCaptures).length > 0 &&
      distillWorkDir.trim().length > 0 &&
      distillBaseModel.trim().length > 0 &&
      (!distillAutoServe ||
        !distillExportGguf ||
        (distillPromoteBaseReport.trim().length > 0 && distillPromoteTasks.trim().length > 0)),
  );

  const canPrune = $derived(
    busyOp === null &&
      hygienePath.trim().length > 0 &&
      (pruneMaxAgeDays.trim().length > 0 || pruneDropSecrets),
  );

  const canIngest = $derived(
    busyOp === null &&
      splitPathLines(ingestInputs).length > 0 &&
      ingestOutDir.trim().length > 0,
  );

  async function submitDistill(dryRun: boolean): Promise<void> {
    const payload = buildDistillPayload({
      capturePathsRaw: distillCaptures,
      workDir: distillWorkDir,
      mode: distillSource,
      tasksPath: distillTasksPath,
      holdoutTasksPath: distillHoldoutPath,
      baseModel: distillBaseModel,
      recipe: distillRecipe,
      secretPolicy: distillSecretPolicy,
      recoverVerifiedDrafts: distillRecoverDrafts,
      minExamples: distillMinExamples,
      exportGguf: distillExportGguf,
      promoteAutoServe: distillAutoServe,
      promoteBaseReportPath: distillPromoteBaseReport,
      promoteTasksPath: distillPromoteTasks,
      promoteSlotDir: distillPromoteSlotDir,
      dryRun,
    });
    await onDistill(payload);
  }

  async function submitPrune(dryRun: boolean): Promise<void> {
    const payload = buildCapturePrunePayload({
      path: hygienePath,
      maxAgeDays: pruneMaxAgeDays,
      dropSecrets: pruneDropSecrets,
      checkEmails: pruneCheckEmails,
      dryRun,
    });
    await onPruneCapture(payload);
  }

  async function submitIngest(): Promise<void> {
    const payload = buildIngestPayload({
      inputPathsRaw: ingestInputs,
      outDir: ingestOutDir,
      format: ingestFormat,
      valPath: ingestValPath,
      testPath: ingestTestPath,
      secretPolicy: ingestSecretPolicy,
      redactEmails: ingestRedactEmails,
    });
    await onIngestDataset(payload);
  }

  function distillTone(status: DistillReport["status"]): "good" | "warn" | "bad" {
    if (status === "dry_run_ready" || status === "started" || status === "completed") return "good";
    if (status === "insufficient_yield" || status === "preempted") return "warn";
    return "bad";
  }
</script>

<div class="stack">
  <div class="subtabs" role="tablist" aria-label="Distillation and data tools">
    <button
      type="button"
      role="tab"
      class="subtab {mode === 'distill' ? 'active' : ''}"
      aria-selected={mode === "distill"}
      onclick={() => (mode = "distill")}
    >
      One-Shot Distill
    </button>
    <button
      type="button"
      role="tab"
      class="subtab {mode === 'hygiene' ? 'active' : ''}"
      aria-selected={mode === "hygiene"}
      onclick={() => (mode = "hygiene")}
    >
      Capture Hygiene
    </button>
    <button
      type="button"
      role="tab"
      class="subtab {mode === 'ingest' ? 'active' : ''}"
      aria-selected={mode === "ingest"}
      onclick={() => (mode = "ingest")}
    >
      Dataset Ingest
    </button>
    <button
      type="button"
      role="tab"
      class="subtab {mode === 'manual' ? 'active' : ''}"
      aria-selected={mode === "manual"}
      onclick={() => (mode = "manual")}
    >
      Manual Prepare &amp; Plan
    </button>
  </div>

  <div hidden={mode !== "distill"} class="stack">
    <section class="panel" aria-label="One-shot distillation wizard">
      <h3>One-Shot Distillation Wizard</h3>
      <p class="muted">
        Prepare MoA captures, verify the minimum yield gate, and launch an isolated preemptible
        training job (with optional dry-run preview before touching disk).
      </p>

      <div class="form">
        <label>
          Capture JSONL paths (one per line or comma-separated)
          <input bind:value={distillCaptures} placeholder="/path/to/moa-captures.jsonl" />
        </label>

        <div class="field-row">
          <label>
            Work directory
            <input bind:value={distillWorkDir} />
          </label>
          <label>
            Base model
            <input bind:value={distillBaseModel} />
          </label>
          <label>
            Recipe
            <select bind:value={distillRecipe}>
              <option value="sft-dpo-lora">sft-dpo-lora (QLoRA SFT + Draft DPO)</option>
              <option value="sft-lora">sft-lora (QLoRA SFT only)</option>
            </select>
          </label>
        </div>

        <div class="field-row">
          <label>
            Verification mode
            <select bind:value={distillSource}>
              <option value="open_traffic">Open-traffic (infer schema + optional holdout)</option>
              <option value="benchmark_tasks">Benchmark suite (grade against tasks.jsonl)</option>
            </select>
          </label>
          <label>
            Secret policy
            <select bind:value={distillSecretPolicy}>
              <option value="redact">redact (scrub credentials)</option>
              <option value="drop">drop (discard secret turns)</option>
              <option value="off">off (no scrubbing)</option>
            </select>
          </label>
          <label>
            Min verified examples (yield gate)
            <input type="number" min="1" bind:value={distillMinExamples} />
          </label>
        </div>

        {#if distillSource === "benchmark_tasks"}
          <label>
            Benchmark tasks JSONL path (optional, defaults to fleet_sql_tasks.jsonl)
            <input
              bind:value={distillTasksPath}
              placeholder="benchmarks/gate0/prompts/exec_tasks.jsonl"
            />
          </label>
        {:else}
          <label>
            Holdout tasks JSONL path (optional, blocks eval leakage)
            <input
              bind:value={distillHoldoutPath}
              placeholder="benchmarks/gate0/prompts/exec_tasks.jsonl"
            />
          </label>
        {/if}

        <label class="chk">
          <input type="checkbox" bind:checked={distillRecoverDrafts} />
          <span>Recover verified worker drafts and strip markdown fences</span>
        </label>

        <label class="chk">
          <input type="checkbox" bind:checked={distillExportGguf} />
          <span>Export &amp; quantize GGUF after training</span>
        </label>

        {#if distillExportGguf}
          <label class="chk">
            <input type="checkbox" bind:checked={distillAutoServe} />
            <span>Auto-serve candidate GGUF for Go/No-Go gate &amp; automatic slot promotion</span>
          </label>

          {#if distillAutoServe}
            <div class="field-row">
              <label>
                Base evaluation report JSON
                <input bind:value={distillPromoteBaseReport} placeholder="staging/eval-base.json" />
              </label>
              <label>
                Evaluation tasks JSONL
                <input
                  bind:value={distillPromoteTasks}
                  placeholder="benchmarks/gate0/prompts/exec_tasks.jsonl"
                />
              </label>
              <label>
                Target slot dir (optional)
                <input bind:value={distillPromoteSlotDir} placeholder="/var/lib/mesh-distill/slot" />
              </label>
            </div>
          {/if}
        {/if}

        <div class="row-actions">
          <button
            type="button"
            class="btn"
            disabled={!canDistill}
            onclick={() => submitDistill(true)}
          >
            Dry-Run Yield Preview
          </button>
          <button
            type="button"
            class="btn primary"
            disabled={!canDistill}
            onclick={() => submitDistill(false)}
          >
            Start Distillation
          </button>
        </div>
      </div>
    </section>

    {#if distillReport}
      <section class="panel" aria-label="Distillation preview or launch report">
        <div class="panel-hdr">
          <div class="title-row">
            <h3>Distill Result</h3>
            <span class="pill {distillTone(distillReport.status)}">{distillReport.status}</span>
          </div>
          <span class="muted">Recipe: <code>{distillReport.recipe}</code></span>
        </div>
        <p class="muted">{distillReport.detail}</p>
        <dl class="metric-grid">
          <div>
            <dt>Kept SFT Examples</dt>
            <dd>
              {distillReport.prepare_stats.kept_examples} / min {distillReport.min_examples}
            </dd>
          </div>
          <div>
            <dt>Kept DPO Pairs</dt>
            <dd>{distillReport.prepare_stats.kept_dpo_pairs}</dd>
          </div>
          <div>
            <dt>Recovered Drafts</dt>
            <dd>{distillReport.prepare_stats.kept_recovered_drafts}</dd>
          </div>
          <div>
            <dt>Blocked Eval Leaks</dt>
            <dd>{distillReport.prepare_stats.skipped_eval_or_control_leak}</dd>
          </div>
          <div>
            <dt>Redacted / Dropped Secrets</dt>
            <dd>
              {distillReport.prepare_stats.redacted_turns} /
              {distillReport.prepare_stats.skipped_secret_turns}
            </dd>
          </div>
          <div>
            <dt>Capture Lines Read</dt>
            <dd>{distillReport.prepare_stats.capture_lines_read}</dd>
          </div>
        </dl>
      </section>
    {/if}
  </div>

  <div hidden={mode !== "hygiene"} class="stack">
    <section class="panel" aria-label="Capture inspection and retention pruning">
      <h3>Capture Inspection &amp; Pruning</h3>
      <p class="muted">
        Inspect MoA capture logs for secret hits and draft density, then atomically prune old or
        secret-bearing turns (always preview with Dry-Run first).
      </p>
      <div class="form">
        <label>
          Capture JSONL path
          <input bind:value={hygienePath} placeholder="/path/to/moa-captures.jsonl" />
        </label>
        <div class="field-row">
          <label>
            Max age in days (optional)
            <input type="number" min="1" bind:value={pruneMaxAgeDays} placeholder="30" />
          </label>
        </div>
        <label class="chk">
          <input type="checkbox" bind:checked={pruneDropSecrets} />
          <span>Drop turns matching credential/secret patterns</span>
        </label>
        <label class="chk">
          <input type="checkbox" bind:checked={pruneCheckEmails} />
          <span>Also treat email addresses as sensitive</span>
        </label>
        <div class="row-actions">
          <button
            type="button"
            class="btn"
            disabled={!hygienePath.trim() || busyOp !== null}
            onclick={() => onInspectCapture(hygienePath.trim())}
          >
            Inspect File
          </button>
          <button
            type="button"
            class="btn"
            disabled={!canPrune}
            onclick={() => submitPrune(true)}
          >
            Preview Prune (Dry-Run)
          </button>
          <button
            type="button"
            class="btn primary"
            disabled={!canPrune}
            onclick={() => submitPrune(false)}
          >
            Apply Prune
          </button>
        </div>
      </div>

      {#if captureSummary}
        <dl class="metric-grid">
          <div>
            <dt>Valid / Total Lines</dt>
            <dd>{captureSummary.valid_json_lines} / {captureSummary.total_lines}</dd>
          </div>
          <div>
            <dt>Synthesized / Multi-Draft</dt>
            <dd>{captureSummary.synthesized_turns} / {captureSummary.multi_draft_turns}</dd>
          </div>
          <div>
            <dt>Turns With Secrets</dt>
            <dd class={captureSummary.turns_with_secrets > 0 ? "warn-text" : ""}>
              {captureSummary.turns_with_secrets}
            </dd>
          </div>
          <div>
            <dt>File Size</dt>
            <dd>{formatBytes(captureSummary.file_bytes)}</dd>
          </div>
          {#if captureSummary.oldest_ts_unix_secs || captureSummary.newest_ts_unix_secs}
            <div class="span-2">
              <dt>Timestamp Range</dt>
              <dd>
                {formatUnixSecs(captureSummary.oldest_ts_unix_secs)} →
                {formatUnixSecs(captureSummary.newest_ts_unix_secs)}
              </dd>
            </div>
          {/if}
        </dl>
      {/if}

      {#if pruneSummary}
        <div class="subcard" aria-label="Capture prune result">
          <div class="panel-hdr">
            <h4>Prune Summary</h4>
            <span class="pill {pruneSummary.dry_run ? 'warn' : 'good'}">
              {pruneSummary.dry_run ? "DRY RUN" : "APPLIED"}
            </span>
          </div>
          <dl class="metric-grid">
            <div>
              <dt>Before → Kept</dt>
              <dd>{pruneSummary.lines_before} → {pruneSummary.lines_kept}</dd>
            </div>
            <div>
              <dt>Removed (Age)</dt>
              <dd>{pruneSummary.lines_removed_age}</dd>
            </div>
            <div>
              <dt>Removed (Secrets)</dt>
              <dd>{pruneSummary.lines_removed_secrets}</dd>
            </div>
          </dl>
        </div>
      {/if}
    </section>
  </div>

  <div hidden={mode !== "ingest"} class="stack">
    <section class="panel" aria-label="Ingest consented dataset">
      <h3>Ingest Consented External Dataset</h3>
      <p class="muted">
        Normalize consented <code>chat</code>, <code>tools</code>, <code>completions</code>, or
        <code>text</code> JSONL files into secret-scrubbed <code>train_sft.jsonl</code> with split
        SHA-256 provenance.
      </p>
      <div class="form">
        <label>
          Input JSONL paths (one per line or comma-separated)
          <input bind:value={ingestInputs} placeholder="/path/to/consented-chat.jsonl" />
        </label>
        <div class="field-row">
          <label>
            Output directory
            <input bind:value={ingestOutDir} />
          </label>
          <label>
            Input format
            <select bind:value={ingestFormat}>
              <option value="auto">auto (detect per line)</option>
              <option value="chat">chat (messages[])</option>
              <option value="tools">tools (messages[] + tools[])</option>
              <option value="completions">completions (prompt + completion)</option>
              <option value="text">text (raw document)</option>
            </select>
          </label>
          <label>
            Secret policy
            <select bind:value={ingestSecretPolicy}>
              <option value="redact">redact (scrub credentials)</option>
              <option value="drop">drop (discard secret turns)</option>
              <option value="off">off (no scrubbing)</option>
            </select>
          </label>
        </div>
        <div class="field-row">
          <label>
            Validation JSONL path (optional)
            <input bind:value={ingestValPath} placeholder="/path/to/val.jsonl" />
          </label>
          <label>
            Test JSONL path (optional, hashed only)
            <input bind:value={ingestTestPath} placeholder="/path/to/test.jsonl" />
          </label>
        </div>
        <label class="chk">
          <input type="checkbox" bind:checked={ingestRedactEmails} />
          <span>Also scrub or drop email addresses</span>
        </label>
        <div class="row-actions">
          <button type="button" class="btn primary" disabled={!canIngest} onclick={submitIngest}>
            Ingest Dataset
          </button>
        </div>
      </div>

      {#if ingestManifest}
        <dl class="metric-grid">
          <div>
            <dt>Kept Train / Val</dt>
            <dd>{ingestManifest.kept_examples} / {ingestManifest.kept_val_examples}</dd>
          </div>
          <div>
            <dt>Redacted / Dropped</dt>
            <dd>{ingestManifest.redacted_turns} / {ingestManifest.skipped_secret_turns}</dd>
          </div>
          <div>
            <dt>Skipped Invalid</dt>
            <dd>{ingestManifest.skipped_invalid}</dd>
          </div>
          <div class="span-2">
            <dt>train_sft.jsonl SHA-256</dt>
            <dd><code>{ingestManifest.train_sft_sha256}</code></dd>
          </div>
        </dl>
      {/if}
    </section>
  </div>

  <div hidden={mode !== "manual"}>
    <CaptureAndPlanTab
      {busyOp}
      {captureSummary}
      {onInspectCapture}
      {onPrepareDataset}
      {onPlanJob}
    />
  </div>
</div>

<style>
  .stack {
    display: grid;
    gap: 14px;
  }
  .subtabs {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .subtab {
    background: var(--md-panel);
    border: 1px solid var(--md-border-soft);
    border-radius: var(--md-radius);
    color: var(--md-muted);
    cursor: pointer;
    font: inherit;
    font-size: 0.85rem;
    padding: 6px 12px;
  }
  .subtab.active {
    background: var(--md-panel-strong);
    border-color: var(--md-border);
    color: var(--md-fg);
    font-weight: 600;
  }
  .panel {
    background: var(--md-panel-strong);
    border: 1px solid var(--md-border);
    border-radius: var(--md-radius-lg);
    display: grid;
    gap: 12px;
    padding: 14px 16px;
  }
  .panel-hdr {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: space-between;
  }
  .title-row {
    align-items: center;
    display: flex;
    gap: 8px;
  }
  .panel h3,
  .subcard h4 {
    font-size: 1rem;
    font-weight: 600;
    margin: 0;
  }
  .muted {
    color: var(--md-muted);
    font-size: 0.85rem;
    margin: 0;
  }
  .form {
    display: grid;
    gap: 10px;
  }
  .field-row {
    display: grid;
    gap: 10px;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  }
  label {
    color: var(--md-fg);
    display: grid;
    font-size: 0.85rem;
    gap: 4px;
  }
  label.chk {
    align-items: center;
    display: flex;
    gap: 8px;
  }
  input,
  select {
    background: var(--md-panel);
    border: 1px solid var(--md-border);
    border-radius: var(--md-radius);
    color: var(--md-fg);
    font: inherit;
    min-width: 0;
    padding: 6px 10px;
  }
  input:focus-visible,
  select:focus-visible,
  .btn:focus-visible,
  .subtab:focus-visible {
    outline: 2px solid var(--md-accent);
    outline-offset: 2px;
  }
  .row-actions {
    display: flex;
    flex-wrap: wrap;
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
    opacity: 0.5;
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
  .pill.bad {
    border-color: var(--md-bad);
    color: var(--md-bad);
  }
  .subcard {
    background: var(--md-panel);
    border: 1px solid var(--md-border-soft);
    border-radius: var(--md-radius);
    display: grid;
    gap: 10px;
    padding: 12px;
  }
  .metric-grid {
    background: var(--md-panel);
    border: 1px solid var(--md-border-soft);
    border-radius: var(--md-radius);
    display: grid;
    gap: 8px 12px;
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    margin: 0;
    padding: 10px 12px;
  }
  .metric-grid dt {
    color: var(--md-muted);
    font-size: 0.78rem;
  }
  .metric-grid dd {
    font-size: 0.85rem;
    font-weight: 600;
    margin: 2px 0 0;
    word-break: break-all;
  }
  .span-2 {
    grid-column: 1 / -1;
  }
  .warn-text {
    color: var(--md-warn);
  }
</style>
