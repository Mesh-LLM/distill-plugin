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

export type TrainRecipe = "sft-lora" | "sft-dpo-lora" | "orpo-lora";
export type DistillProfileId =
  | "edge"
  | "apu-rocm"
  | "workstation"
  | "datacenter"
  | "apple-silicon"
  | "apple-silicon-pro"
  | "cpu-smoke";
export type SecretPolicy = "redact" | "drop" | "off";
export type DatasetFormat = "auto" | "chat" | "tools" | "completions" | "text";
export type PreemptPolicy = "preempt_on_inference" | "allow_concurrent";
export type StatusTone = "good" | "warn" | "bad" | "neutral";
export type Decision = "GO" | "NO-GO";
export type SliceGateStatus = "PASS" | "FAIL" | "SKIPPED";
export type DistillStatus =
  | "dry_run_ready"
  | "insufficient_yield"
  | "started"
  | "completed"
  | "preempted"
  | "failed";
export type BundleVerifyStatus = "verified" | "tampered" | "incomplete";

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
  readonly auto_distill_enabled?: boolean;
  readonly auto_distill_last_status?: string | null;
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
  readonly rocm_available?: boolean;
  readonly xpu_available?: boolean;
  readonly peft_found: boolean;
  readonly trl_found: boolean;
  readonly bitsandbytes_found: boolean;
  readonly transformers_found: boolean;
  readonly datasets_found: boolean;
  readonly accelerate_found: boolean;
  readonly mlx_lm_found: boolean;
  readonly liger_kernel_found?: boolean;
  readonly accelerator_backend?: string | null;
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
  readonly packing?: boolean;
  readonly use_liger_kernel?: boolean;
  readonly allow_cpu_fallback?: boolean;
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

export type CaptureSamplePreview = {
  readonly line_number: number;
  readonly prompt_preview: string;
  readonly response_preview: string;
  readonly synthesized: boolean;
  readonly draft_count: number;
  readonly has_secret: boolean;
  readonly ts_unix_secs?: number | null;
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
  readonly sample_preview?: readonly CaptureSamplePreview[];
};

export type CapturePruneSummary = {
  readonly path: string;
  readonly lines_before: number;
  readonly lines_kept: number;
  readonly lines_removed_age: number;
  readonly lines_removed_secrets: number;
  readonly dry_run: boolean;
};

export type WinLossTie = {
  readonly wins: number;
  readonly losses: number;
  readonly ties: number;
};

export type SliceGateVerdict = {
  readonly status: SliceGateStatus;
  readonly base_count: number;
  readonly tuned_count: number;
  readonly strict_pass_pp_delta: number;
  readonly reasoning_delta: number;
  readonly grounding_violation_pp_delta: number;
  readonly win_loss_tie?: WinLossTie | null;
};

export type SliceGateSummary = {
  readonly evaluated_slices: number;
  readonly skipped_slices: number;
  readonly min_slice_count: number;
  readonly min_slice_strict_pass_pp_delta: number;
  readonly min_slice_strict_pass_loss_count: number;
  readonly min_slice_reasoning_delta: number;
  readonly min_slice_total_reasoning_loss: number;
};

export type GateCheckResults = {
  readonly reasoning_gain: boolean;
  readonly strict_pass_gain: boolean;
  readonly no_control_regression: boolean;
  readonly no_grounding_regression: boolean;
  readonly no_slice_regression: boolean;
};

export type GoNoGoVerdict = {
  readonly decision: Decision;
  readonly eval_reasoning_delta: number;
  readonly eval_style_delta: number;
  readonly eval_strict_pass_pp_delta: number;
  readonly eval_grounding_violation_pp_delta: number;
  readonly eval_escalation_pp_delta: number;
  readonly control_strict_pass_pp_delta: number;
  readonly gates: GateCheckResults;
  readonly slices?: Readonly<Record<string, SliceGateVerdict>>;
  readonly slice_gate?: SliceGateSummary | null;
};

export type PairedTaskOutcome = "win" | "loss" | "tie";

export type PairedTaskDiff = {
  readonly task_id: string;
  readonly split: string;
  readonly slice?: string | null;
  readonly base_score: number;
  readonly tuned_score: number;
  readonly score_delta: number;
  readonly base_reasoning: number;
  readonly tuned_reasoning: number;
  readonly base_strict_pass: boolean;
  readonly tuned_strict_pass: boolean;
  readonly outcome: PairedTaskOutcome;
  readonly base_reasons?: readonly string[];
  readonly tuned_reasons?: readonly string[];
};

export type CompareResponse = {
  readonly verdict: GoNoGoVerdict;
  readonly eval_win_loss_tie: WinLossTie;
  readonly task_diffs?: readonly PairedTaskDiff[];
};

export type SliceSummary = {
  readonly count: number;
  readonly strict_pass: number;
  readonly strict_pass_pct: number;
  readonly mean_score: number;
  readonly mean_style_score: number;
  readonly mean_reasoning_score: number;
  readonly grounding_violation_pct: number;
  readonly request_errors?: number;
};

export type SplitSummary = {
  readonly count: number;
  readonly strict_pass: number;
  readonly strict_pass_pct: number;
  readonly mean_score: number;
  readonly mean_style_score: number;
  readonly mean_reasoning_score: number;
  readonly grounding_violation_pct: number;
  readonly escalation_rate_pct: number;
  readonly request_errors: number;
  readonly latency_p50_ms: number;
  readonly latency_p95_ms: number;
  readonly check_rates_pct?: Readonly<Record<string, number>>;
  readonly slices?: Readonly<Record<string, SliceSummary>>;
};

export type GradeResponse = Readonly<Record<string, SplitSummary>>;

export type PrepareStats = {
  readonly capture_lines_read: number;
  readonly skipped_invalid_json: number;
  readonly skipped_not_synthesized: number;
  readonly skipped_too_few_drafts: number;
  readonly skipped_missing_user_or_final: number;
  readonly skipped_eval_or_control_leak: number;
  readonly skipped_unknown_task: number;
  readonly skipped_failed_verification: number;
  readonly skipped_duplicate_prompt: number;
  readonly kept_examples: number;
  readonly kept_replay: number;
  readonly kept_refined: number;
  readonly kept_multi_draft: number;
  readonly kept_recovered_drafts: number;
  readonly kept_dpo_pairs: number;
  readonly skipped_secret_turns: number;
  readonly redacted_turns: number;
};

export type BundleCheckEntry = {
  readonly name: string;
  readonly passed: boolean;
  readonly detail: string;
};

export type BundleVerificationReport = {
  readonly status: BundleVerifyStatus;
  readonly manifest_path: string;
  readonly bundle_dir: string;
  readonly schema_version: number;
  readonly job_id?: string | null;
  readonly base_model: string;
  readonly recipe?: string | null;
  readonly gate_decision?: string | null;
  readonly checks: readonly BundleCheckEntry[];
  readonly errors: readonly string[];
};

export type DistillReport = {
  readonly status: DistillStatus;
  readonly prepared_dir?: string | null;
  readonly artifacts_dir: string;
  readonly prepare_stats: PrepareStats;
  readonly min_examples: number;
  readonly recipe: string;
  readonly job?: JobRecord | null;
  readonly bundle_verification?: BundleVerificationReport | null;
  readonly detail: string;
};

export type IngestManifest = {
  readonly format: DatasetFormat;
  readonly input_files: readonly string[];
  readonly secret_policy: SecretPolicy;
  readonly redact_emails: boolean;
  readonly kept_examples: number;
  readonly kept_val_examples: number;
  readonly skipped_invalid: number;
  readonly skipped_secret_turns: number;
  readonly redacted_turns: number;
  readonly train_sft_sha256: string;
  readonly val_sft_sha256?: string | null;
  readonly test_sha256?: string | null;
};

export type ExportPlan = {
  readonly base_model: string;
  readonly model_revision?: string | null;
  readonly adapter_dir: string;
  readonly fused_safetensors_dir: string;
  readonly bf16_gguf: string;
  readonly quant_gguf: string;
  readonly quant_type: string;
  readonly convert_cmd: readonly string[];
  readonly quantize_cmd: readonly string[];
  readonly serve_verify_cmd: readonly string[];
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
  readonly packing?: boolean;
  readonly useLigerKernel?: boolean;
  readonly allowCpuFallback?: boolean;
  readonly exportGguf: boolean;
};

export type PlanJobOpPayload = {
  readonly base_model: string;
  readonly recipe: TrainRecipe;
  readonly train_sft_path: string;
  readonly train_dpo_path?: string;
  readonly output_dir: string;
  readonly packing?: boolean;
  readonly use_liger_kernel?: boolean;
  readonly allow_cpu_fallback?: boolean;
  readonly export_gguf: boolean;
};

export type DistillFormInput = {
  readonly capturePathsRaw: string;
  readonly workDir: string;
  readonly profile?: string;
  readonly mode: "open_traffic" | "benchmark_tasks";
  readonly tasksPath: string;
  readonly holdoutTasksPath: string;
  readonly baseModel: string;
  readonly recipe: TrainRecipe;
  readonly secretPolicy: SecretPolicy;
  readonly recoverVerifiedDrafts: boolean;
  readonly minExamples: number;
  readonly maxWallSecs?: number | null;
  readonly checkpointIntervalSteps?: number | null;
  readonly packing?: boolean;
  readonly useLigerKernel?: boolean;
  readonly allowCpuFallback?: boolean;
  readonly exportGguf: boolean;
  readonly promoteAutoServe: boolean;
  readonly promoteBaseReportPath: string;
  readonly promoteTasksPath: string;
  readonly promoteSlotDir: string;
  readonly dryRun: boolean;
};

export type DistillOpPayload = {
  readonly capture_paths: readonly string[];
  readonly work_dir: string;
  readonly profile?: string;
  readonly open_traffic: boolean;
  readonly tasks_path?: string;
  readonly holdout_tasks_path?: string;
  readonly base_model: string;
  readonly recipe: TrainRecipe;
  readonly secret_policy: SecretPolicy;
  readonly recover_verified_drafts: boolean;
  readonly min_examples: number;
  readonly checkpoint_interval_steps?: number;
  readonly max_wall_secs?: number;
  readonly packing?: boolean;
  readonly use_liger_kernel?: boolean;
  readonly allow_cpu_fallback?: boolean;
  readonly export_gguf: boolean;
  readonly promote_auto_serve?: boolean;
  readonly promote_base_report_path?: string;
  readonly promote_tasks_path?: string;
  readonly promote_slot_dir?: string;
  readonly dry_run: boolean;
};

export type DistillProfileConfig = {
  readonly id: string;
  readonly label: string;
  readonly hardware_hint: string;
  readonly builtin: boolean;
  readonly base_model: string;
  readonly recipe: TrainRecipe;
  readonly secret_policy: SecretPolicy;
  readonly recover_verified_drafts: boolean;
  readonly min_examples: number;
  readonly max_seq_len: number;
  readonly lora_r: number;
  readonly lora_alpha: number;
  readonly checkpoint_interval_steps: number;
  readonly max_wall_secs: number;
  readonly quant_type: string;
  readonly export_gguf: boolean;
  readonly packing: boolean;
  readonly use_liger_kernel: boolean;
  readonly allow_cpu_fallback: boolean;
};

export type SaveProfileOpPayload = Omit<DistillProfileConfig, "builtin">;

export type SaveProfileResponse = {
  readonly profile: DistillProfileConfig;
  readonly profiles: readonly DistillProfileConfig[];
};

export type DeleteProfileResponse = {
  readonly deleted_id: string;
  readonly reset_to_builtin: boolean;
  readonly profiles: readonly DistillProfileConfig[];
};

export type DiscoveredPaths = {
  readonly configured_capture_path?: string | null;
  readonly capture_paths: readonly string[];
  readonly eval_report_paths: readonly string[];
  readonly task_suite_paths: readonly string[];
};

export type SetupWorkerPlan = {
  readonly backend: string;
  readonly venv_dir: string;
  readonly venv_python: string;
  readonly installer: string;
  readonly packages: readonly string[];
  readonly commands: readonly (readonly string[])[];
};

export type CapturePruneFormInput = {
  readonly path: string;
  readonly maxAgeDays: string | number | null | undefined;
  readonly dropSecrets: boolean;
  readonly checkEmails: boolean;
  readonly dryRun: boolean;
};

export type CapturePruneOpPayload = {
  readonly path: string;
  readonly max_age_days?: number;
  readonly drop_secrets: boolean;
  readonly check_emails: boolean;
  readonly dry_run: boolean;
};

export type IngestFormInput = {
  readonly inputPathsRaw: string;
  readonly outDir: string;
  readonly format: DatasetFormat;
  readonly valPath: string;
  readonly testPath: string;
  readonly secretPolicy: SecretPolicy;
  readonly redactEmails: boolean;
};

export type IngestOpPayload = {
  readonly input_paths: readonly string[];
  readonly out_dir: string;
  readonly format: DatasetFormat;
  readonly val_path?: string;
  readonly test_path?: string;
  readonly secret_policy: SecretPolicy;
  readonly redact_emails: boolean;
};

export type CompareFormInput = {
  readonly baseReportPath: string;
  readonly tunedReportPath: string;
  readonly minSliceCount: string | number | null | undefined;
};

export type CompareOpPayload = {
  readonly base_report_path: string;
  readonly tuned_report_path: string;
  readonly min_slice_count?: number;
};

export type GradeFormInput = {
  readonly baseUrl: string;
  readonly model: string;
  readonly tasksPath: string;
  readonly outPath: string;
  readonly modelGguf: string;
  readonly splits: string;
  readonly maxTokens: number;
  readonly timeoutSecs: number;
};

export type GradeOpPayload = {
  readonly base_url: string;
  readonly model: string;
  readonly tasks_path: string;
  readonly out_path: string;
  readonly model_gguf?: string;
  readonly splits: string;
  readonly max_tokens: number;
  readonly timeout_secs: number;
};

export type ExportPlanFormInput = {
  readonly baseModel: string;
  readonly adapterDir: string;
  readonly workDir: string;
  readonly quantType: string;
};

export type ExportPlanOpPayload = {
  readonly base_model: string;
  readonly adapter_dir: string;
  readonly work_dir: string;
  readonly quant_type: string;
};

export type PromoteJobPayload = {
  readonly job_id: string;
  readonly base_report_path?: string;
  readonly tuned_report_path?: string;
  readonly slot_dir?: string;
};

export type DeleteJobResponse = {
  readonly deleted: boolean;
  readonly job: JobRecord;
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

export function canDeleteJob(phase: JobPhase): boolean {
  return (
    phase === "planned" ||
    phase === "preempted" ||
    phase === "succeeded" ||
    phase === "cancelled" ||
    phase === "rejected_by_gate" ||
    phase === "failed"
  );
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

export function formatSignedDelta(value: number, suffix = ""): string {
  if (!Number.isFinite(value)) return "—";
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(1)}${suffix}`;
}

/**
 * Extract finite numeric training loss points from worker log lines
 * (matching `loss=0.412`, `'loss': 0.412`, `"loss": 0.412`).
 */
export function parseLossSeries(lines: readonly string[]): readonly number[] {
  const series: number[] = [];
  const pattern = /\b['"]?loss['"]?\s*[:=]\s*([0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?)/i;
  for (const line of lines) {
    const match = pattern.exec(line);
    if (!match?.[1]) continue;
    const val = Number(match[1]);
    if (Number.isFinite(val) && val >= 0) {
      series.push(val);
    }
  }
  return series;
}

export type EvalReportSummaryRow = {
  readonly path: string;
  readonly file_name: string;
  readonly model: string;
  readonly model_sha256?: string | null;
  readonly tasks_file?: string | null;
  readonly eval_count: number;
  readonly eval_strict_pass_pct: number;
  readonly eval_mean_reasoning: number;
  readonly eval_mean_score: number;
  readonly control_count: number;
  readonly control_strict_pass_pct?: number | null;
  readonly valid_summary: boolean;
};

export type ListReportsResponse = {
  readonly reports: readonly EvalReportSummaryRow[];
};

export type TestEndpointOpPayload = {
  readonly base_url: string;
  readonly model: string;
  readonly prompt: string;
  readonly system_prompt?: string;
  readonly max_tokens?: number;
  readonly timeout_secs?: number;
};

export type ChatProbeResult = {
  readonly model: string;
  readonly reply: string;
  readonly latency_ms: number;
  readonly prompt_tokens?: number | null;
  readonly completion_tokens?: number | null;
};

export type HfSearchItem = {
  readonly id: string;
  readonly downloads: number;
  readonly likes: number;
  readonly pipeline_tag?: string | null;
  readonly gated: boolean;
  readonly url: string;
};

export type SearchHfResponse = {
  readonly kind: "models" | "datasets";
  readonly items: readonly HfSearchItem[];
};

export type RecommendedStep = {
  readonly action: string;
  readonly tool: string;
  readonly reason: string;
  readonly suggested_args: Readonly<Record<string, unknown>>;
};

export type DiscoveredCounts = {
  readonly captures: number;
  readonly eval_reports: number;
  readonly task_suites: number;
};

export type WorkflowGuideResponse = {
  readonly summary: string;
  readonly recommended_next_steps: readonly RecommendedStep[];
  readonly job_counts: Readonly<Record<string, number>>;
  readonly active_job_id?: string | null;
  readonly promoted_slot_active: boolean;
  readonly ready_to_train: boolean;
  readonly discovered_counts: DiscoveredCounts;
  readonly guide_markdown?: string | null;
};

export type PromoteOpPayload = {
  readonly candidate_gguf: string;
  readonly base_report_path: string;
  readonly tuned_report_path: string;
  readonly slot_dir?: string;
  readonly allow_unverified_digest?: boolean;
};

export type StageHfModelOpPayload = {
  readonly base_report_path: string;
  readonly tuned_report_path: string;
  readonly out_dir: string;
  readonly repo_id: string;
  readonly base_model: string;
  readonly dataset_repo_id: string;
  readonly quant_gguf_name: string;
  readonly adapter_dir?: string;
  readonly quant_gguf_sha256?: string;
  readonly quant_gguf_bytes?: number;
  readonly quantized_by?: string;
};

export type StageHfDatasetOpPayload = {
  readonly prepared_dir: string;
  readonly tasks_path: string;
  readonly out_dir: string;
  readonly repo_id: string;
  readonly model_repo_id?: string;
  readonly domain_summary?: string;
  readonly capture_note?: string;
};

export type StageHfResponse = {
  readonly staged_dir: string;
  readonly repo_id: string;
  readonly upload_cmd: string;
};

export type StageHfModelResponse = StageHfResponse;

export {
  buildCapturePrunePayload,
  buildComparePayload,
  buildDistillPayload,
  buildExportPlanPayload,
  buildGradePayload,
  buildIngestPayload,
  buildPlanJobPayload,
  buildPreparePayload,
  buildPromotePayload,
  buildStageHfDatasetPayload,
  buildStageHfModelPayload,
  buildTestEndpointPayload,
  splitPathLines,
} from "./payloads";

export function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}
