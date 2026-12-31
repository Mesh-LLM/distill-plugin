<script lang="ts">
  import {
    canCancelJob,
    canPromoteJob,
    canRunJob,
    effectiveRecipe,
    phaseLabel,
    phaseTone,
    progressPct,
    type JobLogsSnapshot,
    type JobRecord,
  } from "../lib/api";

  let {
    jobs,
    loading,
    busyOp,
    selectedJobId,
    jobLogs,
    onSelectJob,
    onRunJob,
    onCancelJob,
    onPromoteJob,
  }: {
    jobs: readonly JobRecord[];
    loading: boolean;
    busyOp: string | null;
    selectedJobId: string | null;
    jobLogs: JobLogsSnapshot | null;
    onSelectJob: (id: string) => void;
    onRunJob: (id: string) => void;
    onCancelJob: (id: string) => void;
    onPromoteJob: (id: string) => void;
  } = $props();

  const selectedJob = $derived(jobs.find((j) => j.id === selectedJobId) ?? null);
</script>

{#snippet progressCell(job: JobRecord, pct: number | null)}
  {#if pct !== null}
    <div class="prog">
      <div
        class="bar"
        role="progressbar"
        aria-label="{job.id} progress"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div class="fill" style="width: {pct}%"></div>
      </div>
      <span>
        {job.progress?.stage ?? ""} {pct}%
        {#if job.progress?.completed != null && job.progress?.total != null}
          ({job.progress.completed}/{job.progress.total})
        {/if}
      </span>
    </div>
  {:else if job.progress?.stage}
    <span class="muted">{job.progress.stage}</span>
  {:else}
    <span class="muted">—</span>
  {/if}
  {#if job.progress?.loss != null || job.progress?.message}
    <div class="muted">
      {#if job.progress?.loss != null}
        loss {job.progress.loss.toFixed(4)}
      {/if}
      {#if job.progress?.loss != null && job.progress?.message} · {/if}
      {#if job.progress?.message}
        {job.progress.message}
      {/if}
    </div>
  {/if}
{/snippet}

<section class="panel" aria-label="Distillation jobs">
  {#if loading && jobs.length === 0}
    <p class="muted">Loading distillation jobs…</p>
  {:else if jobs.length === 0}
    <p class="muted">
      No distillation jobs yet. Use <strong>Capture &amp; New Job</strong> or run
      <code>mesh-distill job plan</code>.
    </p>
  {:else}
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Job</th>
            <th>Model &amp; Recipe</th>
            <th>Phase</th>
            <th>Progress</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {#each jobs as job (job.id)}
            <tr class={selectedJobId === job.id ? "selected" : ""}>
              <td>
                <button
                  type="button"
                  class="link"
                  aria-expanded={selectedJobId === job.id}
                  onclick={() => onSelectJob(job.id)}
                >
                  {job.id}
                </button>
                {#if job.last_detail}
                  <div class="detail">{job.last_detail}</div>
                {/if}
                {#if job.preempt_count > 0}
                  <div class="detail">Preempted {job.preempt_count}×</div>
                {/if}
              </td>
              <td>
                <div>{job.spec.base_model}</div>
                <div class="muted">
                  {effectiveRecipe(job.spec)} · {job.spec.quant_type}
                </div>
              </td>
              <td>
                <span class="pill {phaseTone(job.phase)}">{phaseLabel(job.phase)}</span>
              </td>
              <td>
                {@render progressCell(job, progressPct(job.progress))}
              </td>
              <td class="row-actions">
                {#if canRunJob(job.phase)}
                  <button
                    type="button"
                    class="btn primary"
                    disabled={busyOp !== null}
                    onclick={() => onRunJob(job.id)}
                  >
                    {job.phase === "preempted" ? "Resume" : "Run"}
                  </button>
                {/if}
                {#if canCancelJob(job.phase)}
                  <button
                    type="button"
                    class="btn"
                    disabled={busyOp !== null}
                    onclick={() => onCancelJob(job.id)}
                  >
                    Cancel
                  </button>
                {/if}
                {#if canPromoteJob(job.phase)}
                  <button
                    type="button"
                    class="btn primary"
                    disabled={busyOp !== null}
                    onclick={() => onPromoteJob(job.id)}
                  >
                    Promote
                  </button>
                {/if}
                <button
                  type="button"
                  class="btn"
                  onclick={() => onSelectJob(job.id)}
                >
                  {selectedJobId === job.id ? "Hide Logs" : "Logs"}
                </button>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  {/if}
</section>

{#if selectedJob}
  <section class="panel" aria-label="Job logs for {selectedJob.id}">
    <div class="panel-hdr">
      <div>
        <h3>Logs · {selectedJob.id}</h3>
        {#if jobLogs?.worker_log_path}
          <p class="muted"><code>{jobLogs.worker_log_path}</code></p>
        {/if}
      </div>
      <button type="button" class="btn" onclick={() => onSelectJob(selectedJob.id)}>Close</button>
    </div>

    {#if jobLogs && jobLogs.worker_log_tail.length > 0}
      <pre class="logs">{jobLogs.worker_log_tail.join("\n")}</pre>
    {:else}
      <p class="muted">No worker log lines recorded yet.</p>
    {/if}

    {#if jobLogs && jobLogs.eval_server_log_tail.length > 0}
      <h4>Eval Server Log</h4>
      <pre class="logs">{jobLogs.eval_server_log_tail.join("\n")}</pre>
    {/if}
  </section>
{/if}

<style>
  .panel {
    background: var(--md-panel-strong);
    border: 1px solid var(--md-border);
    border-radius: var(--md-radius-lg);
    display: grid;
    gap: 10px;
    padding: 14px 16px;
  }
  .panel-hdr {
    align-items: flex-start;
    display: flex;
    gap: 12px;
    justify-content: space-between;
  }
  .panel-hdr h3,
  .panel h4 {
    font-size: 1rem;
    margin: 0;
  }
  .muted,
  .detail {
    color: var(--md-muted);
    font-size: 0.85rem;
    margin: 0;
  }
  .detail {
    font-size: 0.78rem;
    margin-top: 2px;
  }
  .table-wrap {
    overflow-x: auto;
  }
  table {
    border-collapse: collapse;
    font-size: 0.9rem;
    width: 100%;
  }
  th,
  td {
    border-bottom: 1px solid var(--md-border-soft);
    padding: 10px;
    text-align: left;
    vertical-align: top;
  }
  th {
    color: var(--md-muted);
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.03em;
    text-transform: uppercase;
  }
  tr.selected {
    background: var(--md-panel);
  }
  .link {
    background: none;
    border: none;
    border-radius: var(--md-radius);
    color: var(--md-accent);
    cursor: pointer;
    font: inherit;
    font-weight: 600;
    padding: 0;
  }
  .link:focus-visible,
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
    white-space: nowrap;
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
  .prog {
    display: grid;
    font-size: 0.78rem;
    gap: 4px;
    min-width: 140px;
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
  .logs {
    background: var(--md-bg);
    border: 1px solid var(--md-border-soft);
    border-radius: var(--md-radius);
    font-size: 0.85rem;
    margin: 0;
    max-height: 280px;
    overflow: auto;
    padding: 10px 12px;
    white-space: pre-wrap;
  }
</style>
