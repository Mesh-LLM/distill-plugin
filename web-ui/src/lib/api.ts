import type { MeshPluginUiHost } from "../host-contract";

export async function callTool<T = Record<string, unknown>>(
  host: MeshPluginUiHost,
  tool: string,
  args: Readonly<Record<string, unknown>> = {},
  signal?: AbortSignal,
): Promise<T> {
  return (await host.network.json(`tools/${tool}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(args),
    signal,
  })) as T;
}

export type JobPhase =
  | "planned"
  | "running_sft"
  | "running_dpo"
  | "exporting_gguf"
  | "evaluating_gate"
  | "succeeded"
  | "preempted"
  | "cancelled"
  | "rejected_by_gate"
  | "failed";

export type TrainRecipe = "sft-lora" | "sft-dpo-lora";
export type SecretPolicy = "redact" | "drop" | "off";
export type PreemptPolicy = "preempt_on_inference" | "allow_concurrent";
export type StatusTone = "good" | "warn" | "bad" | "neutral";

export type JobProgress = {
  readonly stage: string;
  readonly completed?: number | null;
  readonly total?: number | null;
  readonly loss?: number | null;
  readonly message?: string | null;
  readonly updated_at_unix_secs: number;
};

export type SupervisorStatus = {
  readonly observation_state: string;
  readonly active_inference_count: number;
  readonly idle_gpu: boolean;
  readonly active_job_id?: string | null;
  readonly active_job_phase?: JobPhase | null;
  readonly active_job_progress?: JobProgress | null;
  readonly active_worker_pid?: number | null;
  readonly preemptions_total: number;
  readonly preempt_policy: PreemptPolicy;
  readonly auto_resume_idle_secs: number;
  readonly max_temp_celsius?: number | null;
  readonly min_free_disk_gib?: number | null;
  readonly max_power_mw?: number | null;
  readonly max_wall_secs?: number | null;
};

export type StatusResponse = {
  readonly plugin_name: string;
  readonly version: string;
  readonly jobs_dir: string;
  readonly supervisor: SupervisorStatus;
  readonly negotiated_capabilities?: {
    readonly inference_observation: boolean;
    readonly plugin_status: boolean;
  };
};

export type GpuDeviceInfo = {
  readonly name: string;
  readonly vram_total_mib?: number | null;
  readonly vram_free_mib?: number | null;
  readonly unified_memory: boolean;
};

export type WorkerDepsProbe = {
  readonly resolved_python: string;
  readonly torch_version?: string | null;
  readonly cuda_available: boolean;
  readonly peft_found: boolean;
  readonly trl_found: boolean;
  readonly bitsandbytes_found: boolean;
  readonly transformers_found: boolean;
  readonly datasets_found: boolean;
  readonly accelerate_found: boolean;
  readonly mlx_lm_found: boolean;
  readonly ready_to_train: boolean;
  readonly missing_deps: readonly string[];
};

export type PreflightReport = {
  readonly os: string;
  readonly arch: string;
  readonly mem_total_mib?: number | null;
  readonly mem_available_mib?: number | null;
  readonly swap_free_mib?: number | null;
  readonly jetson_tegra: boolean;
  readonly board_power_mw?: number | null;
  readonly max_temp_celsius?: number | null;
  readonly free_disk_mib?: number | null;
  readonly gpus: readonly GpuDeviceInfo[];
  readonly mesh_llm_version?: string | null;
  readonly jq_version?: string | null;
  readonly skippy_quantize_found: boolean;
  readonly llama_quantize_found: boolean;
  readonly worker_python_version?: string | null;
  readonly mlx_lm_found: boolean;
  readonly resolved_mesh_llm_bin: string;
  readonly worker_deps: WorkerDepsProbe;
};

export type PostTrainPipeline = {
  readonly quantize?: Readonly<Record<string, unknown>> | null;
  readonly promote?: {
    readonly base_report_path: string;
    readonly tuned_report_path?: string | null;
    readonly eval_base_url?: string | null;
    readonly auto_serve?: boolean;
    readonly tasks_path?: string | null;
    readonly slot_dir: string;
  } | null;
};

export type JobSpec = {
  readonly base_model: string;
  readonly base_model_revision?: string | null;
  readonly recipe?: TrainRecipe | null;
  readonly train_sft_path: string;
  readonly val_sft_path?: string | null;
  readonly train_dpo_path?: string | null;
  readonly output_dir: string;
  readonly max_seq_len: number;
  readonly lora_r: number;
  readonly lora_alpha: number;
  readonly learning_rate: number;
  readonly sft_epochs: number;
  readonly dpo_beta: number;
  readonly dpo_learning_rate: number;
  readonly dpo_epochs: number;
  readonly quant_type: string;
  readonly checkpoint_interval_steps?: number | null;
  readonly max_wall_secs?: number | null;
  readonly license?: string | null;
  readonly post_train?: PostTrainPipeline | null;
};

export type JobRecord = {
  readonly id: string;
  readonly phase: JobPhase;
  readonly created_at_unix_secs: number;
  readonly updated_at_unix_secs: number;
  readonly preempt_count: number;
  readonly last_detail?: string | null;
  readonly progress?: JobProgress | null;
  readonly promoted_gguf_path?: string | null;
  readonly worker_pgid?: number | null;
  readonly owner_pid?: number | null;
  readonly claim_previous_phase?: JobPhase | null;
  readonly cancel_requested?: boolean;
  readonly spec: JobSpec;
};

export type JobLogsSnapshot = {
  readonly job_id: string;
  readonly worker_log_path?: string | null;
  readonly worker_log_tail: readonly string[];
  readonly eval_server_log_path?: string | null;
  readonly eval_server_log_tail: readonly string[];
};

export type PromotedSlotStatus = {
  readonly slot_dir: string;
  readonly has_active: boolean;
  readonly active_gguf?: string | null;
  readonly active_sha256?: string | null;
  readonly active_file_exists: boolean;
  readonly active_file_bytes?: number | null;
  readonly active_sha256_verified?: boolean | null;
  readonly previous_gguf?: string | null;
  readonly rollback_available: boolean;
};

export type CaptureInspection = {
  readonly path: string;
  readonly file_bytes: number;
  readonly total_lines: number;
  readonly valid_json_lines: number;
  readonly synthesized_turns: number;
  readonly multi_draft_turns: number;
  readonly turns_with_secrets: number;
  readonly oldest_ts_unix_secs?: number | null;
  readonly newest_ts_unix_secs?: number | null;
};

export type PrepareFormInput = {
  readonly capturePath: string;
  readonly outDir: string;
  readonly mode: "open_traffic" | "benchmark_tasks";
  readonly tasksPath: string;
  readonly holdoutTasksPath: string;
  readonly secretPolicy: SecretPolicy;
  readonly recoverVerifiedDrafts: boolean;
};

export type PrepareOpPayload = {
  readonly capture_paths: readonly string[];
  readonly out_dir: string;
  readonly open_traffic: boolean;
  readonly tasks_path?: string;
  readonly holdout_tasks_path?: string;
  readonly secret_policy: SecretPolicy;
  readonly recover_verified_drafts: boolean;
};

export type PlanJobFormInput = {
  readonly baseModel: string;
  readonly recipe: TrainRecipe;
  readonly trainSftPath: string;
  readonly trainDpoPath: string;
  readonly outputDir: string;
  readonly exportGguf: boolean;
};

export type PlanJobOpPayload = {
  readonly base_model: string;
  readonly recipe: TrainRecipe;
  readonly train_sft_path: string;
  readonly train_dpo_path?: string;
  readonly output_dir: string;
  readonly export_gguf: boolean;
};

export type ObservationSummary = {
  readonly pillLabel: string;
  readonly tone: StatusTone;
  readonly needsGrant: boolean;
  readonly shortState: string;
};

function assertNever(value: never): never {
  throw new Error(`Unhandled JobPhase: ${String(value)}`);
}

export function phaseLabel(phase: JobPhase): string {
  switch (phase) {
    case "planned":
      return "Planned";
    case "running_sft":
      return "Running SFT";
    case "running_dpo":
      return "Running DPO";
    case "exporting_gguf":
      return "Exporting GGUF";
    case "evaluating_gate":
      return "Evaluating Gate";
    case "succeeded":
      return "Succeeded";
    case "preempted":
      return "Preempted";
    case "cancelled":
      return "Cancelled";
    case "rejected_by_gate":
      return "Rejected by Gate";
    case "failed":
      return "Failed";
    default:
      return assertNever(phase);
  }
}

export function phaseTone(phase: JobPhase): StatusTone {
  switch (phase) {
    case "succeeded":
      return "good";
    case "running_sft":
    case "running_dpo":
    case "exporting_gguf":
    case "evaluating_gate":
    case "preempted":
      return "warn";
    case "failed":
    case "cancelled":
    case "rejected_by_gate":
      return "bad";
    case "planned":
      return "neutral";
    default:
      return assertNever(phase);
  }
}

export function canRunJob(phase: JobPhase): boolean {
  return phase === "planned" || phase === "preempted";
}

export function canCancelJob(phase: JobPhase): boolean {
  return (
    phase === "planned" ||
    phase === "preempted" ||
    phase === "running_sft" ||
    phase === "running_dpo" ||
    phase === "exporting_gguf" ||
    phase === "evaluating_gate"
  );
}

export function canPromoteJob(phase: JobPhase): boolean {
  return phase === "succeeded";
}

export function effectiveRecipe(spec: JobSpec): TrainRecipe {
  if (spec.recipe) return spec.recipe;
  return spec.train_dpo_path ? "sft-dpo-lora" : "sft-lora";
}

export function progressPct(progress: JobProgress | null | undefined): number | null {
  if (!progress?.total || progress.total <= 0) return null;
  const completed = progress.completed ?? 0;
  return Math.min(100, Math.max(0, Math.round((completed / progress.total) * 100)));
}

export function observationSummary(supervisor: SupervisorStatus): ObservationSummary {
  const obs = supervisor.observation_state;
  if (obs.startsWith("not_granted")) {
    return {
      pillLabel: "Observation Off",
      tone: "warn",
      needsGrant: true,
      shortState: "Not granted",
    };
  }
  if (obs.startsWith("host_unsupported")) {
    return {
      pillLabel: "Host Unsupported",
      tone: "warn",
      needsGrant: false,
      shortState: "Host unsupported",
    };
  }
  if (supervisor.idle_gpu) {
    return {
      pillLabel: "Idle GPU",
      tone: "good",
      needsGrant: false,
      shortState: obs,
    };
  }
  if (supervisor.active_job_id) {
    return {
      pillLabel: "Training Active",
      tone: "warn",
      needsGrant: false,
      shortState: obs,
    };
  }
  if (supervisor.active_inference_count > 0) {
    return {
      pillLabel: "Inference Active",
      tone: "warn",
      needsGrant: false,
      shortState: obs,
    };
  }
  return {
    pillLabel: "Observation Unavailable",
    tone: "warn",
    needsGrant: false,
    shortState: obs,
  };
}

export function formatBytes(bytes: number | null | undefined): string {
  if (bytes == null || !Number.isFinite(bytes) || bytes < 0) return "—";
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KiB", "MiB", "GiB", "TiB"] as const;
  let value = bytes / 1024;
  let unitIdx = 0;
  while (value >= 1024 && unitIdx < units.length - 1) {
    value /= 1024;
    unitIdx += 1;
  }
  return `${value >= 10 ? value.toFixed(1) : value.toFixed(2)} ${units[unitIdx]}`;
}

export function formatMiB(mib: number | null | undefined): string {
  if (mib == null || !Number.isFinite(mib) || mib < 0) return "—";
  if (mib >= 1024) return `${(mib / 1024).toFixed(1)} GiB`;
  return `${Math.round(mib)} MiB`;
}

export function formatUnixSecs(unixSecs: number | null | undefined): string {
  if (unixSecs == null || !Number.isFinite(unixSecs) || unixSecs <= 0) return "—";
  const date = new Date(unixSecs * 1000);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toISOString().replace("T", " ").slice(0, 16) + "Z";
}

export function buildPreparePayload(input: PrepareFormInput): PrepareOpPayload {
  const capture = input.capturePath.trim();
  const outDir = input.outDir.trim();
  if (!capture) throw new Error("Capture JSONL path is required.");
  if (!outDir) throw new Error("Dataset output directory is required.");

  if (input.mode === "open_traffic") {
    const holdout = input.holdoutTasksPath.trim();
    return {
      capture_paths: [capture],
      out_dir: outDir,
      open_traffic: true,
      ...(holdout ? { holdout_tasks_path: holdout } : {}),
      secret_policy: input.secretPolicy,
      recover_verified_drafts: input.recoverVerifiedDrafts,
    };
  }

  const tasks = input.tasksPath.trim();
  if (!tasks) {
    throw new Error("Benchmark tasks JSONL path is required unless open-traffic mode is selected.");
  }
  return {
    capture_paths: [capture],
    tasks_path: tasks,
    out_dir: outDir,
    open_traffic: false,
    secret_policy: input.secretPolicy,
    recover_verified_drafts: input.recoverVerifiedDrafts,
  };
}

export function buildPlanJobPayload(input: PlanJobFormInput): PlanJobOpPayload {
  const baseModel = input.baseModel.trim();
  const trainSftPath = input.trainSftPath.trim();
  const outputDir = input.outputDir.trim();
  const trainDpoPath = input.trainDpoPath.trim();

  if (!baseModel) throw new Error("Base model is required.");
  if (!trainSftPath) throw new Error("SFT JSONL path is required.");
  if (!outputDir) throw new Error("Output directory is required.");
  if (input.recipe === "sft-dpo-lora" && !trainDpoPath) {
    throw new Error("DPO JSONL path is required for recipe 'sft-dpo-lora'.");
  }

  return {
    base_model: baseModel,
    recipe: input.recipe,
    train_sft_path: trainSftPath,
    ...(input.recipe === "sft-dpo-lora" ? { train_dpo_path: trainDpoPath } : {}),
    output_dir: outputDir,
    export_gguf: input.exportGguf,
  };
}

export function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}
