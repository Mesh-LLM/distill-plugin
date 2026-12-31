<script lang="ts">
  import type { MeshPluginUiHost, PluginWebUiConfigSectionRaw } from "./host-contract";
  import { errorMessage } from "./lib/api";
  import { themeStyleVars } from "./lib/theme";

  let {
    host,
    section,
  }: {
    host: MeshPluginUiHost;
    section: PluginWebUiConfigSectionRaw;
  } = $props();

  let savedSettings = $state.raw<Readonly<Record<string, unknown>> | null>(null);
  const settings = $derived(savedSettings ?? host.config.visible.settings ?? {});
  let preempt = $derived(Boolean(settings.preempt_on_inference ?? true));
  let autoResume = $derived(Number(settings.auto_resume_idle_secs ?? 0));
  let maxTemp = $derived(Number(settings.max_temp_celsius ?? 0));
  let minDisk = $derived(Number(settings.min_free_disk_gib ?? 0));
  let maxPower = $derived(Number(settings.max_power_mw ?? 0));
  let maxWall = $derived(Number(settings.max_wall_secs ?? 0));
  let saving = $state<string | null>(null);

  async function saveSetting(key: string, value: unknown): Promise<void> {
    saving = key;
    try {
      const updated = await host.config.requestMutation({
        plugin: host.plugin.name,
        settings: { [key]: value },
      });
      savedSettings = updated?.settings ?? { ...settings, [key]: value };
      host.notifications.show({
        title: "Guardrail updated",
        description: `${key} = ${String(value)}`,
        tone: "success",
      });
    } catch (err: unknown) {
      // Re-assigning savedSettings to a fresh copy resets writable $derived fields back to baseline.
      savedSettings = { ...settings };
      host.notifications.show({
        title: "Failed updating guardrail",
        description: errorMessage(err),
        tone: "error",
      });
    } finally {
      saving = null;
    }
  }
</script>

<section class="guardrails" style={themeStyleVars(host.appearance)}>
  <header class="hdr">
    <h3>{section.title}</h3>
    <p class="sub">
      Admission and preemption bounds enforced before any isolated training worker starts.
    </p>
  </header>

  <div class="grid">
    <label class="field toggle">
      <input
        type="checkbox"
        bind:checked={preempt}
        disabled={saving === "preempt_on_inference"}
        onchange={() => saveSetting("preempt_on_inference", preempt)}
      />
      <span>Preempt active training immediately when local inference starts</span>
    </label>

    <div class="field">
      <label for="md-auto-resume">Auto-resume idle cooldown (s, 0 disables)</label>
      <div class="row">
        <input id="md-auto-resume" type="number" min="0" bind:value={autoResume} />
        <button
          type="button"
          disabled={saving === "auto_resume_idle_secs"}
          onclick={() => saveSetting("auto_resume_idle_secs", autoResume)}
        >
          Save
        </button>
      </div>
    </div>

    <div class="field">
      <label for="md-max-temp">Max GPU/SoC temp (°C, 0 or 40–110)</label>
      <div class="row">
        <input id="md-max-temp" type="number" min="0" max="110" bind:value={maxTemp} />
        <button
          type="button"
          disabled={saving === "max_temp_celsius"}
          onclick={() => saveSetting("max_temp_celsius", maxTemp)}
        >
          Save
        </button>
      </div>
    </div>

    <div class="field">
      <label for="md-min-disk">Min free disk headroom (GiB, 0 disables)</label>
      <div class="row">
        <input id="md-min-disk" type="number" min="0" max="10000" bind:value={minDisk} />
        <button
          type="button"
          disabled={saving === "min_free_disk_gib"}
          onclick={() => saveSetting("min_free_disk_gib", minDisk)}
        >
          Save
        </button>
      </div>
    </div>

    <div class="field">
      <label for="md-max-power">Max Jetson INA3221 power (mW, 0 disables)</label>
      <div class="row">
        <input id="md-max-power" type="number" min="0" max="1000000" bind:value={maxPower} />
        <button
          type="button"
          disabled={saving === "max_power_mw"}
          onclick={() => saveSetting("max_power_mw", maxPower)}
        >
          Save
        </button>
      </div>
    </div>

    <div class="field">
      <label for="md-max-wall">Max wall time per job (s, 0 or 60–604800)</label>
      <div class="row">
        <input id="md-max-wall" type="number" min="0" max="604800" bind:value={maxWall} />
        <button
          type="button"
          disabled={saving === "max_wall_secs"}
          onclick={() => saveSetting("max_wall_secs", maxWall)}
        >
          Save
        </button>
      </div>
    </div>
  </div>
</section>

<style>
  .guardrails {
    background: var(--md-panel-strong);
    border: 1px solid var(--md-border);
    border-radius: var(--md-radius-lg);
    color: var(--md-fg);
    display: grid;
    gap: 12px;
    padding: 14px 16px;
  }
  .hdr h3 {
    font-size: 1rem;
    font-weight: 600;
    margin: 0 0 4px;
  }
  .sub {
    color: var(--md-muted);
    font-size: 0.85rem;
    margin: 0;
  }
  .grid {
    display: grid;
    gap: 12px;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  }
  .field {
    display: grid;
    font-size: 0.85rem;
    gap: 6px;
  }
  .toggle {
    align-items: center;
    display: flex;
    gap: 8px;
    grid-column: 1 / -1;
  }
  .row {
    display: flex;
    gap: 8px;
  }
  input[type="number"] {
    background: var(--md-panel);
    border: 1px solid var(--md-border);
    border-radius: var(--md-radius);
    color: var(--md-fg);
    flex: 1;
    font: inherit;
    min-width: 0;
    padding: 6px 10px;
  }
  button {
    background: var(--md-panel);
    border: 1px solid var(--md-border);
    border-radius: var(--md-radius);
    color: var(--md-fg);
    cursor: pointer;
    font: inherit;
    padding: 6px 12px;
  }
  input:focus-visible,
  button:focus-visible {
    outline: 2px solid var(--md-accent);
    outline-offset: 2px;
  }
  button:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
</style>
