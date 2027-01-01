import { describe, expect, it } from "vitest";
import rustContracts from "../../tests/fixtures/rust-contracts.json";
import {
  buildPlanJobPayload,
  buildPreparePayload,
  canCancelJob,
  canPromoteJob,
  canRunJob,
  effectiveRecipe,
  formatBytes,
  formatMiB,
  formatUnixSecs,
  observationSummary,
  phaseLabel,
  phaseTone,
  progressPct,
  type JobPhase,
  type JobRecord,
  type StatusResponse,
} from "./api";

const ALL_PHASES: readonly JobPhase[] = [
  "planned",
  "running_sft",
  "running_dpo",
  "exporting_gguf",
  "evaluating_gate",
  "succeeded",
  "preempted",
  "cancelled",
  "rejected_by_gate",
  "failed",
];

describe("Rust contract alignment", () => {
  it("handles every JobPhase variant exhaustively", () => {
    for (const phase of ALL_PHASES) {
      expect(phaseLabel(phase).length).toBeGreaterThan(0);
      expect(["good", "warn", "bad", "neutral"]).toContain(phaseTone(phase));
    }
    expect(phaseTone("succeeded")).toBe("good");
    expect(phaseTone("running_sft")).toBe("warn");
    expect(phaseTone("running_dpo")).toBe("warn");
    expect(phaseTone("rejected_by_gate")).toBe("bad");
    expect(phaseTone("planned")).toBe("neutral");
  });

  it("maps run/cancel/promote eligibility to snake_case JobPhase values", () => {
    expect(canRunJob("planned")).toBe(true);
    expect(canRunJob("preempted")).toBe(true);
    expect(canRunJob("running_sft")).toBe(false);
    expect(canRunJob("succeeded")).toBe(false);

    expect(canCancelJob("planned")).toBe(true);
    expect(canCancelJob("running_sft")).toBe(true);
    expect(canCancelJob("running_dpo")).toBe(true);
    expect(canCancelJob("exporting_gguf")).toBe(true);
    expect(canCancelJob("evaluating_gate")).toBe(true);
    expect(canCancelJob("preempted")).toBe(true);
    expect(canCancelJob("succeeded")).toBe(false);
    expect(canCancelJob("failed")).toBe(false);
    expect(canCancelJob("rejected_by_gate")).toBe(false);

    expect(canPromoteJob("succeeded")).toBe(true);
    expect(canPromoteJob("rejected_by_gate")).toBe(false);
    expect(canPromoteJob("planned")).toBe(false);
  });

  it("computes progressPct from nested JobProgress fixture", () => {
    const jobs = rustContracts.list_jobs.jobs as unknown as readonly JobRecord[];
    const running = jobs.find((j) => j.id === "job-sft-running");
    const planned = jobs.find((j) => j.id === "job-planned");
    expect(progressPct(running?.progress)).toBe(30);
    expect(progressPct(planned?.progress)).toBeNull();
    expect(progressPct({ stage: "sft", completed: 150, total: 100, updated_at_unix_secs: 1 })).toBe(
      100,
    );
  });

  it("derives effectiveRecipe from spec.recipe or train_dpo_path", () => {
    const jobs = rustContracts.list_jobs.jobs as unknown as readonly JobRecord[];
    expect(effectiveRecipe(jobs[0]!.spec)).toBe("sft-lora");
    expect(effectiveRecipe(jobs[1]!.spec)).toBe("sft-dpo-lora");
  });

  it("summarizes observation_state cleanly for active and not_granted fixtures", () => {
    const active = rustContracts.status as unknown as StatusResponse;
    const denied = rustContracts.status_not_granted as unknown as StatusResponse;

    expect(observationSummary(active.supervisor)).toMatchObject({
      pillLabel: "Idle GPU",
      tone: "good",
      needsGrant: false,
    });
    expect(observationSummary(denied.supervisor)).toMatchObject({
      pillLabel: "Observation Off",
      tone: "warn",
      needsGrant: true,
    });
    expect(
      observationSummary({
        ...active.supervisor,
        idle_gpu: false,
        active_job_id: null,
        active_inference_count: 0,
        observation_state: "closed",
      }),
    ).toMatchObject({
      pillLabel: "Observation Unavailable",
      tone: "warn",
      needsGrant: false,
    });
    expect(
      observationSummary({
        ...active.supervisor,
        idle_gpu: false,
        active_job_id: null,
        active_inference_count: 2,
      }),
    ).toMatchObject({
      pillLabel: "Inference Active",
      tone: "warn",
      needsGrant: false,
    });
  });

  it("builds PrepareOpPayload matching Rust PrepareOpArgs fixtures", () => {
    const openTraffic = buildPreparePayload({
      capturePath: "/tmp/moa-captures.jsonl",
      outDir: "staging/dataset",
      mode: "open_traffic",
      tasksPath: "",
      holdoutTasksPath: "benchmarks/gate0/prompts/exec_tasks.jsonl",
      secretPolicy: "redact",
      recoverVerifiedDrafts: true,
    });
    expect(openTraffic).toEqual(rustContracts.requests.prepare_open_traffic);

    const benchmark = buildPreparePayload({
      capturePath: "/tmp/moa-captures.jsonl",
      outDir: "staging/dataset",
      mode: "benchmark_tasks",
      tasksPath: "benchmarks/gate0/prompts/exec_tasks.jsonl",
      holdoutTasksPath: "",
      secretPolicy: "redact",
      recoverVerifiedDrafts: true,
    });
    expect(benchmark).toEqual(rustContracts.requests.prepare_benchmark_tasks);

    expect(() =>
      buildPreparePayload({
        capturePath: "/tmp/moa-captures.jsonl",
        outDir: "staging/dataset",
        mode: "benchmark_tasks",
        tasksPath: "   ",
        holdoutTasksPath: "",
        secretPolicy: "redact",
        recoverVerifiedDrafts: false,
      }),
    ).toThrow(/tasks JSONL path/i);
  });

  it("builds PlanJobOpPayload matching Rust PlanJobOpArgs fixtures", () => {
    const dpo = buildPlanJobPayload({
      baseModel: "Qwen/Qwen3-4B",
      recipe: "sft-dpo-lora",
      trainSftPath: "staging/dataset/train_sft.jsonl",
      trainDpoPath: "staging/dataset/train_dpo.jsonl",
      outputDir: "staging/job-run",
      exportGguf: true,
    });
    expect(dpo).toEqual(rustContracts.requests.plan_job_sft_dpo);

    const sftOnly = buildPlanJobPayload({
      baseModel: "Qwen/Qwen3-4B",
      recipe: "sft-lora",
      trainSftPath: "staging/dataset/train_sft.jsonl",
      trainDpoPath: "ignored.jsonl",
      outputDir: "staging/job-run",
      exportGguf: false,
    });
    expect(sftOnly).toEqual(rustContracts.requests.plan_job_sft_lora);

    expect(() =>
      buildPlanJobPayload({
        baseModel: "Qwen/Qwen3-4B",
        recipe: "sft-dpo-lora",
        trainSftPath: "staging/dataset/train_sft.jsonl",
        trainDpoPath: "",
        outputDir: "staging/job-run",
        exportGguf: true,
      }),
    ).toThrow(/DPO JSONL path/i);
  });

  it("formats byte and MiB sizes cleanly", () => {
    expect(formatBytes(2_684_354_560)).toBe("2.50 GiB");
    expect(formatBytes(524_288)).toBe("512.0 KiB");
    expect(formatBytes(null)).toBe("—");
    expect(formatMiB(36_225)).toBe("35.4 GiB");
    expect(formatMiB(512)).toBe("512 MiB");
    expect(formatUnixSecs(1_760_000_000)).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}Z$/);
    expect(formatUnixSecs(8_640_000_000_001)).toBe("—");
    expect(formatUnixSecs(0)).toBe("—");
  });

  it("supports Rust-accepted off secret_policy without scrubbing", () => {
    const offPayload = buildPreparePayload({
      capturePath: "/tmp/moa-captures.jsonl",
      outDir: "staging/dataset",
      mode: "open_traffic",
      tasksPath: "",
      holdoutTasksPath: "",
      secretPolicy: "off",
      recoverVerifiedDrafts: false,
    });
    expect(offPayload.secret_policy).toBe("off");
  });
});
