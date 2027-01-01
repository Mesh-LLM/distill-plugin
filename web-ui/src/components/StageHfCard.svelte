<script lang="ts">
  import {
    buildStageHfDatasetPayload,
    buildStageHfModelPayload,
    type DiscoveredPaths,
    type PromotedSlotStatus,
    type StageHfDatasetOpPayload,
    type StageHfModelOpPayload,
    type StageHfResponse,
  } from "../lib/api";
  import { SUGGESTED_BASE_MODELS, basenameOf } from "../lib/profiles";

  let {
    slot,
    discovered = null,
    busyOp,
    stageResult,
    onStageHfModel,
    onStageHfDataset,
    onCopy,
  }: {
    slot: PromotedSlotStatus | null;
    discovered?: DiscoveredPaths | null;
    busyOp: string | null;
    stageResult: StageHfResponse | null;
    onStageHfModel: (payload: StageHfModelOpPayload) => void;
    onStageHfDataset?: (payload: StageHfDatasetOpPayload) => void;
    onCopy?: (label: string, text: string) => void;
  } = $props();

  let expanded = $state(false);
  let targetKind = $state<"model" | "dataset">("model");

  let baseReportDraft = $state<string | null>(null);
  let tunedReportDraft = $state<string | null>(null);
  let outDir = $state("staging/hf-model-repo");
  let repoId = $state("your-org/Qwen3-4B-MoA-Distill-GGUF");
  let baseModel = $state("Qwen/Qwen3-4B");
  let datasetRepoId = $state("your-org/moa-distill-dataset");
  let quantGgufNameDraft = $state<string | null>(null);
  let adapterDir = $state("");
  let quantizedBy = $state("");

  let dsPreparedDir = $state("staging/prepared");
  let dsTasksPathDraft = $state<string | null>(null);
  let dsOutDir = $state("staging/hf-dataset-repo");
  let dsRepoId = $state("your-org/moa-distill-dataset");
  let dsModelRepoId = $state("your-org/Qwen3-4B-MoA-Distill-GGUF");
  let dsDomainSummary = $state("");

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
  const defaultQuantName = $derived(
    slot?.active_gguf ? basenameOf(slot.active_gguf) : "model-Q4_K_M.gguf",
  );
  const defaultTasksPath = $derived(discovered?.task_suite_paths[0] ?? "");

  const effectiveBaseReport = $derived(baseReportDraft ?? defaultBaseReport);
  const effectiveTunedReport = $derived(tunedReportDraft ?? defaultTunedReport);
  const effectiveQuantName = $derived(quantGgufNameDraft ?? defaultQuantName);
  const effectiveTasksPath = $derived(dsTasksPathDraft ?? defaultTasksPath);

  const canStageModel = $derived(
    busyOp === null &&
      effectiveBaseReport.trim().length > 0 &&
      effectiveTunedReport.trim().length > 0 &&
      outDir.trim().length > 0 &&
      repoId.trim().length > 0 &&
      baseModel.trim().length > 0 &&
      datasetRepoId.trim().length > 0 &&
      effectiveQuantName.trim().length > 0,
  );

  const canStageDataset = $derived(
    busyOp === null &&
      onStageHfDataset !== undefined &&
      dsPreparedDir.trim().length > 0 &&
      effectiveTasksPath.trim().length > 0 &&
      dsOutDir.trim().length > 0 &&
      dsRepoId.trim().length > 0,
  );

  function handleStageModel(): void {
    onStageHfModel(
      buildStageHfModelPayload({
        baseReportPath: effectiveBaseReport,
        tunedReportPath: effectiveTunedReport,
        outDir,
        repoId,
        baseModel,
        datasetRepoId,
        quantGgufName: effectiveQuantName,
        adapterDir,
        quantGgufSha256: slot?.active_sha256,
        quantGgufBytes: slot?.active_file_bytes,
        quantizedBy,
      }),
    );
  }

  function handleStageDataset(): void {
    if (!onStageHfDataset) return;
    onStageHfDataset(
      buildStageHfDatasetPayload({
        preparedDir: dsPreparedDir,
        tasksPath: effectiveTasksPath,
        outDir: dsOutDir,
        repoId: dsRepoId,
        modelRepoId: dsModelRepoId,
        domainSummary: dsDomainSummary,
      }),
    );
  }
</script>

<section class="panel" aria-label="Stage sanitized Hugging Face repository">
  <div class="panel-hdr">
    <div>
      <h3>Stage for Hugging Face Hub</h3>
      <p class="muted">
        Generate sanitized, host-path-free Model or Dataset repo directories locally without
        uploading or sending credentials.
      </p>
    </div>
    <button
      type="button"
      class="btn"
      aria-expanded={expanded}
      onclick={() => (expanded = !expanded)}
    >
      {expanded ? "Hide Form" : "Configure Staging…"}
    </button>
  </div>

  {#if expanded}
    {#if onStageHfDataset}
      <div class="kind-switch" role="group" aria-label="Hugging Face repository type">
        <button
          type="button"
          class={["kind-btn", targetKind === "model" && "active"]}
          aria-pressed={targetKind === "model"}
          onclick={() => (targetKind = "model")}
        >
          Model Repo
        </button>
        <button
          type="button"
          class={["kind-btn", targetKind === "dataset" && "active"]}
          aria-pressed={targetKind === "dataset"}
          onclick={() => (targetKind = "dataset")}
        >
          Dataset Repo
        </button>
      </div>
    {/if}

    {#if targetKind === "model"}
      <div class="field-row">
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
        <label>
          Output staging directory
          <input bind:value={outDir} />
        </label>
      </div>

      <div class="field-row">
        <label>
          Target HF model repo ID
          <input bind:value={repoId} placeholder="org/Qwen3-4B-MoA-Distill-GGUF" />
        </label>
        <label>
          Base model ID
          <input list="md-stage-hf-models" bind:value={baseModel} />
        </label>
        <label>
          Linked HF dataset repo ID
          <input bind:value={datasetRepoId} placeholder="org/moa-distill-dataset" />
        </label>
      </div>
      <datalist id="md-stage-hf-models">
        {#each SUGGESTED_BASE_MODELS as model (model)}
          <option value={model}></option>
        {/each}
      </datalist>

      <div class="field-row">
        <label>
          Quantized GGUF filename
          <input
            value={effectiveQuantName}
            oninput={(e) => (quantGgufNameDraft = e.currentTarget.value)}
          />
        </label>
        <label>
          Adapter directory (optional)
          <input bind:value={adapterDir} placeholder="staging/job-run/adapter" />
        </label>
        <label>
          Quantized by (optional)
          <input bind:value={quantizedBy} placeholder="your-hf-handle" />
        </label>
      </div>

      <div class="row-actions">
        <button
          type="button"
          class="btn primary"
          disabled={!canStageModel}
          onclick={handleStageModel}
        >
          {busyOp === "Stage HF model" ? "Staging…" : "Stage Sanitized Model Repo"}
        </button>
      </div>
    {:else}
      <div class="field-row">
        <label>
          Prepared dataset directory
          <input bind:value={dsPreparedDir} placeholder="staging/prepared" />
        </label>
        <label>
          Benchmark tasks JSONL
          <input
            value={effectiveTasksPath}
            placeholder="benchmarks/gate0/prompts/exec_tasks.jsonl"
            oninput={(e) => (dsTasksPathDraft = e.currentTarget.value)}
          />
        </label>
        <label>
          Output staging directory
          <input bind:value={dsOutDir} />
        </label>
      </div>

      <div class="field-row">
        <label>
          Target HF dataset repo ID
          <input bind:value={dsRepoId} placeholder="org/moa-distill-dataset" />
        </label>
        <label>
          Linked HF model repo ID (optional)
          <input bind:value={dsModelRepoId} placeholder="org/Qwen3-4B-MoA-Distill-GGUF" />
        </label>
        <label>
          Domain summary (optional)
          <input bind:value={dsDomainSummary} placeholder="SQLite, jq, and CLI tasks" />
        </label>
      </div>

      <div class="row-actions">
        <button
          type="button"
          class="btn primary"
          disabled={!canStageDataset}
          onclick={handleStageDataset}
        >
          {busyOp === "Stage HF dataset" ? "Staging…" : "Stage Sanitized Dataset Repo"}
        </button>
      </div>
    {/if}
  {/if}

  {#if stageResult}
    <div class="result-box" aria-label="Staged Hugging Face bundle summary">
      <div class="panel-hdr">
        <p class="muted">
          Staged to <code>{stageResult.staged_dir}</code>. Upload manually when ready:
        </p>
        {#if onCopy}
          <button
            type="button"
            class="btn"
            onclick={() => onCopy("HF upload command", stageResult.upload_cmd)}
          >
            Copy Command
          </button>
        {/if}
      </div>
      <pre class="cmd">{stageResult.upload_cmd}</pre>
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
  .kind-switch {
    background: var(--md-panel);
    border: 1px solid var(--md-border);
    border-radius: var(--md-radius);
    display: inline-flex;
    justify-self: start;
    padding: 2px;
  }
  .kind-btn {
    background: transparent;
    border: 1px solid transparent;
    border-radius: var(--md-radius);
    color: var(--md-muted);
    cursor: pointer;
    font: inherit;
    font-size: 0.85rem;
    padding: 4px 10px;
  }
  .kind-btn.active {
    background: var(--md-panel-strong);
    border-color: var(--md-border);
    color: var(--md-fg);
    font-weight: 600;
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
  input {
    background: var(--md-panel);
    border: 1px solid var(--md-border);
    border-radius: var(--md-radius);
    color: var(--md-fg);
    font: inherit;
    min-width: 0;
    padding: 6px 10px;
  }
  input:focus-visible,
  .btn:focus-visible,
  .kind-btn:focus-visible {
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
  .result-box {
    background: var(--md-panel);
    border: 1px solid var(--md-border);
    border-radius: var(--md-radius);
    display: grid;
    gap: 6px;
    padding: 10px 12px;
  }
  .cmd {
    font-size: 0.85rem;
    margin: 0;
    overflow-x: auto;
    white-space: pre-wrap;
    word-break: break-all;
  }
</style>
