<script lang="ts">
  import { formatBytes, type PromotedSlotStatus } from "../lib/api";

  let {
    slot,
    busyOp,
    onRollback,
  }: {
    slot: PromotedSlotStatus | null;
    busyOp: string | null;
    onRollback: () => void;
  } = $props();
</script>

<section class="panel" aria-label="Promoted model slot">
  <div class="panel-hdr">
    <div>
      <h3>Promoted Model Slot</h3>
      {#if slot?.slot_dir}
        <p class="muted"><code>{slot.slot_dir}</code></p>
      {/if}
    </div>
    {#if slot?.rollback_available}
      <button type="button" class="btn" disabled={busyOp !== null} onclick={onRollback}>
        Rollback to Previous
      </button>
    {/if}
  </div>

  {#if slot?.has_active}
    <dl class="kv">
      <dt>Active GGUF</dt>
      <dd class="inline-meta">
        <code>{slot.active_gguf ?? "—"}</code>
        {#if slot.active_file_exists}
          <span class="pill good">Present</span>
        {:else}
          <span class="pill bad">Missing on Disk</span>
        {/if}
      </dd>

      <dt>Size</dt>
      <dd>{formatBytes(slot.active_file_bytes)}</dd>

      <dt>SHA-256</dt>
      <dd class="inline-meta">
        <code>{slot.active_sha256 ?? "—"}</code>
        {#if slot.active_sha256_verified === true}
          <span class="pill good">Verified</span>
        {:else if slot.active_sha256_verified === false}
          <span class="pill bad">Digest Mismatch</span>
        {:else}
          <span class="pill">Unchecked</span>
        {/if}
      </dd>

      <dt>Rollback Target</dt>
      <dd>
        {#if slot.previous_gguf}
          <code>{slot.previous_gguf}</code>
          {#if !slot.rollback_available}
            <span class="muted"> (file not on disk)</span>
          {/if}
        {:else}
          <span class="muted">None recorded</span>
        {/if}
      </dd>
    </dl>
  {:else}
    <p class="muted">
      No promoted model in <code>{slot?.slot_dir ?? "default slot"}</code> yet. Promote a verified
      job that passes the Go/No-Go gate to activate it here.
    </p>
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
    gap: 12px;
    justify-content: space-between;
  }
  .panel-hdr h3 {
    font-size: 1rem;
    margin: 0 0 2px;
  }
  .muted {
    color: var(--md-muted);
    font-size: 0.85rem;
    margin: 0;
  }
  .kv {
    display: grid;
    gap: 10px 16px;
    grid-template-columns: minmax(120px, auto) 1fr;
    margin: 0;
  }
  .kv dt {
    color: var(--md-muted);
    font-size: 0.85rem;
    font-weight: 600;
  }
  .kv dd {
    font-size: 0.9rem;
    margin: 0;
    word-break: break-all;
  }
  .inline-meta {
    align-items: center;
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
  .btn:focus-visible {
    outline: 2px solid var(--md-accent);
    outline-offset: 2px;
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
  .pill.bad {
    border-color: var(--md-bad);
    color: var(--md-bad);
  }
</style>
