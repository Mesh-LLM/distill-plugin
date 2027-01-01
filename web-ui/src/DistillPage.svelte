<script lang="ts">
  import { onMount } from "svelte";
  import type { MeshPluginUiHost, PluginWebUiPageRaw } from "./host-contract";
  import {
    callTool,
    errorMessage,
    type CaptureInspection,
    type JobLogsSnapshot,
    type JobRecord,
    type PlanJobOpPayload,
    type PreflightReport,
    type PrepareOpPayload,
    type PromotedSlotStatus,
    type StatusResponse,
  } from "./lib/api";
  import { themeStyleVars } from "./lib/theme";
  import CaptureAndPlanTab from "./components/CaptureAndPlanTab.svelte";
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

  type TabId = "jobs" | "slot" | "prepare";

  let tab = $state<TabId>("jobs");
  let loading = $state(true);
  let errorMsg = $state<string | null>(null);
  let busyOp = $state<string | null>(null);

  let status = $state.raw<StatusResponse | null>(null);
  let preflight = $state.raw<PreflightReport | null>(null);
  let jobs = $state.raw<readonly JobRecord[]>([]);
  let slot = $state.raw<PromotedSlotStatus | null>(null);
  let selectedJobId = $state<string | null>(null);
  let jobLogs = $state.raw<JobLogsSnapshot | null>(null);
  let captureSummary = $state.raw<CaptureInspection | null>(null);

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
          { job_id: selectedJobId, lines: 80 },
          controller.signal,
        );
        if (!mounted || controller.signal.aborted) return;
        jobLogs = logs;
      }
      errorMsg = null;
    } catch (err: unknown) {
      if (controller.signal.aborted || !mounted) return;
      errorMsg = errorMessage(err);
    } finally {
      if (activeRefreshController === controller) {
        activeRefreshController = null;
      }
      if (mounted && !controller.signal.aborted) {
        loading = false;
      }
    }
  }

  async function runAction(label: string, fn: () => Promise<void>): Promise<boolean> {
    busyOp = label;
    errorMsg = null;
    try {
      await fn();
      await refreshAll(false);
      return true;
    } catch (err: unknown) {
      const msg = errorMessage(err);
      errorMsg = msg;
      host.notifications.show({ title: `${label} failed`, description: msg, tone: "error" });
      return false;
    } finally {
      busyOp = null;
    }
  }

  async function handleSelectJob(id: string): Promise<void> {
    if (selectedJobId === id) {
      selectedJobId = null;
      jobLogs = null;
      return;
    }
    selectedJobId = id;
    try {
      jobLogs = await callTool<JobLogsSnapshot>(host, "job_logs", { job_id: id, lines: 80 });
    } catch (err: unknown) {
      jobLogs = null;
      errorMsg = errorMessage(err);
    }
  }

  function handleRunJob(id: string): void {
    void runAction("Run job", async () => {
      await callTool(host, "run_job", { job_id: id });
      host.notifications.show({ title: "Training started", description: id, tone: "success" });
    });
  }

  function handleCancelJob(id: string): void {
    void runAction("Cancel job", async () => {
      await callTool(host, "cancel_job", { job_id: id });
      host.notifications.show({ title: "Job cancelled", description: id, tone: "info" });
    });
  }

  function handlePromoteJob(id: string): void {
    void runAction("Promote job", async () => {
      await callTool(host, "promote_job", { job_id: id });
      host.notifications.show({ title: "Model promoted", description: id, tone: "success" });
    });
  }

  function handleRollback(): void {
    void runAction("Rollback slot", async () => {
      await callTool(host, "rollback");
      host.notifications.show({ title: "Rolled back active model slot", tone: "info" });
    });
  }

  function handleInspectCapture(path: string): void {
    void runAction("Inspect capture", async () => {
      captureSummary = await callTool<CaptureInspection>(host, "capture_inspect", { path });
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
        title: `Could not access clipboard`,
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
      onclick={() => refreshAll(true)}
    >
      Refresh
    </button>
  </header>

  {#if errorMsg}
    <div class="alert bad" role="alert">{errorMsg}</div>
  {/if}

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
      class="tab {tab === 'slot' ? 'active' : ''}"
      aria-current={tab === "slot" ? "page" : undefined}
      onclick={() => (tab = "slot")}
    >
      Model Slot
    </button>
    <button
      type="button"
      class="tab {tab === 'prepare' ? 'active' : ''}"
      aria-current={tab === "prepare" ? "page" : undefined}
      onclick={() => (tab = "prepare")}
    >
      Capture &amp; New Job
    </button>
  </nav>

  {#if tab === "jobs"}
    <JobsTab
      {jobs}
      {loading}
      {busyOp}
      {selectedJobId}
      {jobLogs}
      onSelectJob={handleSelectJob}
      onRunJob={handleRunJob}
      onCancelJob={handleCancelJob}
      onPromoteJob={handlePromoteJob}
    />
  {:else if tab === "slot"}
    <ModelSlotTab {slot} {busyOp} onRollback={handleRollback} />
  {/if}

  <div hidden={tab !== "prepare"}>
    <CaptureAndPlanTab
      {busyOp}
      {captureSummary}
      onInspectCapture={handleInspectCapture}
      onPrepareDataset={handlePrepareDataset}
      onPlanJob={handlePlanJob}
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
  .alert.bad {
    border: 1px solid var(--md-bad);
    border-radius: var(--md-radius);
    color: var(--md-bad);
    font-size: 0.85rem;
    padding: 10px 12px;
  }
</style>
