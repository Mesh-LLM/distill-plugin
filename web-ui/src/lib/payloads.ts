import type {
  CapturePruneFormInput,
  CapturePruneOpPayload,
  CompareFormInput,
  CompareOpPayload,
  DistillFormInput,
  DistillOpPayload,
  ExportPlanFormInput,
  ExportPlanOpPayload,
  GradeFormInput,
  GradeOpPayload,
  IngestFormInput,
  IngestOpPayload,
  PlanJobFormInput,
  PlanJobOpPayload,
  PrepareFormInput,
  PrepareOpPayload,
  PromoteOpPayload,
  StageHfDatasetOpPayload,
  StageHfModelOpPayload,
  TestEndpointOpPayload,
} from "./api";

export function splitPathLines(raw: string): readonly string[] {
  return raw
    .split(/\r?\n|,/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
}

function parseOptionalPositiveInt(
  raw: string | number | null | undefined,
  label: string,
  max?: number,
): number | undefined {
  const trimmed = String(raw ?? "").trim();
  if (trimmed.length === 0) return undefined;
  const parsed = Number(trimmed);
  if (!Number.isInteger(parsed) || parsed < 1 || (max !== undefined && parsed > max)) {
    throw new Error(
      max !== undefined
        ? `${label} must be an integer between 1 and ${max}.`
        : `${label} must be a positive integer.`,
    );
  }
  return parsed;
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
  const needsPairs = input.recipe === "sft-dpo-lora" || input.recipe === "orpo-lora";
  if (needsPairs && !trainDpoPath) {
    throw new Error(`DPO JSONL path is required for recipe '${input.recipe}'.`);
  }

  return {
    base_model: baseModel,
    recipe: input.recipe,
    train_sft_path: trainSftPath,
    ...(needsPairs ? { train_dpo_path: trainDpoPath } : {}),
    output_dir: outputDir,
    ...(input.packing !== undefined ? { packing: input.packing } : {}),
    ...(input.useLigerKernel !== undefined ? { use_liger_kernel: input.useLigerKernel } : {}),
    ...(input.allowCpuFallback !== undefined ? { allow_cpu_fallback: input.allowCpuFallback } : {}),
    export_gguf: input.exportGguf,
  };
}

export function buildDistillPayload(input: DistillFormInput): DistillOpPayload {
  const captures = splitPathLines(input.capturePathsRaw);
  const workDir = input.workDir.trim();
  const baseModel = input.baseModel.trim();

  if (captures.length === 0) throw new Error("At least one capture JSONL path is required.");
  if (!workDir) throw new Error("Work directory is required.");
  if (!baseModel) throw new Error("Base model is required.");
  if (!Number.isInteger(input.minExamples) || input.minExamples < 1) {
    throw new Error("min_examples must be an integer >= 1.");
  }

  const base: DistillOpPayload = {
    capture_paths: captures,
    work_dir: workDir,
    ...(input.profile ? { profile: input.profile } : {}),
    open_traffic: input.mode === "open_traffic",
    base_model: baseModel,
    recipe: input.recipe,
    secret_policy: input.secretPolicy,
    recover_verified_drafts: input.recoverVerifiedDrafts,
    min_examples: input.minExamples,
    ...(input.checkpointIntervalSteps != null && input.checkpointIntervalSteps > 0
      ? { checkpoint_interval_steps: input.checkpointIntervalSteps }
      : {}),
    ...(input.maxWallSecs != null && input.maxWallSecs >= 60
      ? { max_wall_secs: input.maxWallSecs }
      : {}),
    ...(input.packing !== undefined ? { packing: input.packing } : {}),
    ...(input.useLigerKernel !== undefined ? { use_liger_kernel: input.useLigerKernel } : {}),
    ...(input.allowCpuFallback !== undefined ? { allow_cpu_fallback: input.allowCpuFallback } : {}),
    export_gguf: input.exportGguf,
    dry_run: input.dryRun,
  };

  let withSource: DistillOpPayload = base;
  if (input.mode === "open_traffic") {
    const holdout = input.holdoutTasksPath.trim();
    if (holdout) withSource = { ...base, holdout_tasks_path: holdout };
  } else {
    const tasks = input.tasksPath.trim();
    if (tasks) withSource = { ...base, tasks_path: tasks };
  }

  if (input.exportGguf && input.promoteAutoServe) {
    const baseReport = input.promoteBaseReportPath.trim();
    const promoteTasks = input.promoteTasksPath.trim();
    if (!baseReport || !promoteTasks) {
      throw new Error(
        "Auto-serve promotion requires both base report path and benchmark tasks path.",
      );
    }
    const slotDir = input.promoteSlotDir.trim();
    return {
      ...withSource,
      promote_auto_serve: true,
      promote_base_report_path: baseReport,
      promote_tasks_path: promoteTasks,
      ...(slotDir ? { promote_slot_dir: slotDir } : {}),
    };
  }

  return withSource;
}

export function buildCapturePrunePayload(input: CapturePruneFormInput): CapturePruneOpPayload {
  const path = input.path.trim();
  if (!path) throw new Error("Capture JSONL path is required.");
  const maxAgeDays = parseOptionalPositiveInt(input.maxAgeDays, "Max age (days)");
  if (maxAgeDays === undefined && !input.dropSecrets) {
    throw new Error("Specify max age (days) or enable dropping secret-bearing turns.");
  }
  return {
    path,
    ...(maxAgeDays !== undefined ? { max_age_days: maxAgeDays } : {}),
    drop_secrets: input.dropSecrets,
    check_emails: input.checkEmails,
    dry_run: input.dryRun,
  };
}

export function buildIngestPayload(input: IngestFormInput): IngestOpPayload {
  const inputPaths = splitPathLines(input.inputPathsRaw);
  const outDir = input.outDir.trim();
  if (inputPaths.length === 0) throw new Error("At least one input dataset path is required.");
  if (!outDir) throw new Error("Dataset output directory is required.");
  const valPath = input.valPath.trim();
  const testPath = input.testPath.trim();
  return {
    input_paths: inputPaths,
    out_dir: outDir,
    format: input.format,
    ...(valPath ? { val_path: valPath } : {}),
    ...(testPath ? { test_path: testPath } : {}),
    secret_policy: input.secretPolicy,
    redact_emails: input.redactEmails,
  };
}

export function buildComparePayload(input: CompareFormInput): CompareOpPayload {
  const basePath = input.baseReportPath.trim();
  const tunedPath = input.tunedReportPath.trim();
  if (!basePath || !tunedPath) {
    throw new Error("Both base and tuned evaluation report paths are required.");
  }
  const minSlice = parseOptionalPositiveInt(input.minSliceCount, "Min slice count");
  return {
    base_report_path: basePath,
    tuned_report_path: tunedPath,
    ...(minSlice !== undefined ? { min_slice_count: minSlice } : {}),
  };
}

export function buildGradePayload(input: GradeFormInput): GradeOpPayload {
  const baseUrl = input.baseUrl.trim();
  const model = input.model.trim();
  const tasksPath = input.tasksPath.trim();
  const outPath = input.outPath.trim();
  const splits = input.splits.trim() || "eval,control";
  if (!baseUrl) throw new Error("Endpoint base URL is required.");
  if (!model) throw new Error("Model identifier is required.");
  if (!tasksPath) throw new Error("Benchmark tasks JSONL path is required.");
  if (!outPath) throw new Error("Output report JSON path is required.");
  const modelGguf = input.modelGguf.trim();
  return {
    base_url: baseUrl,
    model,
    tasks_path: tasksPath,
    out_path: outPath,
    ...(modelGguf ? { model_gguf: modelGguf } : {}),
    splits,
    max_tokens: input.maxTokens,
    timeout_secs: input.timeoutSecs,
  };
}

export function buildExportPlanPayload(input: ExportPlanFormInput): ExportPlanOpPayload {
  const baseModel = input.baseModel.trim();
  const adapterDir = input.adapterDir.trim();
  const workDir = input.workDir.trim();
  const quantType = input.quantType.trim() || "Q4_K_M";
  if (!baseModel || !adapterDir || !workDir) {
    throw new Error("Base model, adapter directory, and work directory are required.");
  }
  return {
    base_model: baseModel,
    adapter_dir: adapterDir,
    work_dir: workDir,
    quant_type: quantType,
  };
}

export function buildTestEndpointPayload(input: {
  readonly baseUrl: string;
  readonly model: string;
  readonly prompt: string;
  readonly systemPrompt?: string;
  readonly maxTokens?: number | string;
}): TestEndpointOpPayload {
  const baseUrl = input.baseUrl.trim();
  const model = input.model.trim();
  const prompt = input.prompt.trim();
  if (!baseUrl) throw new Error("Endpoint base URL is required.");
  if (!model) throw new Error("Model identifier is required.");
  if (!prompt) throw new Error("Test prompt is required.");
  const sys = input.systemPrompt?.trim();
  const maxTokens = parseOptionalPositiveInt(input.maxTokens, "Max tokens", 1024);
  return {
    base_url: baseUrl,
    model,
    prompt,
    ...(sys ? { system_prompt: sys } : {}),
    ...(maxTokens !== undefined ? { max_tokens: maxTokens } : {}),
  };
}

export function buildStageHfModelPayload(input: {
  readonly baseReportPath: string;
  readonly tunedReportPath: string;
  readonly outDir: string;
  readonly repoId: string;
  readonly baseModel: string;
  readonly datasetRepoId: string;
  readonly quantGgufName: string;
  readonly adapterDir?: string;
  readonly quantGgufSha256?: string | null;
  readonly quantGgufBytes?: number | null;
  readonly quantizedBy?: string;
}): StageHfModelOpPayload {
  const baseReportPath = input.baseReportPath.trim();
  const tunedReportPath = input.tunedReportPath.trim();
  const outDir = input.outDir.trim();
  const repoId = input.repoId.trim();
  const baseModel = input.baseModel.trim();
  const datasetRepoId = input.datasetRepoId.trim();
  const quantGgufName = input.quantGgufName.trim();
  if (
    !baseReportPath ||
    !tunedReportPath ||
    !outDir ||
    !repoId ||
    !baseModel ||
    !datasetRepoId ||
    !quantGgufName
  ) {
    throw new Error(
      "Base/tuned reports, output directory, repo ID, base model, dataset repo ID, and GGUF filename are required.",
    );
  }
  const adapterDir = input.adapterDir?.trim();
  const sha = input.quantGgufSha256?.trim();
  const quantBy = input.quantizedBy?.trim();
  return {
    base_report_path: baseReportPath,
    tuned_report_path: tunedReportPath,
    out_dir: outDir,
    repo_id: repoId,
    base_model: baseModel,
    dataset_repo_id: datasetRepoId,
    quant_gguf_name: quantGgufName,
    ...(adapterDir ? { adapter_dir: adapterDir } : {}),
    ...(sha ? { quant_gguf_sha256: sha } : {}),
    ...(input.quantGgufBytes != null && input.quantGgufBytes > 0
      ? { quant_gguf_bytes: input.quantGgufBytes }
      : {}),
    ...(quantBy ? { quantized_by: quantBy } : {}),
  };
}

export function buildStageHfDatasetPayload(input: {
  readonly preparedDir: string;
  readonly tasksPath: string;
  readonly outDir: string;
  readonly repoId: string;
  readonly modelRepoId?: string;
  readonly domainSummary?: string;
  readonly captureNote?: string;
}): StageHfDatasetOpPayload {
  const preparedDir = input.preparedDir.trim();
  const tasksPath = input.tasksPath.trim();
  const outDir = input.outDir.trim();
  const repoId = input.repoId.trim();
  if (!preparedDir || !tasksPath || !outDir || !repoId) {
    throw new Error("Prepared directory, benchmark tasks path, output directory, and repo ID are required.");
  }
  const modelRepoId = input.modelRepoId?.trim();
  const domainSummary = input.domainSummary?.trim();
  const captureNote = input.captureNote?.trim();
  return {
    prepared_dir: preparedDir,
    tasks_path: tasksPath,
    out_dir: outDir,
    repo_id: repoId,
    ...(modelRepoId ? { model_repo_id: modelRepoId } : {}),
    ...(domainSummary ? { domain_summary: domainSummary } : {}),
    ...(captureNote ? { capture_note: captureNote } : {}),
  };
}

export function buildPromotePayload(input: {
  readonly candidateGguf: string;
  readonly baseReportPath: string;
  readonly tunedReportPath: string;
  readonly slotDir?: string;
  readonly allowUnverifiedDigest?: boolean;
}): PromoteOpPayload {
  const candidateGguf = input.candidateGguf.trim();
  const baseReportPath = input.baseReportPath.trim();
  const tunedReportPath = input.tunedReportPath.trim();
  if (!candidateGguf || !baseReportPath || !tunedReportPath) {
    throw new Error("Candidate GGUF path, base report path, and tuned report path are required.");
  }
  const slotDir = input.slotDir?.trim();
  return {
    candidate_gguf: candidateGguf,
    base_report_path: baseReportPath,
    tuned_report_path: tunedReportPath,
    ...(slotDir ? { slot_dir: slotDir } : {}),
    ...(input.allowUnverifiedDigest ? { allow_unverified_digest: true } : {}),
  };
}
