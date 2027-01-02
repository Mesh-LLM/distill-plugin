<script lang="ts">
  export type JobLossSeries = {
    readonly jobId: string;
    readonly recipe: string;
    readonly points: readonly number[];
    readonly error?: string | null;
  };

  let {
    series,
    onClear,
  }: {
    series: readonly JobLossSeries[];
    onClear?: () => void;
  } = $props();

  const width = 420;
  const height = 104;
  const pad = 10;

  const palette = [
    { stroke: "var(--md-accent)", dash: "" },
    { stroke: "var(--md-good)", dash: "6 3" },
    { stroke: "var(--md-warn)", dash: "2 3" },
    { stroke: "var(--md-bad)", dash: "8 3 2 3" },
  ] as const;

  const chart = $derived.by(() => {
    const valid = series.filter((s) => s.points.length > 0);
    if (valid.length === 0) return null;
    const allValues = valid.flatMap((s) => s.points);
    const min = Math.min(...allValues);
    const max = Math.max(...allValues);
    const span = max - min || 1;
    const lines = valid.map((item, idx) => {
      const style = palette[idx % palette.length]!;
      const coords = item.points.map((v, i) => {
        const x =
          item.points.length === 1
            ? width / 2
            : pad + (i / (item.points.length - 1)) * (width - pad * 2);
        const y = height - pad - ((v - min) / span) * (height - pad * 2);
        return { x, y, pair: `${x.toFixed(1)},${y.toFixed(1)}` };
      });
      return {
        jobId: item.jobId,
        recipe: item.recipe,
        count: item.points.length,
        first: item.points[0]!,
        last: item.points[item.points.length - 1]!,
        min: Math.min(...item.points),
        stroke: style.stroke,
        dash: style.dash,
        polyline: coords.map((c) => c.pair).join(" "),
        singlePoint: coords.length === 1 ? coords[0]! : null,
      };
    });
    return { min, max, lines };
  });

  const unavailableSeries = $derived(series.filter((s) => s.points.length === 0));
</script>

{#if chart || unavailableSeries.length > 0}
  <section class="compare-card" aria-label="Multi-run loss comparison">
    <div class="compare-head">
      <div>
        <h4>Multi-Run Loss Overlay ({chart ? chart.lines.length : 0} runs)</h4>
        {#if chart}
          <span class="muted">
            Shared Y scale: {chart.min.toFixed(4)} – {chart.max.toFixed(4)} (normalized step progress)
          </span>
        {:else}
          <span class="muted">No numeric loss points loaded for the selected job(s).</span>
        {/if}
      </div>
      {#if onClear}
        <button type="button" class="btn" onclick={onClear}>Clear Comparison</button>
      {/if}
    </div>

    {#if chart}
      <svg
        class="compare-svg"
        viewBox="0 0 {width} {height}"
        preserveAspectRatio="none"
        role="img"
        aria-label="Overlaid training loss curves for {chart.lines.map((l) => l.jobId).join(', ')}"
      >
        {#each chart.lines as line (line.jobId)}
          {#if line.singlePoint}
            <circle
              cx={line.singlePoint.x.toFixed(1)}
              cy={line.singlePoint.y.toFixed(1)}
              r="3.5"
              fill={line.stroke}
            />
          {:else}
            <polyline
              points={line.polyline}
              fill="none"
              stroke={line.stroke}
              stroke-width="2"
              stroke-dasharray={line.dash || undefined}
              vector-effect="non-scaling-stroke"
            />
          {/if}
        {/each}
      </svg>

      <ul class="legend">
        {#each chart.lines as line (line.jobId)}
          <li>
            <span class="swatch" style:background={line.stroke}></span>
            <code>{line.jobId}</code>
            <span class="muted">({line.recipe} · {line.count} pts)</span>
            <span class="nums">
              {line.first.toFixed(4)} → <strong>{line.last.toFixed(4)}</strong> (min
              {line.min.toFixed(4)})
            </span>
          </li>
        {/each}
      </ul>
    {/if}

    {#if unavailableSeries.length > 0}
      <ul class="legend">
        {#each unavailableSeries as item (item.jobId)}
          <li>
            <code>{item.jobId}</code>
            <span class="muted">({item.recipe})</span>
            <span class={item.error ? "err" : "muted"}>
              {item.error ?? "No logged loss points yet"}
            </span>
          </li>
        {/each}
      </ul>
    {/if}
  </section>
{/if}

<style>
  .compare-card {
    background: var(--md-panel-strong);
    border: 1px solid var(--md-border);
    border-radius: var(--md-radius-lg);
    display: grid;
    gap: 10px;
    padding: 14px 16px;
  }
  .compare-head {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: space-between;
  }
  .compare-head h4 {
    font-size: 1rem;
    margin: 0 0 2px;
  }
  .muted {
    color: var(--md-muted);
    font-size: 0.85rem;
  }
  .err {
    color: var(--md-bad);
    font-size: 0.85rem;
  }
  .compare-svg {
    background: var(--md-panel);
    border: 1px solid var(--md-border-soft);
    border-radius: var(--md-radius);
    display: block;
    height: 104px;
    width: 100%;
  }
  .legend {
    display: grid;
    gap: 6px;
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .legend li {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    font-size: 0.85rem;
    gap: 8px;
  }
  .swatch {
    border-radius: 999px;
    display: inline-block;
    height: 8px;
    width: 18px;
  }
  .nums {
    color: var(--md-muted);
    margin-left: auto;
  }
  .nums strong {
    color: var(--md-fg);
  }
  .btn {
    background: var(--md-panel);
    border: 1px solid var(--md-border);
    border-radius: var(--md-radius);
    color: var(--md-fg);
    cursor: pointer;
    font: inherit;
    font-size: 0.85rem;
    padding: 5px 10px;
  }
</style>
