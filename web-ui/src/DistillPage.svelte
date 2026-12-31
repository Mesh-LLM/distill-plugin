<script lang="ts">
  import { onMount } from "svelte";
  import type { MeshPluginUiHost, PluginWebUiPageRaw } from "./host-contract";
  import {
    callTool,
    type CaptureInspectResponse,
    type JobLogsResponse,
    type JobRecord,
    type PreflightReport,
    type SlotStatusResponse,
    type StatusResponse,
    type SupervisorStatus,
  } from "./lib/api";
  import { themeStyleVars } from "./lib/theme";

  let {
    host,
  }: {
    host: MeshPluginUiHost;
    page?: PluginWebUiPageRaw;
  } = $props();

  type TabId = "jobs" | "slot" | "prepare";

  let tab = $state<TabId>("jobs");
  let loading = $state(true);
  let errorMsg = $state<string | null>(null);
  let busyOp = $state<string | null>(null);

  let status = $state<StatusResponse | null>(null);
  let preflight = $state<PreflightReport | null>(null);
  let jobs = $state<JobRecord[]>([]);
  let slot = $state<SlotStatusResponse | null>(null);

  let selectedJobId = $state<string | null>(null);
  let jobLogs = $state<JobLogsResponse | null>(null);

  // Capture & Plan form state
  let capturePath = $state("");
  let captureSummary = $state<CaptureInspectResponse | null>(null);
  let prepOutDir = $state("staging/dataset");
  let baseModel = $state("Qwen/Qwen3-4B");
  let recipe = $state("sft-dpo");
  let trainSftPath = $state("staging/dataset/train_sft.jsonl");
  let trainDpoPath = $state("staging/dataset/train_dpo.jsonl");
  let outputDir = $state("staging/job-run");
  let exportGguf = $state(true);

  const selectedJob = $derived(jobs.find((j) => j.id === selectedJobId) ?? null);

  function supervisorBadge(sup: SupervisorStatus): { label: string; tone: "good" | "warn" } {
    if (sup.idle_gpu) return { label: "Idle GPU", tone: "good" };
    if ((sup.active_inference_count ?? 0) > 0) return { label: "Inference Active", tone: "warn" };
    if (sup.observation_state?.startsWith("not_granted"))
      return { label: "Observation Off", tone: "warn" };
    return { label: "Busy", tone: "warn" };
  }

  function phaseTone(phase: string): "good" | "warn" | "bad" | "neutral" {
    if (phase === "Succeeded" || phase === "Promoted") return "good";
    if (phase === "Running" || phase === "Preempted" || phase === "ExportingGguf" || phase === "EvaluatingGate")
      return "warn";
    if (phase === "Failed" || phase === "Cancelled") return "bad";
    return "neutral";
  }

  function progressPct(job: JobRecord): number | null {
    if (!job.progress_total || job.progress_total <= 0) return null;
    const completed = job.progress_completed ?? 0;
    return Math.min(100, Math.max(0, Math.round((completed / job.progress_total) * 100)));
  }

  async function refreshAll(includePreflight = false): Promise<void> {
    try {
      const reqs: Promise<unknown>[] = [
        callTool<StatusResponse>(host, "status"),
        callTool<{ jobs: JobRecord[] }>(host, "list_jobs"),
        callTool<SlotStatusResponse>(host, "slot_status"),
      ];
      if (includePreflight) reqs.push(callTool<PreflightReport>(host, "check"));
      const [st, jl, sl, ck] = await Promise.all(reqs);
      status = st as StatusResponse;
      jobs = ((jl as { jobs?: JobRecord[] }).jobs ?? []).slice();
      slot = sl as SlotStatusResponse;
      if (ck) preflight = ck as PreflightReport;
      if (selectedJobId) {
        jobLogs = await callTool<JobLogsResponse>(host, "job_logs", {
          job_id: selectedJobId,
          lines: 80,
        });
      }
      errorMsg = null;
    } catch (err) {
      errorMsg = err instanceof Error ? err.message : String(err);
    } finally {
      loading = false;
    }
  }

  async function runAction(label: string, fn: () => Promise<void>): Promise<void> {
    busyOp = label;
    errorMsg = null;
    try {
      await fn();
      await refreshAll(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      errorMsg = msg;
      host.notifications.show({ title: `${label} failed`, description: msg, tone: "error" });
    } finally {
      busyOp = null;
    }
  }

  async function selectJob(id: string): Promise<void> {
    if (selectedJobId === id) {
      selectedJobId = null;
      jobLogs = null;
      return;
    }
    selectedJobId = id;
    try {
      jobLogs = await callTool<JobLogsResponse>(host, "job_logs", { job_id: id, lines: 80 });
    } catch {
      jobLogs = null;
    }
  }

  onMount(() => {
    void refreshAll(true);
    const timer = window.setInterval(() => {
      void refreshAll(false);
    }, 3000);
    return () => window.clearInterval(timer);
  });
</script>

<div class="shell" style={themeStyleVars(host.appearance)}>
  {#if errorMsg}
    <div class="alert bad">{errorMsg}</div>
  {/if}

  <section class="stats">
    <div class="stat">
      <span class="k">Supervisor</span>
      <span class="v">
        {#if status}
          <span class="pill {supervisorBadge(status.supervisor).tone}">
            {supervisorBadge(status.supervisor).label}
          </span>
        {:else}
          —
        {/if}
      </span>
      <span class="hint">
        Preemptions: {status?.supervisor.preemptions_total ?? 0} · Obs:{" "}
        {status?.supervisor.observation_state ?? "unknown"}
      </span>
    </div>

    <div class="stat">
      <span class="k">Compute / Thermal</span>
      <span class="v">
        {#if preflight?.gpus?.[0]}
          {preflight.gpus[0].name}
        {:else if preflight}
          {preflight.os}/{preflight.arch}
        {:else}
          —
        {/if}
      </span>
      <span class="hint">
        {#if preflight}
          Avail RAM: {preflight.mem_available_mib ?? "?"} MiB
          {#if preflight.max_temp_celsius != null} · {preflight.max_temp_celsius}°C{/if}
          {#if preflight.board_power_mw != null}
            · {(preflight.board_power_mw / 1000).toFixed(1)} W
          {/if}
        {/if}
      </span>
    </div>

    <div class="stat">
      <span class="k">Python Worker</span>
      <span class="v">
        {#if preflight?.worker_deps}
          <span class="pill {preflight.worker_deps.ready_to_train ? 'good' : 'warn'}">
            {preflight.worker_deps.ready_to_train ? "Ready" : "Missing Deps"}
          </span>
        {:else}
          —
        {/if}
      </span>
      <span class="hint">
        {#if preflight?.worker_deps?.missing_deps?.length}
          Missing: {preflight.worker_deps.missing_deps.join(", ")}
        {:else}
          {status?.version ? `v${status.version}` : ""}
        {/if}
      </span>
    </div>
  </section>

  <nav class="tabs" aria-label="Distillation views">
    <div class="tab-group">
      <button class="tab {tab === 'jobs' ? 'active' : ''}" onclick={() => (tab = "jobs")}>
        Jobs ({jobs.length})
      </button>
      <button class="tab {tab === 'slot' ? 'active' : ''}" onclick={() => (tab = "slot")}>
        Model Slot
      </button>
      <button class="tab {tab === 'prepare' ? 'active' : ''}" onclick={() => (tab = "prepare")}>
        Capture & New Job
      </button>
    </div>
    <button class="btn" disabled={busyOp !== null} onclick={() => refreshAll(true)}>
      Refresh
    </button>
  </nav>

  {#if tab === "jobs"}
    <section class="panel">
      {#if loading && jobs.length === 0}
        <p class="muted">Loading distillation jobs…</p>
      {:else if jobs.length === 0}
        <p class="muted">
          No distillation jobs yet. Use <strong>Capture & New Job</strong> or run{" "}
          <code>mesh-distill job plan</code>.
        </p>
      {:else}
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Job</th>
                <th>Model / Recipe</th>
                <th>Phase</th>
                <th>Progress</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {#each jobs as job (job.id)}
                <tr>
                  <td>
                    <button class="link" onclick={() => selectJob(job.id)}>{job.id}</button>
                    {#if job.last_detail}
                      <div class="detail">{job.last_detail}</div>
                    {/if}
                  </td>
                  <td>
                    <div>{job.spec?.base_model ?? "—"}</div>
                    <div class="muted">{job.spec?.recipe ?? "sft-dpo"}</div>
                  </td>
                  <td>
                    <span class="pill {phaseTone(job.phase)}">{job.phase}</span>
                  </td>
                  <td>
                    {#if progressPct(job) !== null}
                      <div class="prog">
                        <div class="bar">
                          <div class="fill" style="width: {progressPct(job)}%"></div>
                        </div>
                        <span>{job.progress_stage ?? ""} {progressPct(job)}%</span>
                      </div>
                    {:else}
                      <span class="muted">{job.progress_stage ?? "—"}</span>
                    {/if}
                    {#if job.tokens_per_sec || job.peak_vram_mib}
                      <div class="muted">
                        {#if job.tokens_per_sec}{job.tokens_per_sec.toFixed(1)} tok/s{/if}
                        {#if job.peak_vram_mib} · {Math.round(job.peak_vram_mib)} MiB{/if}
                      </div>
                    {/if}
                  </td>
                  <td class="row-actions">
                    {#if job.phase === "Planned" || job.phase === "Preempted"}
                      <button
                        class="btn primary"
                        disabled={busyOp !== null}
                        onclick={() =>
                          runAction("Run job", async () => {
                            await callTool(host, "run_job", { job_id: job.id });
                            host.notifications.show({
                              title: "Training started",
                              description: job.id,
                              tone: "success",
                            });
                          })}
                      >
                        Run
                      </button>
                    {/if}
                    {#if job.phase === "Running" || job.phase === "Planned" || job.phase === "Preempted"}
                      <button
                        class="btn"
                        disabled={busyOp !== null}
                        onclick={() =>
                          runAction("Cancel job", async () => {
                            await callTool(host, "cancel_job", { job_id: job.id });
                          })}
                      >
                        Cancel
                      </button>
                    {/if}
                    {#if job.phase === "Succeeded"}
                      <button
                        class="btn primary"
                        disabled={busyOp !== null}
                        onclick={() =>
                          runAction("Promote job", async () => {
                            await callTool(host, "promote_job", { job_id: job.id });
                            host.notifications.show({
                              title: "Model promoted",
                              description: job.id,
                              tone: "success",
                            });
                          })}
                      >
                        Promote
                      </button>
                    {/if}
                  </td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      {/if}
    </section>

    {#if selectedJob}
      <section class="panel">
        <div class="panel-hdr">
          <h3>Logs · {selectedJob.id}</h3>
          <button class="btn" onclick={() => selectJob(selectedJob.id)}>Close</button>
        </div>
        {#if jobLogs?.worker_log?.length}
          <pre class="logs">{jobLogs.worker_log.join("\n")}</pre>
        {:else}
          <p class="muted">No worker log lines recorded yet.</p>
        {/if}
        {#if jobLogs?.eval_server_log?.length}
          <h4>Eval Server</h4>
          <pre class="logs">{jobLogs.eval_server_log.join("\n")}</pre>
        {/if}
      </section>
    {/if}
  {:else if tab === "slot"}
    <section class="panel">
      <div class="panel-hdr">
        <h3>Promoted Model Slot</h3>
        {#if slot?.rollback_available}
          <button
            class="btn"
            disabled={busyOp !== null}
            onclick={() =>
              runAction("Rollback slot", async () => {
                await callTool(host, "rollback");
                host.notifications.show({
                  title: "Rolled back active model slot",
                  tone: "info",
                });
              })}
          >
            Rollback to Previous
          </button>
        {/if}
      </div>

      {#if slot?.active}
        <dl class="kv">
          <dt>GGUF</dt>
          <dd><code>{slot.active.gguf_path ?? "—"}</code></dd>
          <dt>SHA-256</dt>
          <dd>
            <code>{slot.active.sha256 ?? "—"}</code>
            {#if slot.sha256_verified === true}
              <span class="pill good">Verified</span>
            {:else if slot.sha256_verified === false}
              <span class="pill bad">Mismatch</span>
            {/if}
          </dd>
          <dt>Job ID</dt>
          <dd>{slot.active.job_id ?? "—"}</dd>
          <dt>Verdict</dt>
          <dd>{slot.active.go_nogo_verdict ?? "—"}</dd>
          <dt>Promoted At</dt>
          <dd>{slot.active.promoted_at ?? "—"}</dd>
        </dl>
      {:else}
        <p class="muted">No promoted model in {slot?.slot_dir ?? "default slot"} yet.</p>
      {/if}
    </section>
  {:else}
    <div class="two-col">
      <section class="panel">
        <h3>Inspect & Prepare #3298 Captures</h3>
        <div class="form">
          <label>
            Capture JSONL path
            <input bind:value={capturePath} placeholder="/path/to/moa-captures.jsonl" />
          </label>
          <label>
            Dataset output dir
            <input bind:value={prepOutDir} />
          </label>
          <div class="row-actions">
            <button
              class="btn"
              disabled={!capturePath.trim() || busyOp !== null}
              onclick={() =>
                runAction("Inspect capture", async () => {
                  captureSummary = await callTool<CaptureInspectResponse>(host, "capture_inspect", {
                    path: capturePath.trim(),
                  });
                })}
            >
              Inspect
            </button>
            <button
              class="btn primary"
              disabled={!capturePath.trim() || busyOp !== null}
              onclick={() =>
                runAction("Prepare dataset", async () => {
                  await callTool(host, "prepare", {
                    capture_paths: [capturePath.trim()],
                    out_dir: prepOutDir.trim(),
                  });
                  trainSftPath = `${prepOutDir.trim()}/train_sft.jsonl`;
                  trainDpoPath = `${prepOutDir.trim()}/train_dpo.jsonl`;
                  host.notifications.show({
                    title: "Dataset prepared",
                    description: prepOutDir.trim(),
                    tone: "success",
                  });
                })}
            >
              Prepare Dataset
            </button>
          </div>
          {#if captureSummary}
            <p class="muted">
              Turns: {captureSummary.total_turns ?? 0} · Synthesized:{" "}
              {captureSummary.synthesized_turns ?? 0} · Secret hits:{" "}
              {captureSummary.secret_hits ?? 0}
            </p>
          {/if}
        </div>
      </section>

      <section class="panel">
        <h3>Plan New Distillation Job</h3>
        <div class="form">
          <label>
            Base model
            <input bind:value={baseModel} />
          </label>
          <label>
            Recipe
            <select bind:value={recipe}>
              <option value="sft-dpo">sft-dpo (QLoRA SFT + Draft DPO)</option>
              <option value="sft-lora">sft-lora (QLoRA SFT only)</option>
            </select>
          </label>
          <label>
            SFT JSONL path
            <input bind:value={trainSftPath} />
          </label>
          {#if recipe === "sft-dpo"}
            <label>
              DPO JSONL path
              <input bind:value={trainDpoPath} />
            </label>
          {/if}
          <label>
            Output directory
            <input bind:value={outputDir} />
          </label>
          <label class="chk">
            <input type="checkbox" bind:checked={exportGguf} />
            <span>Export & quantize GGUF after training</span>
          </label>
          <button
            class="btn primary"
            disabled={busyOp !== null || !baseModel.trim() || !trainSftPath.trim()}
            onclick={() =>
              runAction("Plan job", async () => {
                const payload: Record<string, unknown> = {
                  base_model: baseModel.trim(),
                  recipe,
                  train_sft_path: trainSftPath.trim(),
                  output_dir: outputDir.trim(),
                  export_gguf: exportGguf,
                };
                if (recipe === "sft-dpo" && trainDpoPath.trim()) {
                  payload.train_dpo_path = trainDpoPath.trim();
                }
                const rec = await callTool<JobRecord>(host, "plan_job", payload);
                host.notifications.show({
                  title: "Job planned",
                  description: rec.id,
                  tone: "success",
                });
                tab = "jobs";
              })}
          >
            Plan Job
          </button>
        </div>
      </section>
    </div>
  {/if}
</div>

<style>
  .shell {
    color: var(--md-fg);
    display: grid;
    gap: 16px;
    max-width: 1080px;
    padding: 4px;
  }
  .muted,
  .hint {
    font-size: 0.85rem;
    margin: 0;
    opacity: 0.78;
  }
  .stats {
    display: grid;
    gap: 12px;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  }
  .stat,
  .panel {
    background: var(--md-panel-strong);
    border: 1px solid var(--md-border);
    border-radius: var(--md-radius-lg);
    display: grid;
    gap: 8px;
    padding: 14px 16px;
  }
  .k {
    font-size: 0.78rem;
    letter-spacing: 0.03em;
    opacity: 0.72;
    text-transform: uppercase;
  }
  .v {
    font-size: 0.98rem;
    font-weight: 600;
  }
  .tabs {
    align-items: center;
    border-bottom: 1px solid var(--md-border-soft);
    display: flex;
    gap: 8px;
    justify-content: space-between;
    padding-bottom: 6px;
  }
  .tab-group {
    display: flex;
    gap: 8px;
  }
  .tab {
    background: transparent;
    border: 1px solid transparent;
    border-radius: var(--md-radius);
    color: var(--md-fg);
    cursor: pointer;
    font: inherit;
    opacity: 0.75;
    padding: 6px 12px;
  }
  .tab.active {
    background: var(--md-panel-strong);
    border-color: var(--md-border);
    opacity: 1;
  }
  .btn {
    background: var(--md-panel);
    border: 1px solid var(--md-border);
    border-radius: var(--md-radius);
    color: var(--md-fg);
    cursor: pointer;
    font: inherit;
    font-size: 0.85rem;
    padding: 5px 11px;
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
    padding: 2px 8px;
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
  .alert.bad {
    border: 1px solid var(--md-bad);
    border-radius: var(--md-radius);
    color: var(--md-bad);
    padding: 10px 12px;
  }
  .table-wrap {
    overflow-x: auto;
  }
  table {
    border-collapse: collapse;
    font-size: 0.88rem;
    width: 100%;
  }
  th,
  td {
    border-bottom: 1px solid var(--md-border-soft);
    padding: 8px 10px;
    text-align: left;
    vertical-align: top;
  }
  .link {
    background: none;
    border: none;
    color: var(--md-accent);
    cursor: pointer;
    font: inherit;
    font-weight: 600;
    padding: 0;
  }
  .detail {
    font-size: 0.8rem;
    margin-top: 2px;
    opacity: 0.78;
  }
  .prog {
    display: grid;
    font-size: 0.78rem;
    gap: 4px;
    min-width: 120px;
  }
  .bar {
    background: var(--md-panel);
    border: 1px solid var(--md-border-soft);
    border-radius: 999px;
    height: 6px;
    overflow: hidden;
  }
  .fill {
    background: var(--md-accent);
    height: 100%;
  }
  .row-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .panel-hdr {
    align-items: center;
    display: flex;
    justify-content: space-between;
  }
  .panel-hdr h3,
  .panel h3,
  .panel h4 {
    margin: 0;
  }
  .logs {
    background: var(--md-bg);
    border: 1px solid var(--md-border-soft);
    border-radius: var(--md-radius);
    font-size: 0.78rem;
    max-height: 260px;
    margin: 0;
    overflow: auto;
    padding: 10px;
    white-space: pre-wrap;
  }
  .kv {
    display: grid;
    gap: 8px 14px;
    grid-template-columns: auto 1fr;
    margin: 0;
  }
  .kv dt {
    font-weight: 600;
    opacity: 0.78;
  }
  .kv dd {
    margin: 0;
    word-break: break-all;
  }
  .two-col {
    display: grid;
    gap: 14px;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  }
  .form {
    display: grid;
    gap: 10px;
  }
  .form label {
    display: grid;
    font-size: 0.85rem;
    gap: 4px;
  }
  .form label.chk {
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
    padding: 6px 8px;
  }
</style>
