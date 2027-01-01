import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/svelte";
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
    prepare: { train_sft_count: 42 },
    plan_job: rustContracts.list_jobs.jobs[0],
    run_job: rustContracts.list_jobs.jobs[1],
    cancel_job: { ...rustContracts.list_jobs.jobs[1], phase: "cancelled" },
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
  it("renders Rust status, preflight, snake_case job actions, nested progress, and log tails", async () => {
    const { host, calls } = makeMockHost();
    render(DistillPage, { props: { host, page: PAGE } });

    await waitFor(() => {
      expect(screen.getByText("NVIDIA GeForce RTX 4090")).toBeInTheDocument();
    });

    expect(screen.getByText("Idle GPU")).toBeInTheDocument();
    expect(screen.getByText("Worker Ready")).toBeInTheDocument();
    expect(screen.queryByText("Setup Checklist")).not.toBeInTheDocument();

    // All 3 fixture jobs render with human phase labels and action buttons.
    expect(screen.getByText("Planned")).toBeInTheDocument();
    expect(screen.getByText("Running SFT")).toBeInTheDocument();
    expect(screen.getByText("Succeeded")).toBeInTheDocument();
    expect(screen.getByText(/sft 30% \(36\/120\)/)).toBeInTheDocument();
    expect(screen.getByText(/loss 0\.4120/)).toBeInTheDocument();

    expect(screen.getByRole("button", { name: "Run" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Promote" })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Cancel" })).toHaveLength(2);

    // Clicking a job renders worker_log_tail and eval_server_log_tail.
    await fireEvent.click(screen.getByRole("button", { name: "job-sft-running" }));
    await waitFor(() => {
      expect(screen.getByText(/step 36\/120 loss=0\.4120/)).toBeInTheDocument();
    });
    expect(screen.getByText(/eval server ready on 127\.0\.0\.1:19401/)).toBeInTheDocument();

    // Clicking Run dispatches run_job with the planned job id.
    await fireEvent.click(screen.getByRole("button", { name: "Run" }));
    await waitFor(() => {
      expect(calls.some((c) => c.tool === "run_job" && c.args.job_id === "job-planned")).toBe(true);
    });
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
    expect(screen.getAllByText(/allow_inference_observation = true/).length).toBeGreaterThanOrEqual(
      1,
    );
    expect(screen.getByRole("button", { name: "Copy Line" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copy Stanza" })).toBeInTheDocument();
    expect(screen.getByText("mesh-distill setup-worker")).toBeInTheDocument();
  });

  it("renders flat PromotedSlotStatus fields and rollback control on the Model Slot tab", async () => {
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

    await fireEvent.click(screen.getByRole("button", { name: "Rollback to Previous" }));
    await waitFor(() => {
      expect(calls.some((c) => c.tool === "rollback")).toBe(true);
    });
  });

  it("inspects captures, submits valid open_traffic prepare, and submits sft-dpo-lora plan_job", async () => {
    const { host, calls } = makeMockHost();
    render(DistillPage, { props: { host, page: PAGE } });

    await waitFor(() => {
      expect(screen.getByRole("button", { name: /Capture & New Job/ })).toBeInTheDocument();
    });
    await fireEvent.click(screen.getByRole("button", { name: /Capture & New Job/ }));

    const captureInput = screen.getByLabelText("Capture JSONL path");
    await fireEvent.input(captureInput, { target: { value: "/tmp/moa-captures.jsonl" } });

    await fireEvent.click(screen.getByRole("button", { name: "Inspect" }));
    await waitFor(() => {
      expect(screen.getByText("138 / 140")).toBeInTheDocument();
    });
    expect(screen.getByText("96 / 84")).toBeInTheDocument();
    expect(screen.getByText("512.0 KiB")).toBeInTheDocument();

    await fireEvent.click(screen.getByRole("button", { name: "Prepare Dataset" }));
    await waitFor(() => {
      expect(
        calls.some(
          (c) =>
            c.tool === "prepare" &&
            c.args.open_traffic === true &&
            Array.isArray(c.args.capture_paths) &&
            c.args.capture_paths[0] === "/tmp/moa-captures.jsonl",
        ),
      ).toBe(true);
    });

    await fireEvent.click(screen.getByRole("button", { name: "Plan Job" }));
    await waitFor(() => {
      expect(
        calls.some(
          (c) =>
            c.tool === "plan_job" &&
            c.args.recipe === "sft-dpo-lora" &&
            c.args.train_dpo_path === "staging/dataset/train_dpo.jsonl",
        ),
      ).toBe(true);
    });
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

  it("preserves capture and plan inputs when switching tabs", async () => {
    const { host } = makeMockHost();
    render(DistillPage, { props: { host, page: PAGE } });

    await waitFor(() => {
      expect(screen.getByRole("button", { name: /Capture & New Job/ })).toBeInTheDocument();
    });
    await fireEvent.click(screen.getByRole("button", { name: /Capture & New Job/ }));
    const captureInput = screen.getByLabelText("Capture JSONL path");
    await fireEvent.input(captureInput, { target: { value: "/custom/captures.jsonl" } });

    await fireEvent.click(screen.getByRole("button", { name: "Model Slot" }));
    await fireEvent.click(screen.getByRole("button", { name: /Capture & New Job/ }));
    expect(screen.getByLabelText("Capture JSONL path")).toHaveValue("/custom/captures.jsonl");
  });
});
