<script lang="ts">
  import { onMount } from "svelte";
  import type { MeshPluginUiHost, PluginWebUiPageRaw } from "./host-contract";
  import {
    callTool,
    errorMessage,
    type BundleVerificationReport,
    type CaptureInspection,
    type CapturePruneOpPayload,
    type CapturePruneSummary,
    type CompareOpPayload,
    type CompareResponse,
    type DistillOpPayload,
    type DistillReport,
    type ExportPlan,
    type ExportPlanOpPayload,
    type GradeOpPayload,
    type GradeResponse,
    type IngestManifest,
    type IngestOpPayload,
    type JobLogsSnapshot,
    type JobRecord,
    type PlanJobOpPayload,
    type PreflightReport,
    type PrepareOpPayload,
    type PromoteJobPayload,
    type PromotedSlotStatus,
    type StatusResponse,
  } from "./lib/api";
  import { themeStyleVars } from "./lib/theme";
  import DistillWizardTab from "./components/DistillWizardTab.svelte";
  import EvaluateGateTab from "./components/EvaluateGateTab.svelte";
  import JobsTab from "./components/JobsTab.svelte";
  import ModelSlotTab from "./components/ModelSlotTab.svelte";
  import SetupChecklist from "./components/SetupChecklist.svelte";
  import StatusCards from "./components/StatusCards.svelte";

  let {
    host,
    page,
  }: {
    host: MeshPluginUiHost;
    page: PluginWebUiPageRaw;
  } = $props();

  type TabId = "jobs" | "evaluate" | "distill" | "slot";
  type FeedbackBanner = {
    readonly tone: "good" | "bad" | "warn";
    readonly title: string;
    readonly detail?: string;
  };

  let tab = $state<TabId>("jobs");
  let loading = $state(true);
  let feedback = $state.raw<FeedbackBanner | null>(null);
  let busyOp = $state<string | null>(null);
  let busyJobId = $state<string | null>(null);

  let status = $state.raw<StatusResponse | null>(null);
  let preflight = $state.raw<PreflightReport | null>(null);
  let jobs = $state.raw<readonly JobRecord[]>([]);
  let slot = $state.raw<PromotedSlotStatus | null>(null);
  let selectedJobId = $state<string | null>(null);
  let jobLogs = $state.raw<JobLogsSnapshot | null>(null);
  let logLines = $state(80);
  let bundleReport = $state.raw<BundleVerificationReport | null>(null);
  let captureSummary = $state.raw<CaptureInspection | null>(null);
  let pruneSummary = $state.raw<CapturePruneSummary | null>(null);
  let distillReport = $state.raw<DistillReport | null>(null);
  let ingestManifest = $state.raw<IngestManifest | null>(null);
  let compareResult = $state.raw<CompareResponse | null>(null);
  let gradeResult = $state.raw<GradeResponse | null>(null);
  let exportPlan = $state.raw<ExportPlan | null>(null);

  let mounted = true;
  let activeRefreshController: AbortController | null = null;

  async function refreshAll(includePreflight = false, periodic = false): Promise<void> {
    if (periodic && activeRefreshController !== null) {
      return;
    }
    activeRefreshController?.abort();
    const controller = new AbortController();
    activeRefreshController = controller;

    try {
      const reqs: Promise<unknown>[] = [
        callTool<StatusResponse>(host, "status", {}, controller.signal),
        callTool<{ jobs?: JobRecord[] }>(host, "list_jobs", {}, controller.signal),
        callTool<PromotedSlotStatus>(host, "slot_status", {}, controller.signal),
      ];
      if (includePreflight) {
        reqs.push(callTool<PreflightReport>(host, "check", {}, controller.signal));
      }
      const [st, jl, sl, ck] = await Promise.all(reqs);
      if (!mounted || controller.signal.aborted) return;

      status = st as StatusResponse;
      jobs = ((jl as { jobs?: JobRecord[] }).jobs ?? []).slice();
      slot = sl as PromotedSlotStatus;
      if (ck) preflight = ck as PreflightReport;

      if (selectedJobId) {
        const logs = await callTool<JobLogsSnapshot>(
          host,
          "job_logs",
          { job_id: selectedJobId, lines: logLines },
          controller.signal,
        );
        if (!mounted || controller.signal.aborted) return;
        jobLogs = logs;
      }
      if (feedback?.title === "Refresh failed") {
        feedback = null;
      }
    } catch (err: unknown) {
      if (controller.signal.aborted || !mounted) return;
      feedback = { tone: "bad", title: "Refresh failed", detail: errorMessage(err) };
    } finally {
      if (activeRefreshController === controller) {
        activeRefreshController = null;
      }
      if (mounted && !controller.signal.aborted) {
        loading = false;
      }
    }
  }

  function notifyFeedback(tone: "good" | "bad" | "warn", title: string, detail?: string): void {
    feedback = { tone, title, detail };
    host.notifications.show({
      title,
      description: detail,
      tone: tone === "good" ? "success" : tone === "bad" ? "error" : "warning",
    });
  }

  async function runAction(
    label: string,
    fn: () => Promise<void>,
    jobId: string | null = null,
  ): Promise<boolean> {
    busyOp = label;
    busyJobId = jobId;
    feedback = null;
    try {
      await fn();
      await refreshAll(false, false);
      return true;
    } catch (err: unknown) {
      const msg = errorMessage(err);
      notifyFeedback("bad", `${label} failed`, msg);
      return false;
    } finally {
      busyOp = null;
      busyJobId = null;
    }
  }

  async function fetchSelectedLogs(id: string, lines: number): Promise<void> {
    try {
      jobLogs = await callTool<JobLogsSnapshot>(host, "job_logs", { job_id: id, lines });
    } catch (err: unknown) {
      jobLogs = null;
      feedback = { tone: "bad", title: "Failed loading logs", detail: errorMessage(err) };
    }
  }

  async function handleSelectJob(id: string): Promise<void> {
    if (selectedJobId === id) {
      selectedJobId = null;
      jobLogs = null;
      return;
    }
    selectedJobId = id;
    await fetchSelectedLogs(id, logLines);
  }

  function handleChangeLogLines(lines: number): void {
    logLines = lines;
    if (selectedJobId) {
      void fetchSelectedLogs(selectedJobId, lines);
    }
  }

  function handleRunJob(id: string): void {
    void runAction(
      "Run job",
      async () => {
        await callTool(host, "run_job", { job_id: id });
        notifyFeedback("good", "Training started", id);
      },
      id,
    );
  }

  function handleCancelJob(id: string): void {
    void runAction(
      "Cancel job",
      async () => {
        await callTool(host, "cancel_job", { job_id: id });
        notifyFeedback("warn", "Job cancelled", id);
      },
      id,
    );
  }

  function handlePromoteJob(payload: PromoteJobPayload): void {
    void runAction(
      "Promote job",
      async () => {
        await callTool(host, "promote_job", payload);
        notifyFeedback("good", "Model promoted", payload.job_id);
      },
      payload.job_id,
    );
  }

  function handleDeleteJob(id: string): void {
    void runAction(
      "Delete job",
      async () => {
        await callTool(host, "delete_job", { job_id: id });
        if (selectedJobId === id) {
          selectedJobId = null;
          jobLogs = null;
        }
        notifyFeedback("good", "Job deleted", `${id} removed from job list (artifacts on disk kept)`);
      },
      id,
    );
  }

  function handleVerifyBundle(path: string): void {
    void runAction("Verify bundle", async () => {
      const report = await callTool<BundleVerificationReport>(host, "verify_bundle", { path });
      bundleReport = report;
      host.notifications.show({
        title: `Bundle ${report.status}`,
        description: report.manifest_path,
        tone: report.status === "verified" ? "success" : "warning",
      });
    });
  }

  function handleRollback(): void {
    void runAction("Rollback slot", async () => {
      await callTool(host, "rollback");
      host.notifications.show({ title: "Rolled back active model slot", tone: "info" });
    });
  }

  function handlePreviewExportPlan(payload: ExportPlanOpPayload): void {
    void runAction("Export plan", async () => {
      exportPlan = await callTool<ExportPlan>(host, "export_plan", payload);
    });
  }

  function handleCompare(payload: CompareOpPayload): void {
    void runAction("Compare reports", async () => {
      const res = await callTool<CompareResponse>(host, "compare", payload);
      compareResult = res;
      host.notifications.show({
        title: `Go/No-Go: ${res.verdict.decision}`,
        tone: res.verdict.decision === "GO" ? "success" : "warning",
      });
    });
  }

  async function handleGrade(payload: GradeOpPayload): Promise<boolean> {
    return runAction("Grade endpoint", async () => {
      gradeResult = await callTool<GradeResponse>(host, "grade", payload);
      host.notifications.show({
        title: "Endpoint graded",
        description: payload.out_path,
        tone: "success",
      });
    });
  }

  async function handleDistill(payload: DistillOpPayload): Promise<void> {
    const label = payload.dry_run ? "Dry-run distill" : "Start distillation";
    const ok = await runAction(label, async () => {
      const res = await callTool<DistillReport>(host, "distill", payload);
      distillReport = res;
      host.notifications.show({
        title: payload.dry_run ? `Dry-run: ${res.status}` : `Distill: ${res.status}`,
        description: res.detail,
        tone:
          res.status === "dry_run_ready" || res.status === "started" || res.status === "completed"
            ? "success"
            : "warning",
      });
    });
    if (ok && !payload.dry_run && distillReport?.job) {
      tab = "jobs";
    }
  }

  function handleInspectCapture(path: string): void {
    void runAction("Inspect capture", async () => {
      captureSummary = await callTool<CaptureInspection>(host, "capture_inspect", { path });
    });
  }

  async function handlePruneCapture(payload: CapturePruneOpPayload): Promise<void> {
    await runAction(payload.dry_run ? "Preview capture prune" : "Prune capture", async () => {
      const res = await callTool<CapturePruneSummary>(host, "capture_prune", payload);
      pruneSummary = res;
      host.notifications.show({
        title: res.dry_run ? "Prune dry-run complete" : "Capture pruned",
        description: `${res.lines_before} → ${res.lines_kept} lines`,
        tone: res.dry_run ? "info" : "success",
      });
    });
  }

  async function handleIngestDataset(payload: IngestOpPayload): Promise<void> {
    await runAction("Ingest dataset", async () => {
      const res = await callTool<IngestManifest>(host, "ingest_dataset", payload);
      ingestManifest = res;
      host.notifications.show({
        title: "Dataset ingested",
        description: `${res.kept_examples} training examples written`,
        tone: "success",
      });
    });
  }

  async function handlePrepareDataset(payload: PrepareOpPayload): Promise<boolean> {
    return runAction("Prepare dataset", async () => {
      await callTool(host, "prepare", payload);
      host.notifications.show({
        title: "Dataset prepared",
        description: payload.out_dir,
        tone: "success",
      });
    });
  }

  async function handlePlanJob(payload: PlanJobOpPayload): Promise<void> {
    const ok = await runAction("Plan job", async () => {
      const rec = await callTool<JobRecord>(host, "plan_job", payload);
      host.notifications.show({ title: "Job planned", description: rec.id, tone: "success" });
    });
    if (ok) {
      tab = "jobs";
    }
  }

  async function handleCopy(label: string, text: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(text);
      host.notifications.show({ title: `${label} copied`, tone: "success" });
    } catch {
      host.notifications.show({
        title: "Could not access clipboard",
        description: "Select and copy the snippet manually.",
        tone: "warning",
      });
    }
  }

  onMount(() => {
    mounted = true;
    void refreshAll(true, false);
    const timer = window.setInterval(() => {
      void refreshAll(false, true);
    }, 3000);
    return () => {
      mounted = false;
      activeRefreshController?.abort();
      activeRefreshController = null;
      window.clearInterval(timer);
    };
  });
</script>

<div class="shell" style={themeStyleVars(host.appearance)}>
  <header class="page-hdr">
    <div>
      <div class="title-row">
        <h2>{page.label}</h2>
        {#if status?.version}
          <span class="ver">v{status.version}</span>
        {/if}
      </div>
      <p class="sub">
        Idle-GPU MoA distillation, deterministic verification, and Go/No-Go model promotion.
      </p>
    </div>
    <button
      type="button"
      class="btn"
      disabled={busyOp !== null}
      onclick={() => refreshAll(true, false)}
    >
      Refresh
    </button>
  </header>

  <StatusCards {status} {preflight} />

  <SetupChecklist {status} {preflight} onCopy={handleCopy} />

  <nav class="tabs" aria-label="Distillation views">
    <button
      type="button"
      class="tab {tab === 'jobs' ? 'active' : ''}"
      aria-current={tab === "jobs" ? "page" : undefined}
      onclick={() => (tab = "jobs")}
    >
      Jobs ({jobs.length})
    </button>
    <button
      type="button"
      class="tab {tab === 'evaluate' ? 'active' : ''}"
      aria-current={tab === "evaluate" ? "page" : undefined}
      onclick={() => (tab = "evaluate")}
    >
      Evaluate &amp; Gate
    </button>
    <button
      type="button"
      class="tab {tab === 'distill' ? 'active' : ''}"
      aria-current={tab === "distill" ? "page" : undefined}
      onclick={() => (tab = "distill")}
    >
      Distill &amp; Data
    </button>
    <button
      type="button"
      class="tab {tab === 'slot' ? 'active' : ''}"
      aria-current={tab === "slot" ? "page" : undefined}
      onclick={() => (tab = "slot")}
    >
      Model Slot
    </button>
  </nav>

  {#if feedback}
    <div class="alert {feedback.tone}" role={feedback.tone === "bad" ? "alert" : "status"}>
      <div class="alert-body">
        <strong>{feedback.title}</strong>
        {#if feedback.detail}
          <span>{feedback.detail}</span>
        {/if}
      </div>
      <button type="button" class="btn" onclick={() => (feedback = null)}>Dismiss</button>
    </div>
  {/if}

  {#if tab === "jobs"}
    <JobsTab
      {jobs}
      {loading}
      {busyOp}
      {busyJobId}
      {selectedJobId}
      {jobLogs}
      {logLines}
      {bundleReport}
      onSelectJob={handleSelectJob}
      onChangeLogLines={handleChangeLogLines}
      onRunJob={handleRunJob}
      onCancelJob={handleCancelJob}
      onPromoteJob={handlePromoteJob}
      onDeleteJob={handleDeleteJob}
      onVerifyBundle={handleVerifyBundle}
    />
  {/if}

  <div hidden={tab !== "evaluate"}>
    <EvaluateGateTab
      {busyOp}
      {compareResult}
      {gradeResult}
      onCompare={handleCompare}
      onGrade={handleGrade}
    />
  </div>

  <div hidden={tab !== "distill"}>
    <DistillWizardTab
      {busyOp}
      {captureSummary}
      {pruneSummary}
      {distillReport}
      {ingestManifest}
      onDistill={handleDistill}
      onInspectCapture={handleInspectCapture}
      onPruneCapture={handlePruneCapture}
      onIngestDataset={handleIngestDataset}
      onPrepareDataset={handlePrepareDataset}
      onPlanJob={handlePlanJob}
    />
  </div>

  <div hidden={tab !== "slot"}>
    <ModelSlotTab
      {slot}
      {busyOp}
      {exportPlan}
      onRollback={handleRollback}
      onPreviewExportPlan={handlePreviewExportPlan}
    />
  </div>
</div>

<style>
  .shell {
    color: var(--md-fg);
    display: grid;
    gap: 16px;
    width: 100%;
  }
  .page-hdr {
    align-items: flex-start;
    border-bottom: 1px solid var(--md-border-soft);
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    justify-content: space-between;
    padding-bottom: 12px;
  }
  .title-row {
    align-items: center;
    display: flex;
    gap: 8px;
  }
  .page-hdr h2 {
    font-size: 1.25rem;
    font-weight: 600;
    margin: 0;
  }
  .ver {
    border: 1px solid var(--md-border);
    border-radius: 999px;
    color: var(--md-muted);
    font-size: 0.78rem;
    padding: 2px 9px;
  }
  .sub {
    color: var(--md-muted);
    font-size: 0.85rem;
    margin: 4px 0 0;
  }
  .tabs {
    border-bottom: 1px solid var(--md-border-soft);
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding-bottom: 8px;
  }
  .tab {
    background: transparent;
    border: 1px solid transparent;
    border-radius: var(--md-radius);
    color: var(--md-muted);
    cursor: pointer;
    font: inherit;
    font-size: 0.9rem;
    padding: 6px 12px;
  }
  .tab.active {
    background: var(--md-panel-strong);
    border-color: var(--md-border);
    color: var(--md-fg);
    font-weight: 600;
  }
  .tab:focus-visible,
  .btn:focus-visible {
    outline: 2px solid var(--md-accent);
    outline-offset: 2px;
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
  .btn:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
  .alert {
    align-items: flex-start;
    background: var(--md-panel-strong);
    border: 1px solid var(--md-border);
    border-radius: var(--md-radius);
    display: flex;
    flex-wrap: wrap;
    font-size: 0.85rem;
    gap: 10px;
    justify-content: space-between;
    padding: 10px 12px;
  }
  .alert-body {
    display: grid;
    gap: 2px;
    min-width: 0;
  }
  .alert.good {
    border-color: var(--md-good);
    color: var(--md-good);
  }
  .alert.warn {
    border-color: var(--md-warn);
    color: var(--md-warn);
  }
  .alert.bad {
    border-color: var(--md-bad);
    color: var(--md-bad);
  }
</style>
