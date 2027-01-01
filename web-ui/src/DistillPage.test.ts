import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/svelte";
import { afterEach, describe, expect, it, vi } from "vitest";
import rustContracts from "../tests/fixtures/rust-contracts.json";
import type { MeshPluginUiHost, PluginWebUiPageRaw } from "./host-contract";
import DistillPage from "./DistillPage.svelte";

type ToolCallRecord = { readonly tool: string; readonly args: Record<string, unknown> };

function makeMockHost(overrides: {
  status?: unknown;
  check?: unknown;
  list_jobs?: unknown;
  job_logs?: unknown;
  slot_status?: unknown;
  capture_inspect?: unknown;
  capture_prune?: unknown;
  compare?: unknown;
  grade?: unknown;
  distill?: unknown;
  ingest_dataset?: unknown;
  verify_bundle?: unknown;
  export_plan?: unknown;
} = {}): { host: MeshPluginUiHost; calls: ToolCallRecord[]; toasts: unknown[] } {
  const calls: ToolCallRecord[] = [];
  const toasts: unknown[] = [];

  const responses: Record<string, unknown> = {
    status: overrides.status ?? rustContracts.status,
    check: overrides.check ?? rustContracts.check,
    list_jobs: overrides.list_jobs ?? rustContracts.list_jobs,
    job_logs: overrides.job_logs ?? rustContracts.job_logs,
    slot_status: overrides.slot_status ?? rustContracts.slot_status_active,
    capture_inspect: overrides.capture_inspect ?? rustContracts.capture_inspect,
    capture_prune: overrides.capture_prune ?? rustContracts.capture_prune,
    compare: overrides.compare ?? rustContracts.compare,
    grade: overrides.grade ?? rustContracts.grade,
    distill: overrides.distill ?? rustContracts.distill_dry_run,
    ingest_dataset: overrides.ingest_dataset ?? rustContracts.ingest_dataset,
    verify_bundle: overrides.verify_bundle ?? rustContracts.verify_bundle,
    export_plan: overrides.export_plan ?? rustContracts.export_plan,
    prepare: { train_sft_count: 42 },
    plan_job: rustContracts.list_jobs.jobs[0],
    run_job: rustContracts.list_jobs.jobs[1],
    cancel_job: { ...rustContracts.list_jobs.jobs[1], phase: "cancelled" },
    delete_job: rustContracts.delete_job,
    promote_job: { slot: rustContracts.slot_status_active },
    rollback: rustContracts.slot_status_active,
  };

  const host: MeshPluginUiHost = {
    plugin: { name: "mesh-distill" },
    page: { id: "jobs", label: "Distillation", route: "jobs" },
    appearance: {
      theme: "dark",
      accent: "blue",
      density: "normal",
      panelStyle: "soft",
      tokens: {
        background: "#0f1115",
        foreground: "#eef2f6",
        panel: "#141820",
        panelStrong: "#1c222d",
        border: "#2c3445",
        borderSoft: "#222936",
        accent: "#3b82f6",
        accentInk: "#ffffff",
        good: "#22c55e",
        warn: "#f59e0b",
        bad: "#ef4444",
        radius: "8px",
        radiusLarge: "12px",
      },
    },
    network: {
      fetchPlugin: vi.fn(),
      json: vi.fn(async (path: string, init?: RequestInit) => {
        const tool = path.replace(/^tools\//, "");
        const args = init?.body ? (JSON.parse(String(init.body)) as Record<string, unknown>) : {};
        calls.push({ tool, args });
        if (!(tool in responses)) {
          throw new Error(`Unexpected tool: ${tool}`);
        }
        return responses[tool];
      }),
    },
    config: {
      visible: { plugin: "mesh-distill", settings: {} },
      requestMutation: vi.fn(),
    },
    navigation: {
      navigateTo: vi.fn(),
      openPluginPage: vi.fn(),
    },
    notifications: {
      show: vi.fn((toast) => {
        toasts.push(toast);
      }),
    },
    state: {
      getSnapshot: () => ({}),
      update: (patch) => patch,
      subscribe: () => () => undefined,
    },
  };

  return { host, calls, toasts };
}

const PAGE: PluginWebUiPageRaw = {
  id: "jobs",
  label: "Distillation",
  route: "jobs",
  host_header: false,
};

afterEach(() => {
  cleanup();
});

describe("DistillPage", () => {
  it("renders jobs, inspector sparkline, log filter, and bundle verification", async () => {
    const { host, calls } = makeMockHost();
    render(DistillPage, { props: { host, page: PAGE } });

    await waitFor(() => {
      expect(screen.getByText("NVIDIA GeForce RTX 4090")).toBeInTheDocument();
    });

    expect(screen.getByText("Idle GPU")).toBeInTheDocument();
    expect(screen.getByText("Worker Ready")).toBeInTheDocument();
    expect(screen.queryByText("Setup Checklist")).not.toBeInTheDocument();

    // Open inspector for running job -> sparkline + logs + filter
    await fireEvent.click(screen.getByRole("button", { name: "job-sft-running" }));
    await waitFor(() => {
      expect(screen.getByText(/Worker Loss \(3 pts\)/)).toBeInTheDocument();
    });
    expect(screen.getByText(/step 36\/120 loss=0\.4120/)).toBeInTheDocument();
    expect(screen.getByText(/eval server ready on 127\.0\.0\.1:19401/)).toBeInTheDocument();

    // Filter logs
    await fireEvent.input(screen.getByLabelText("Filter logs"), { target: { value: "step 24" } });
    expect(screen.getByText(/step 24\/120 loss=0\.6140/)).toBeInTheDocument();
    expect(screen.queryByText(/step 12\/120/)).not.toBeInTheDocument();

    // Switch to succeeded job and verify bundle integrity
    await fireEvent.click(screen.getByRole("button", { name: "job-succeeded" }));
    await fireEvent.click(screen.getByRole("button", { name: "Verify Bundle" }));
    await waitFor(() => {
      expect(screen.getByText("VERIFIED")).toBeInTheDocument();
    });
    expect(screen.getByText("Q4_K_M SHA-256 and GGUF header verified")).toBeInTheDocument();
    expect(
      calls.some((c) => c.tool === "verify_bundle" && c.args.path === "staging/job-succeeded"),
    ).toBe(true);
  });

  it("supports two-click delete confirmation, smart Promote drawer, and inline feedback banner", async () => {
    const { host, calls } = makeMockHost();
    render(DistillPage, { props: { host, page: PAGE } });

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "job-planned" })).toBeInTheDocument();
    });

    // Clicking Promote on a succeeded job without post_train.promote opens the report form.
    await fireEvent.click(screen.getByRole("button", { name: "Promote" }));
    await waitFor(() => {
      expect(screen.getByText("Promote Job with Go/No-Go Reports")).toBeInTheDocument();
    });
    expect(calls.some((c) => c.tool === "promote_job")).toBe(false);

    // Non-running jobs expose Delete -> Confirm Delete (running_sft has no Delete button).
    const deleteButtons = screen.getAllByRole("button", { name: "Delete" });
    expect(deleteButtons).toHaveLength(2);
    await fireEvent.click(deleteButtons[0]!);
    await fireEvent.click(screen.getByRole("button", { name: "Confirm Delete" }));

    await waitFor(() => {
      expect(calls.some((c) => c.tool === "delete_job" && c.args.job_id === "job-planned")).toBe(
        true,
      );
    });
    expect(screen.getByText("Job deleted")).toBeInTheDocument();
  });

  it("shows SetupChecklist when observation is not_granted or worker deps are missing", async () => {
    const missingCheck = {
      ...rustContracts.check,
      worker_deps: {
        ...rustContracts.check.worker_deps,
        ready_to_train: false,
        missing_deps: ["torch", "peft"],
      },
    };
    const { host } = makeMockHost({
      status: rustContracts.status_not_granted,
      check: missingCheck,
    });
    render(DistillPage, { props: { host, page: PAGE } });

    await waitFor(() => {
      expect(screen.getByText("Setup Checklist")).toBeInTheDocument();
    });
    expect(screen.getByText("Observation Off")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copy Line" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copy Stanza" })).toBeInTheDocument();
    expect(screen.getByText("mesh-distill setup-worker")).toBeInTheDocument();
  });

  it("runs Go/No-Go comparison and live endpoint grading on Evaluate & Gate tab", async () => {
    const { host, calls } = makeMockHost();
    render(DistillPage, { props: { host, page: PAGE } });

    await waitFor(() => {
      expect(screen.getByRole("button", { name: /Evaluate & Gate/ })).toBeInTheDocument();
    });
    await fireEvent.click(screen.getByRole("button", { name: /Evaluate & Gate/ }));

    await fireEvent.input(screen.getByLabelText("Base report JSON path"), {
      target: { value: "staging/eval-base.json" },
    });
    await fireEvent.input(screen.getByLabelText("Tuned report JSON path"), {
      target: { value: "staging/eval-tuned.json" },
    });
    await fireEvent.click(screen.getByRole("button", { name: "Compare Reports" }));

    await waitFor(() => {
      expect(screen.getByText("GO")).toBeInTheDocument();
    });
    expect(screen.getByText("+22.5 pp")).toBeInTheDocument();
    expect(screen.getByText(/11W · 8T · 1L/)).toBeInTheDocument();
    expect(screen.getByText("SKIPPED")).toBeInTheDocument();

    // Live grade
    await fireEvent.input(screen.getByLabelText("Model ID"), {
      target: { value: "Qwen3-4B" },
    });
    await fireEvent.click(screen.getByRole("button", { name: "Run Live Grade" }));
    await waitFor(() => {
      expect(screen.getByText("Live Grade Summary")).toBeInTheDocument();
    });
    expect(screen.getByText("17/20 (85.0%)")).toBeInTheDocument();
    expect(calls.some((c) => c.tool === "grade" && c.args.model === "Qwen3-4B")).toBe(true);
  });

  it("runs one-shot distill dry-run, capture prune preview, and dataset ingest on Distill & Data tab", async () => {
    const { host, calls } = makeMockHost();
    render(DistillPage, { props: { host, page: PAGE } });

    await waitFor(() => {
      expect(screen.getByRole("button", { name: /Distill & Data/ })).toBeInTheDocument();
    });
    await fireEvent.click(screen.getByRole("button", { name: /Distill & Data/ }));

    // One-shot distill dry-run
    await fireEvent.input(screen.getByLabelText(/Capture JSONL paths/), {
      target: { value: "/tmp/moa-captures.jsonl" },
    });
    await fireEvent.click(screen.getByRole("button", { name: "Dry-Run Yield Preview" }));
    await waitFor(() => {
      expect(screen.getByText("dry_run_ready")).toBeInTheDocument();
    });
    expect(screen.getByText("62 / min 10")).toBeInTheDocument();
    expect(calls.some((c) => c.tool === "distill" && c.args.dry_run === true)).toBe(true);

    // Capture Hygiene subtab
    await fireEvent.click(screen.getByRole("tab", { name: "Capture Hygiene" }));
    const hygieneSection = screen.getByRole("region", {
      name: "Capture inspection and retention pruning",
    });
    await fireEvent.input(within(hygieneSection).getByLabelText("Capture JSONL path"), {
      target: { value: "/tmp/moa-captures.jsonl" },
    });
    await fireEvent.click(within(hygieneSection).getByRole("button", { name: "Preview Prune (Dry-Run)" }));
    await waitFor(() => {
      expect(screen.getByText("140 → 125")).toBeInTheDocument();
    });
    expect(calls.some((c) => c.tool === "capture_prune" && c.args.dry_run === true)).toBe(true);

    // Dataset Ingest subtab
    await fireEvent.click(screen.getByRole("tab", { name: "Dataset Ingest" }));
    await fireEvent.input(screen.getByLabelText(/Input JSONL paths/), {
      target: { value: "/tmp/consented-chat.jsonl" },
    });
    await fireEvent.click(screen.getByRole("button", { name: "Ingest Dataset" }));
    await waitFor(() => {
      expect(screen.getByText("128 / 16")).toBeInTheDocument();
    });
    expect(calls.some((c) => c.tool === "ingest_dataset")).toBe(true);
  });

  it("renders PromotedSlotStatus, rollback, and Export Plan preview on Model Slot tab", async () => {
    const { host, calls } = makeMockHost();
    render(DistillPage, { props: { host, page: PAGE } });

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Model Slot" })).toBeInTheDocument();
    });
    await fireEvent.click(screen.getByRole("button", { name: "Model Slot" }));

    expect(
      screen.getByText("/var/lib/mesh-distill/slot/qwen3-4b-moa-Q4_K_M.gguf"),
    ).toBeInTheDocument();
    expect(screen.getByText("2.50 GiB")).toBeInTheDocument();
    expect(screen.getByText("Verified")).toBeInTheDocument();

    await fireEvent.click(screen.getByRole("button", { name: "Preview Export Plan" }));
    await waitFor(() => {
      expect(
        screen.getByText("staging/job-succeeded/export/gguf/Qwen3-4B-MoA-Distill-Q4_K_M.gguf"),
      ).toBeInTheDocument();
    });
    expect(calls.some((c) => c.tool === "export_plan")).toBe(true);
  });

  it("does not let 3-second polling abort a slow initial preflight check", async () => {
    vi.useFakeTimers();
    try {
      let resolveCheck!: (value: unknown) => void;
      const checkPromise = new Promise((resolve) => {
        resolveCheck = resolve;
      });
      const { host } = makeMockHost();
      const origJson = host.network.json;
      let checkAborted = false;
      (host.network as { json: MeshPluginUiHost["network"]["json"] }).json = vi.fn(
        async (path: string, init?: RequestInit) => {
          if (path === "tools/check") {
            init?.signal?.addEventListener("abort", () => {
              checkAborted = true;
            });
            return checkPromise;
          }
          return origJson(path, init);
        },
      );

      render(DistillPage, { props: { host, page: PAGE } });
      await vi.advanceTimersByTimeAsync(6500);
      expect(checkAborted).toBe(false);

      resolveCheck(rustContracts.check);
      await waitFor(() => {
        expect(screen.getByText("NVIDIA GeForce RTX 4090")).toBeInTheDocument();
      });
    } finally {
      vi.useRealTimers();
    }
  });
});
