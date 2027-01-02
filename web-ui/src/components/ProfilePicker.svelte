<script lang="ts">
  import type { DistillProfileConfig } from "../lib/api";
  import { findProfile, isBuiltinOverridden, profileSummaryLine } from "../lib/profiles";

  let {
    profiles,
    selected,
    autoMode = true,
    recommended,
    customized,
    recommendationReason,
    onSelect,
    onSelectAuto,
  }: {
    profiles: readonly DistillProfileConfig[];
    selected: string;
    autoMode?: boolean;
    recommended: string;
    customized: boolean;
    recommendationReason: string;
    onSelect: (id: string) => void;
    onSelectAuto?: () => void;
  } = $props();

  type FilterTab = "all" | "builtin" | "custom";

  let open = $state(false);
  let searchQuery = $state("");
  let filterTab = $state<FilterTab>("all");
  let browseButton = $state<HTMLButtonElement | undefined>(undefined);

  const activeProfile = $derived(findProfile(profiles, selected));
  const recommendedProfile = $derived(findProfile(profiles, recommended));
  const builtinCount = $derived(profiles.filter((p) => p.builtin).length);
  const customCount = $derived(profiles.length - builtinCount);

  const filteredProfiles = $derived.by(() => {
    const q = searchQuery.trim().toLowerCase();
    return profiles.filter((item) => {
      if (filterTab === "builtin" && !item.builtin) return false;
      if (filterTab === "custom" && item.builtin) return false;
      if (!q) return true;
      return (
        item.id.toLowerCase().includes(q) ||
        item.label.toLowerCase().includes(q) ||
        item.hardware_hint.toLowerCase().includes(q) ||
        item.base_model.toLowerCase().includes(q) ||
        item.recipe.toLowerCase().includes(q)
      );
    });
  });

  const showAutoRow = $derived.by(() => {
    if (!onSelectAuto || filterTab === "custom") return false;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      "auto".includes(q) ||
      "hardware".includes(q) ||
      recommendedProfile.label.toLowerCase().includes(q) ||
      recommendedProfile.id.toLowerCase().includes(q)
    );
  });

  const radioOptionIds = $derived.by(() => {
    const ids: string[] = [];
    if (showAutoRow) ids.push("__auto__");
    for (const item of filteredProfiles) ids.push(item.id);
    return ids;
  });

  const activeRadioId = $derived(autoMode && showAutoRow ? "__auto__" : activeProfile.id);
  const tabStopOptionId = $derived(
    radioOptionIds.includes(activeRadioId) ? activeRadioId : (radioOptionIds[0] ?? ""),
  );

  function closeBrowserAndRestoreFocus(): void {
    open = false;
    browseButton?.focus();
  }

  function selectOptionById(optionId: string, closeDrawer: boolean): void {
    if (optionId === "__auto__") {
      onSelectAuto?.();
    } else {
      onSelect(optionId);
    }
    if (closeDrawer) {
      closeBrowserAndRestoreFocus();
    }
  }

  function handleKeydown(event: KeyboardEvent & { currentTarget: HTMLElement }): void {
    if (event.key === "Escape") {
      event.preventDefault();
      closeBrowserAndRestoreFocus();
      return;
    }
    const len = radioOptionIds.length;
    if (len === 0) return;
    const idx = Math.max(0, radioOptionIds.indexOf(tabStopOptionId));
    let next = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (idx + 1) % len;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (idx - 1 + len) % len;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = len - 1;
    if (next < 0) return;
    event.preventDefault();
    const targetId = radioOptionIds[next];
    if (!targetId) return;
    selectOptionById(targetId, false);
    const radios = event.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]');
    radios[next]?.focus();
  }

  function clearFilters(): void {
    searchQuery = "";
    filterTab = "all";
  }
</script>

<div class="picker">
  <div class="picker-hdr">
    <span class="picker-title">Hardware Profile</span>
    <span class="picker-hint">{recommendationReason}</span>
  </div>

  <div class="active-card" aria-label="Selected hardware profile summary">
    <div class="active-main">
      <div class="card-top">
        <span class="card-label">
          {#if autoMode}
            Auto → {activeProfile.label}
          {:else}
            {activeProfile.label}
          {/if}
        </span>
        <div class="badges">
          {#if autoMode}
            <span class="pill good">Auto</span>
          {:else if recommended === activeProfile.id}
            <span class="pill good">Recommended</span>
          {/if}
          {#if !activeProfile.builtin}
            <span class="pill">Custom</span>
          {:else if isBuiltinOverridden(activeProfile)}
            <span class="pill">Edited</span>
          {/if}
          {#if customized}
            <span class="pill warn">Unsaved</span>
          {/if}
        </div>
      </div>
      {#if activeProfile.hardware_hint}
        <span class="card-hw">{activeProfile.hardware_hint}</span>
      {/if}
      <span class="card-summary">{profileSummaryLine(activeProfile)}</span>
    </div>
    <div class="active-actions">
      {#if !autoMode && onSelectAuto}
        <button type="button" class="btn" onclick={() => onSelectAuto()}>Use Auto</button>
      {/if}
      <button
        type="button"
        class="btn"
        bind:this={browseButton}
        aria-expanded={open}
        aria-controls="md-profile-browser"
        onclick={() => (open = !open)}
      >
        {open ? "Hide Profiles" : `Browse Profiles (${profiles.length})`}
      </button>
    </div>
  </div>

  {#if open}
    <div id="md-profile-browser" class="browser">
      <div class="browser-toolbar">
        <input
          type="search"
          class="search-input"
          aria-label="Filter hardware profiles"
          placeholder="Search profiles, models, or hardware…"
          bind:value={searchQuery}
        />
        <div class="filter-pills" role="group" aria-label="Profile category filter">
          <button
            type="button"
            class={["filter-btn", filterTab === "all" && "active"]}
            aria-pressed={filterTab === "all"}
            onclick={() => (filterTab = "all")}
          >
            All ({profiles.length})
          </button>
          <button
            type="button"
            class={["filter-btn", filterTab === "builtin" && "active"]}
            aria-pressed={filterTab === "builtin"}
            onclick={() => (filterTab = "builtin")}
          >
            Built-in ({builtinCount})
          </button>
          <button
            type="button"
            class={["filter-btn", filterTab === "custom" && "active"]}
            aria-pressed={filterTab === "custom"}
            onclick={() => (filterTab = "custom")}
          >
            Custom ({customCount})
          </button>
        </div>
      </div>

      {#if radioOptionIds.length === 0}
        <div class="empty-state">
          <span class="card-hw">
            {#if filterTab === "custom" && customCount === 0}
              No custom profiles saved yet. Use "Save as New Profile…" below to add one.
            {:else}
              No profiles match "{searchQuery.trim()}".
            {/if}
          </span>
          <button type="button" class="btn" onclick={clearFilters}>Show all profiles</button>
        </div>
      {:else}
        <div
          class="profile-list"
          role="radiogroup"
          aria-label="Hardware training profile"
          tabindex="-1"
          onkeydown={handleKeydown}
        >
          {#if showAutoRow}
            <button
              type="button"
              role="radio"
              tabindex={tabStopOptionId === "__auto__" ? 0 : -1}
              class={["row", autoMode && "selected"]}
              aria-checked={autoMode}
              onclick={() => selectOptionById("__auto__", true)}
            >
              <div class="card-top">
                <span class="card-label">Auto (Hardware-Detected)</span>
                <div class="badges">
                  <span class="pill good">→ {recommendedProfile.label}</span>
                </div>
              </div>
              <span class="card-hw">{recommendationReason}</span>
            </button>
          {/if}

          {#each filteredProfiles as item (item.id)}
            <button
              type="button"
              role="radio"
              tabindex={tabStopOptionId === item.id ? 0 : -1}
              class={["row", !autoMode && selected === item.id && "selected"]}
              aria-checked={!autoMode && selected === item.id}
              onclick={() => selectOptionById(item.id, true)}
            >
              <div class="card-top">
                <div class="row-title">
                  <span class="card-label">{item.label}</span>
                  <code class="row-id">{item.id}</code>
                </div>
                <div class="badges">
                  {#if recommended === item.id}
                    <span class="pill good">Recommended</span>
                  {/if}
                  {#if !item.builtin}
                    <span class="pill">Custom</span>
                  {:else if isBuiltinOverridden(item)}
                    <span class="pill">Edited</span>
                  {/if}
                  {#if !autoMode && selected === item.id && customized}
                    <span class="pill warn">Unsaved</span>
                  {/if}
                </div>
              </div>
              <div class="row-meta">
                {#if item.hardware_hint}
                  <span class="card-hw">{item.hardware_hint}</span>
                {/if}
                <span class="card-summary">{profileSummaryLine(item)}</span>
              </div>
            </button>
          {/each}
        </div>
      {/if}
    </div>
  {/if}
</div>

<style>
  .picker {
    display: grid;
    gap: 8px;
  }
  .picker-hdr {
    align-items: baseline;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    justify-content: space-between;
  }
  .picker-title {
    color: var(--md-fg);
    font-size: 0.85rem;
    font-weight: 600;
  }
  .picker-hint {
    color: var(--md-muted);
    font-size: 0.78rem;
  }
  .active-card {
    align-items: center;
    background: var(--md-panel);
    border: 1px solid var(--md-accent);
    border-radius: var(--md-radius-lg);
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: space-between;
    padding: 10px 12px;
  }
  .active-main {
    display: grid;
    flex: 1 1 260px;
    gap: 3px;
    min-width: 0;
  }
  .active-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .browser {
    background: var(--md-panel);
    border: 1px solid var(--md-border);
    border-radius: var(--md-radius-lg);
    display: grid;
    gap: 8px;
    padding: 10px;
  }
  .browser-toolbar {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    justify-content: space-between;
  }
  .search-input {
    background: var(--md-panel-strong);
    border: 1px solid var(--md-border);
    border-radius: var(--md-radius);
    color: var(--md-fg);
    flex: 1 1 200px;
    font: inherit;
    font-size: 0.85rem;
    min-width: 0;
    padding: 6px 10px;
  }
  .filter-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .filter-btn {
    background: var(--md-panel-strong);
    border: 1px solid var(--md-border-soft);
    border-radius: 999px;
    color: var(--md-muted);
    cursor: pointer;
    font: inherit;
    font-size: 0.78rem;
    padding: 4px 10px;
  }
  .filter-btn.active {
    border-color: var(--md-accent);
    color: var(--md-fg);
    font-weight: 600;
  }
  .profile-list {
    display: grid;
    gap: 6px;
    max-height: 290px;
    overflow-y: auto;
    padding-right: 2px;
  }
  .row {
    background: var(--md-panel-strong);
    border: 1px solid var(--md-border-soft);
    border-radius: var(--md-radius);
    color: var(--md-fg);
    cursor: pointer;
    display: grid;
    font: inherit;
    gap: 3px;
    padding: 8px 10px;
    text-align: left;
  }
  .row.selected {
    background: var(--md-panel);
    border-color: var(--md-accent);
  }
  .row:focus-visible,
  .btn:focus-visible,
  .filter-btn:focus-visible,
  .search-input:focus-visible {
    outline: 2px solid var(--md-accent);
    outline-offset: 2px;
  }
  .card-top {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    justify-content: space-between;
  }
  .row-title {
    align-items: baseline;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .row-id {
    color: var(--md-muted);
    font-size: 0.78rem;
  }
  .row-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 12px;
    justify-content: space-between;
  }
  .card-label {
    font-size: 0.9rem;
    font-weight: 600;
  }
  .badges {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }
  .card-hw {
    color: var(--md-muted);
    font-size: 0.78rem;
  }
  .card-summary {
    color: var(--md-fg);
    font-size: 0.78rem;
  }
  .empty-state {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    justify-content: space-between;
    padding: 6px 2px;
  }
  .btn {
    background: var(--md-panel-strong);
    border: 1px solid var(--md-border);
    border-radius: var(--md-radius);
    color: var(--md-fg);
    cursor: pointer;
    font: inherit;
    font-size: 0.85rem;
    padding: 5px 10px;
  }
  .pill {
    border: 1px solid var(--md-border);
    border-radius: 999px;
    display: inline-block;
    font-size: 0.78rem;
    font-weight: 600;
    padding: 1px 8px;
  }
  .pill.good {
    border-color: var(--md-good);
    color: var(--md-good);
  }
  .pill.warn {
    border-color: var(--md-warn);
    color: var(--md-warn);
  }
</style>
