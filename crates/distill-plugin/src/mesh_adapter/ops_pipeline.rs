//! Registration of export, grading, promotion, capture maintenance, bundle verification, and one-shot distill operations.

use std::path::{Path, PathBuf};
use std::str::FromStr;

use distill_core::{
    DistillProfileConfig, DraftRecovery, JobSpec, PrepareOptions, ProfileStore, SecretPolicy,
    Split, TrainRecipe, VerificationMode, inspect_capture_file, prune_capture_file,
};
use distill_export::{
    DatasetStageSpec, ExportBackend, ModelStageSpec, build_export_plan, inspect_promoted_slot,
    promote_verified_if_go, rollback_promotion, stage_dataset_repo, stage_model_repo,
    verify_bundle_manifest,
};
use distill_verify::{
    EvalReport, GateThresholds, evaluate_reports_go_no_go, validate_matched_cohort,
    validate_report_summary,
};
use mesh_llm_plugin::{OperationRouter, PluginError, json_schema_operation};
use serde_json::{Value, json};

use crate::discover::discover_local_paths;
use crate::distill_flow::{
    DistillExecMode, DistillOptions, DistillRunMode, resolve_distill_source, run_distill_async,
};
use crate::eval_client::{
    ChatProbeOptions, GradeEndpointOptions, evaluate_endpoint, probe_chat_endpoint,
    write_eval_report,
};
use crate::hf_search::{HfSearchKind, search_hf_hub};
use crate::hw_probe::{resolve_profile_config_with_python, run_preflight};
use crate::paths::default_promoted_slot_dir;
use crate::post_train::PostTrainOptions;
use crate::reports::list_discovered_reports;
use crate::setup_worker::{SetupBackend, SetupWorkerOptions, execute_setup_worker};
use crate::supervisor::TrainerSupervisor;

use super::ai_guide::build_workflow_guide;
use super::args::{
    CaptureInspectOpArgs, CapturePruneOpArgs, DeleteProfileOpArgs, DistillOpArgs, EmptyArgs,
    ExportPlanOpArgs, GradeOpArgs, ListReportsOpArgs, PromoteOpArgs, RollbackOpArgs,
    SaveProfileOpArgs, SearchHfOpArgs, SetupWorkerOpArgs, SlotStatusOpArgs, StageHfDatasetOpArgs,
    StageHfModelOpArgs, TestEndpointOpArgs, VerifyBundleOpArgs, WorkflowGuideOpArgs,
    trim_non_blank,
};

pub(super) fn register_export_and_eval_ops(router: &mut OperationRouter) {
    register_export_and_grade_ops(router);
    register_promote_and_rollback_ops(router);
    register_capture_and_slot_ops(router);
}

fn register_export_and_grade_ops(router: &mut OperationRouter) {
    router.add_json::<ExportPlanOpArgs, Value, _>(
        json_schema_operation::<ExportPlanOpArgs>(
            "export_plan",
            "Construct a deterministic SafeTensors -> BF16 GGUF -> quantized GGUF export plan.",
        ),
        move |args, _ctx| {
            Box::pin(async move {
                let plan = build_export_plan(
                    &args.base_model,
                    None,
                    &PathBuf::from(args.adapter_dir),
                    &PathBuf::from(args.work_dir),
                    &args.quant_type,
                    None,
                    &ExportBackend::SkippyQuantize {
                        bin: PathBuf::from("skippy-quantize"),
                    },
                )
                .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                serde_json::to_value(plan).map_err(|e| PluginError::internal(e.to_string()))
            })
        },
    );

    router.add_json::<GradeOpArgs, Value, _>(
        json_schema_operation::<GradeOpArgs>(
            "grade",
            "Evaluate a live OpenAI-compatible inference endpoint on eval,control benchmark splits.",
        ),
        move |args, _ctx| {
            Box::pin(async move {
                if args.timeout_secs == 0 {
                    return Err(PluginError::invalid_params("timeout_secs must be >= 1"));
                }
                let parsed_splits: Vec<Split> = args
                    .splits
                    .split(',')
                    .map(str::trim)
                    .filter(|s| !s.is_empty())
                    .map(Split::from_str)
                    .collect::<std::result::Result<Vec<_>, _>>()
                    .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                if parsed_splits.is_empty() {
                    return Err(PluginError::invalid_params(
                        "splits must name at least one split",
                    ));
                }
                let summary = tokio::task::spawn_blocking(move || -> Result<Value, String> {
                    let model_gguf = args.model_gguf.map(PathBuf::from);
                    let tasks_path = PathBuf::from(args.tasks_path);
                    let report = evaluate_endpoint(&GradeEndpointOptions {
                        base_url: &args.base_url,
                        model: &args.model,
                        model_gguf: model_gguf.as_deref(),
                        tasks_path: &tasks_path,
                        splits: &parsed_splits,
                        max_tokens: args.max_tokens,
                        timeout_secs: args.timeout_secs,
                        api_key: None,
                    })
                    .map_err(|e| e.to_string())?;
                    write_eval_report(&report, PathBuf::from(&args.out_path))
                        .map_err(|e| e.to_string())?;
                    serde_json::to_value(&report.summary).map_err(|e| e.to_string())
                })
                .await
                .map_err(|e| PluginError::internal(format!("grade join failed: {e}")))?
                .map_err(PluginError::invalid_params)?;
                Ok(summary)
            })
        },
    );
}

fn register_promote_and_rollback_ops(router: &mut OperationRouter) {
    router.add_json::<PromoteOpArgs, Value, _>(
        json_schema_operation::<PromoteOpArgs>(
            "promote",
            "Atomically promote a candidate GGUF into slot_dir/active.json iff Base vs. Tuned passes #2575 Go/No-Go gates.",
        ),
        move |args, _ctx| {
            Box::pin(async move {
                let res = tokio::task::spawn_blocking(move || -> Result<Value, String> {
                    let base_raw = std::fs::read_to_string(&args.base_report_path)
                        .map_err(|e| format!("read base report: {e}"))?;
                    let tuned_raw = std::fs::read_to_string(&args.tuned_report_path)
                        .map_err(|e| format!("read tuned report: {e}"))?;
                    let base: EvalReport = serde_json::from_str(&base_raw)
                        .map_err(|e| format!("parse base report: {e}"))?;
                    let tuned: EvalReport = serde_json::from_str(&tuned_raw)
                        .map_err(|e| format!("parse tuned report: {e}"))?;
                    validate_report_summary(&base)
                        .map_err(|r| format!("invalid base report summary: {r}"))?;
                    validate_report_summary(&tuned)
                        .map_err(|r| format!("invalid tuned report summary: {r}"))?;
                    validate_matched_cohort(&base, &tuned)
                        .map_err(|r| format!("cohort mismatch: {r}"))?;
                    if !args.allow_unverified_digest {
                        if tuned.tasks_sha256.is_none() {
                            return Err("refusing promotion: reports lack tasks_sha256".to_string());
                        }
                        if tuned.model_sha256.is_none() {
                            return Err(
                                "refusing promotion: tuned report lacks model_sha256".to_string()
                            );
                        }
                    }
                    let verdict =
                        evaluate_reports_go_no_go(&base, &tuned, GateThresholds::default());
                    let slot_dir = args
                        .slot_dir
                        .filter(|s| !s.trim().is_empty())
                        .map_or_else(default_promoted_slot_dir, PathBuf::from);
                    let slot = promote_verified_if_go(
                        args.candidate_gguf,
                        &verdict,
                        tuned.model_sha256.as_deref(),
                        slot_dir,
                    )
                    .map_err(|e| e.to_string())?;
                    Ok(json!({ "slot": slot, "verdict": verdict }))
                })
                .await
                .map_err(|e| PluginError::internal(format!("promote join failed: {e}")))?
                .map_err(PluginError::invalid_params)?;
                Ok(res)
            })
        },
    );

    router.add_json_default::<RollbackOpArgs, Value, _>(
        json_schema_operation::<RollbackOpArgs>(
            "rollback",
            "Atomically roll back slot_dir/active.json to the previous verified promoted GGUF.",
        ),
        move |args, _ctx| {
            Box::pin(async move {
                let slot = tokio::task::spawn_blocking(move || {
                    let slot_dir = args
                        .slot_dir
                        .filter(|s| !s.trim().is_empty())
                        .map_or_else(default_promoted_slot_dir, PathBuf::from);
                    rollback_promotion(slot_dir)
                })
                .await
                .map_err(|e| PluginError::internal(format!("rollback join failed: {e}")))?
                .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                serde_json::to_value(slot).map_err(|e| PluginError::internal(e.to_string()))
            })
        },
    );
}

fn register_capture_and_slot_ops(router: &mut OperationRouter) {
    router.add_json_default::<SlotStatusOpArgs, Value, _>(
        json_schema_operation::<SlotStatusOpArgs>(
            "slot_status",
            "Inspect active promoted GGUF metadata, SHA-256 verification, and rollback availability.",
        ),
        move |args, _ctx| {
            Box::pin(async move {
                let status = tokio::task::spawn_blocking(move || {
                    let slot_dir = args
                        .slot_dir
                        .filter(|s| !s.trim().is_empty())
                        .map_or_else(default_promoted_slot_dir, PathBuf::from);
                    inspect_promoted_slot(slot_dir, !args.no_verify_sha256)
                })
                .await
                .map_err(|e| PluginError::internal(format!("slot_status join failed: {e}")))?
                .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                serde_json::to_value(status).map_err(|e| PluginError::internal(e.to_string()))
            })
        },
    );

    router.add_json::<CaptureInspectOpArgs, Value, _>(
        json_schema_operation::<CaptureInspectOpArgs>(
            "capture_inspect",
            "Inspect turn counts, timestamps, and secret hits in a #3298 capture JSONL log.",
        ),
        move |args, _ctx| {
            Box::pin(async move {
                let summary = tokio::task::spawn_blocking(move || {
                    inspect_capture_file(PathBuf::from(args.path), args.check_emails)
                })
                .await
                .map_err(|e| PluginError::internal(format!("capture_inspect join failed: {e}")))?
                .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                serde_json::to_value(summary).map_err(|e| PluginError::internal(e.to_string()))
            })
        },
    );

    router.add_json::<CapturePruneOpArgs, Value, _>(
        json_schema_operation::<CapturePruneOpArgs>(
            "capture_prune",
            "Atomically prune old or secret-bearing turns from a #3298 capture JSONL log.",
        ),
        move |args, _ctx| {
            Box::pin(async move {
                if args.max_age_days.is_none() && !args.drop_secrets {
                    return Err(PluginError::invalid_params(
                        "specify at least one of max_age_days or drop_secrets",
                    ));
                }
                let summary = tokio::task::spawn_blocking(move || {
                    prune_capture_file(
                        PathBuf::from(args.path),
                        args.max_age_days,
                        args.drop_secrets,
                        args.check_emails,
                        args.dry_run,
                    )
                })
                .await
                .map_err(|e| PluginError::internal(format!("capture_prune join failed: {e}")))?
                .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                serde_json::to_value(summary).map_err(|e| PluginError::internal(e.to_string()))
            })
        },
    );

    router.add_json::<VerifyBundleOpArgs, Value, _>(
        json_schema_operation::<VerifyBundleOpArgs>(
            "verify_bundle",
            "Cryptographically verify a #1923 bundle-manifest.json against adapter, fused SafeTensors, tokenizer, and GGUF artifacts.",
        ),
        move |args, _ctx| {
            Box::pin(async move {
                let raw_path = args.path.trim().to_string();
                if raw_path.is_empty() {
                    return Err(PluginError::invalid_params("path must be non-empty"));
                }
                let report = tokio::task::spawn_blocking(move || {
                    verify_bundle_manifest(&PathBuf::from(raw_path))
                })
                .await
                .map_err(|e| PluginError::internal(format!("verify_bundle join failed: {e}")))?
                .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                serde_json::to_value(report).map_err(|e| PluginError::internal(e.to_string()))
            })
        },
    );
}

fn build_distill_post_train(args: &DistillOpArgs, export_gguf: bool) -> PostTrainOptions {
    PostTrainOptions {
        export_gguf,
        skippy_quantize_bin: None,
        promote_base_report: trim_non_blank(args.promote_base_report_path.clone())
            .map(PathBuf::from),
        promote_tuned_report: trim_non_blank(args.promote_tuned_report_path.clone())
            .map(PathBuf::from),
        promote_eval_url: trim_non_blank(args.promote_eval_base_url.clone()),
        promote_auto_serve: args.promote_auto_serve,
        promote_eval_ctx_size: args.promote_eval_ctx_size,
        promote_mesh_llm_bin: None,
        promote_tasks: trim_non_blank(args.promote_tasks_path.clone()).map(PathBuf::from),
        promote_slot_dir: trim_non_blank(args.promote_slot_dir.clone()).map(PathBuf::from),
    }
}

fn build_distill_prepare_options(
    args: &DistillOpArgs,
    prof: Option<&DistillProfileConfig>,
) -> Result<PrepareOptions, PluginError> {
    let secret_policy =
        SecretPolicy::from_str(args.secret_policy.trim()).map_err(PluginError::invalid_params)?;
    let recover_verified_drafts = args
        .recover_verified_drafts
        .unwrap_or_else(|| prof.is_some_and(|p| p.recover_verified_drafts));
    Ok(PrepareOptions {
        min_drafts: args.min_drafts,
        verification: if args.no_grade_filter {
            VerificationMode::Unfiltered
        } else {
            VerificationMode::RequireScore {
                min_score: args.min_score,
            }
        },
        draft_recovery: if recover_verified_drafts {
            DraftRecovery::RecoverVerified
        } else {
            DraftRecovery::Disabled
        },
        secret_policy,
        redact_emails: args.redact_emails,
    })
}

fn build_distill_options(
    args: DistillOpArgs,
    jobs_dir: &Path,
    worker_python: &Path,
) -> Result<DistillOptions, PluginError> {
    let captures: Vec<PathBuf> = args
        .capture_paths
        .iter()
        .map(|p| p.trim().to_string())
        .filter(|p| !p.is_empty())
        .map(PathBuf::from)
        .collect();
    if captures.is_empty() {
        return Err(PluginError::invalid_params(
            "capture_paths must contain at least one path",
        ));
    }
    let work_dir = args.work_dir.trim();
    if work_dir.is_empty() {
        return Err(PluginError::invalid_params("work_dir must be non-empty"));
    }
    let prof = match trim_non_blank(args.profile.clone()).as_deref() {
        Some(raw) => Some(
            resolve_profile_config_with_python(jobs_dir, Some(worker_python), raw)
                .map_err(|e| PluginError::invalid_params(e.to_string()))?,
        ),
        None => None,
    };
    let recipe = match trim_non_blank(args.recipe.clone()).as_deref() {
        Some(raw) => Some(TrainRecipe::from_str(raw).map_err(PluginError::invalid_params)?),
        None => prof.as_ref().map(|p| p.recipe),
    };
    let prepare = build_distill_prepare_options(&args, prof.as_ref())?;
    let source = resolve_distill_source(
        args.open_traffic,
        trim_non_blank(args.tasks_path.clone()).map(PathBuf::from),
        trim_non_blank(args.holdout_tasks_path.clone()).map(PathBuf::from),
    )
    .map_err(|e| PluginError::invalid_params(e.to_string()))?;
    let export_gguf = args
        .export_gguf
        .unwrap_or_else(|| prof.as_ref().is_some_and(|p| p.export_gguf));
    let post_train = build_distill_post_train(&args, export_gguf);
    Ok(DistillOptions {
        captures,
        source,
        prepare,
        work_dir: PathBuf::from(work_dir),
        base_model: trim_non_blank(args.base_model).unwrap_or_else(|| {
            prof.as_ref()
                .map_or("Qwen/Qwen3-4B", |p| p.base_model.as_str())
                .to_string()
        }),
        base_model_revision: trim_non_blank(args.base_model_revision),
        recipe,
        min_examples: args.min_examples,
        max_seq_len: args.max_seq_len.unwrap_or_else(|| {
            prof.as_ref()
                .map_or(JobSpec::DEFAULT_MAX_SEQ_LEN, |p| p.max_seq_len)
        }),
        lora_r: args
            .lora_r
            .unwrap_or_else(|| prof.as_ref().map_or(JobSpec::DEFAULT_LORA_R, |p| p.lora_r)),
        lora_alpha: args.lora_alpha.unwrap_or_else(|| {
            prof.as_ref()
                .map_or(JobSpec::DEFAULT_LORA_ALPHA, |p| p.lora_alpha)
        }),
        checkpoint_interval_steps: args
            .checkpoint_interval_steps
            .or_else(|| prof.as_ref().map(|p| p.checkpoint_interval_steps)),
        max_wall_secs: args
            .max_wall_secs
            .or_else(|| prof.as_ref().map(|p| p.max_wall_secs)),
        quant_type: trim_non_blank(args.quant_type)
            .or_else(|| prof.as_ref().map(|p| p.quant_type.clone())),
        license: trim_non_blank(args.license),
        packing: args
            .packing
            .unwrap_or_else(|| prof.as_ref().is_some_and(|p| p.packing)),
        use_liger_kernel: args
            .use_liger_kernel
            .unwrap_or_else(|| prof.as_ref().is_some_and(|p| p.use_liger_kernel)),
        allow_cpu_fallback: args
            .allow_cpu_fallback
            .unwrap_or_else(|| prof.as_ref().is_some_and(|p| p.allow_cpu_fallback)),
        post_train,
        run_mode: if args.dry_run {
            DistillRunMode::DryRun
        } else {
            DistillRunMode::Execute
        },
    })
}

pub(super) fn register_distill_op(router: &mut OperationRouter, supervisor: TrainerSupervisor) {
    router.add_json::<DistillOpArgs, Value, _>(
        json_schema_operation::<DistillOpArgs>(
            "distill",
            "Run one-shot #2575/#1923 distillation (prepare -> min_examples yield gate -> plan -> start preemptible job, or side-effect-free dry_run).",
        ),
        move |args, _ctx| {
            let sup = supervisor.clone();
            Box::pin(async move {
                let jobs_dir = sup.jobs_dir();
                let worker_py = sup.worker_python();
                let opts = tokio::task::spawn_blocking(move || {
                    build_distill_options(args, &jobs_dir, &worker_py)
                })
                .await
                .map_err(|e| PluginError::internal(format!("distill options join failed: {e}")))??;
                let report = run_distill_async(opts, sup, DistillExecMode::StartDetached)
                    .await
                    .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                serde_json::to_value(report).map_err(|e| PluginError::internal(e.to_string()))
            })
        },
    );
}

pub(super) fn register_profile_ops(router: &mut OperationRouter, supervisor: TrainerSupervisor) {
    let list_sup = supervisor.clone();
    router.add_json_default::<EmptyArgs, Value, _>(
        json_schema_operation::<EmptyArgs>(
            "list_profiles",
            "List built-in and user-saved hardware training profiles from profiles.json.",
        ),
        move |_args, _ctx| {
            let jobs_dir = list_sup.jobs_dir();
            Box::pin(async move {
                let profiles = tokio::task::spawn_blocking(move || {
                    ProfileStore::for_jobs_dir(&jobs_dir).list()
                })
                .await
                .map_err(|e| PluginError::internal(format!("list_profiles join failed: {e}")))?
                .map_err(|e| PluginError::internal(e.to_string()))?;
                Ok(json!({ "profiles": profiles }))
            })
        },
    );

    let save_sup = supervisor.clone();
    router.add_json::<SaveProfileOpArgs, Value, _>(
        json_schema_operation::<SaveProfileOpArgs>(
            "save_profile",
            "Create or update a persistent hardware training profile in profiles.json.",
        ),
        move |args, _ctx| {
            let jobs_dir = save_sup.jobs_dir();
            Box::pin(async move {
                let recipe = TrainRecipe::from_str(args.recipe.trim())
                    .map_err(PluginError::invalid_params)?;
                let secret_policy = SecretPolicy::from_str(args.secret_policy.trim())
                    .map_err(PluginError::invalid_params)?;
                let cfg = DistillProfileConfig {
                    id: args.id,
                    label: args.label,
                    hardware_hint: args.hardware_hint,
                    builtin: false,
                    base_model: args.base_model,
                    recipe,
                    secret_policy,
                    recover_verified_drafts: args.recover_verified_drafts,
                    min_examples: args.min_examples,
                    max_seq_len: args.max_seq_len,
                    lora_r: args.lora_r,
                    lora_alpha: args.lora_alpha,
                    checkpoint_interval_steps: args.checkpoint_interval_steps,
                    max_wall_secs: args.max_wall_secs,
                    quant_type: args.quant_type,
                    export_gguf: args.export_gguf,
                    packing: args.packing,
                    use_liger_kernel: args.use_liger_kernel,
                    allow_cpu_fallback: args.allow_cpu_fallback,
                };
                let (saved, profiles) = tokio::task::spawn_blocking(move || {
                    let store = ProfileStore::for_jobs_dir(&jobs_dir);
                    let saved = store.save(cfg)?;
                    let profiles = store.list()?;
                    Ok::<_, distill_core::ProfileError>((saved, profiles))
                })
                .await
                .map_err(|e| PluginError::internal(format!("save_profile join failed: {e}")))?
                .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                Ok(json!({ "profile": saved, "profiles": profiles }))
            })
        },
    );

    let del_sup = supervisor;
    router.add_json::<DeleteProfileOpArgs, Value, _>(
        json_schema_operation::<DeleteProfileOpArgs>(
            "delete_profile",
            "Delete a custom profile or reset an overridden built-in profile back to factory defaults.",
        ),
        move |args, _ctx| {
            let jobs_dir = del_sup.jobs_dir();
            Box::pin(async move {
                let outcome = tokio::task::spawn_blocking(move || {
                    ProfileStore::for_jobs_dir(&jobs_dir).delete(&args.id)
                })
                .await
                .map_err(|e| PluginError::internal(format!("delete_profile join failed: {e}")))?
                .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                serde_json::to_value(outcome).map_err(|e| PluginError::internal(e.to_string()))
            })
        },
    );
}

pub(super) fn register_ai_and_discovery_ops(
    router: &mut OperationRouter,
    supervisor: TrainerSupervisor,
    mesh_llm_bin: String,
) {
    register_workflow_guide_op(router, supervisor.clone(), mesh_llm_bin);
    register_reports_and_hub_ops(router, supervisor.clone());
    register_stage_hf_model_op(router);
    register_stage_hf_dataset_op(router);
    register_discover_and_setup_ops(router, supervisor);
}

fn register_workflow_guide_op(
    router: &mut OperationRouter,
    supervisor: TrainerSupervisor,
    mesh_llm_bin: String,
) {
    router.add_json_default::<WorkflowGuideOpArgs, Value, _>(
        json_schema_operation::<WorkflowGuideOpArgs>(
            "workflow_guide",
            "[Read-only] Return live host/job/slot summary, deterministic ordered recommended_next_steps, and the distillation workflow playbook.",
        ),
        move |args, _ctx| {
            let sup = supervisor.clone();
            let mesh_bin = mesh_llm_bin.clone();
            Box::pin(async move {
                let st = sup.status().await;
                let jobs_dir = sup.jobs_dir();
                let py_bin = sup.worker_python().display().to_string();
                let include_md = args.include_guide_markdown;
                let guide = tokio::task::spawn_blocking(move || {
                    let jobs = sup
                        .open_store()
                        .and_then(|s| s.list())
                        .unwrap_or_default();
                    let preflight = run_preflight(&mesh_bin, &py_bin);
                    let slot_dir = default_promoted_slot_dir();
                    let slot = inspect_promoted_slot(&slot_dir, false).unwrap_or(
                        distill_export::PromotedSlotStatus {
                            slot_dir,
                            has_active: false,
                            active_gguf: None,
                            active_file_exists: false,
                            active_file_bytes: None,
                            active_sha256: None,
                            active_sha256_verified: None,
                            previous_gguf: None,
                            rollback_available: false,
                        },
                    );
                    let discovered = discover_local_paths(&jobs_dir);
                    build_workflow_guide(&st, &preflight, &jobs, &slot, &discovered, include_md)
                })
                .await
                .map_err(|e| PluginError::internal(format!("workflow_guide join failed: {e}")))?;
                serde_json::to_value(guide).map_err(|e| PluginError::internal(e.to_string()))
            })
        },
    );
}

fn register_reports_and_hub_ops(router: &mut OperationRouter, supervisor: TrainerSupervisor) {
    router.add_json_default::<ListReportsOpArgs, Value, _>(
        json_schema_operation::<ListReportsOpArgs>(
            "list_reports",
            "[Read-only] Discover and rank evaluation JSON reports by eval strict-pass % and reasoning score.",
        ),
        move |args, _ctx| {
            let jobs_dir = supervisor.jobs_dir();
            Box::pin(async move {
                let extra = args.extra_paths;
                let reports = tokio::task::spawn_blocking(move || {
                    list_discovered_reports(&jobs_dir, &extra)
                })
                .await
                .map_err(|e| PluginError::internal(format!("list_reports join failed: {e}")))?;
                Ok(json!({ "reports": reports }))
            })
        },
    );

    router.add_json::<TestEndpointOpArgs, Value, _>(
        json_schema_operation::<TestEndpointOpArgs>(
            "test_endpoint",
            "[Read-only] Send one bounded smoke-test prompt to a loopback http:// or https:// OpenAI-compatible /v1 endpoint.",
        ),
        move |args, _ctx| {
            Box::pin(async move {
                if args.prompt.trim().is_empty() {
                    return Err(PluginError::invalid_params("prompt must not be empty"));
                }
                if args.model.trim().is_empty() {
                    return Err(PluginError::invalid_params("model must not be empty"));
                }
                let result = tokio::task::spawn_blocking(move || {
                    probe_chat_endpoint(&ChatProbeOptions {
                        base_url: &args.base_url,
                        model: args.model.trim(),
                        prompt: args.prompt.trim(),
                        system_prompt: args.system_prompt.as_deref(),
                        max_tokens: args.max_tokens,
                        timeout_secs: args.timeout_secs,
                        api_key: None,
                    })
                })
                .await
                .map_err(|e| PluginError::internal(format!("test_endpoint join failed: {e}")))?
                .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                serde_json::to_value(result).map_err(|e| PluginError::internal(e.to_string()))
            })
        },
    );

    router.add_json::<SearchHfOpArgs, Value, _>(
        json_schema_operation::<SearchHfOpArgs>(
            "search_hf",
            "[Read-only] Search public Hugging Face Hub models or datasets by keyword.",
        ),
        move |args, _ctx| {
            Box::pin(async move {
                let kind = match trim_non_blank(args.kind).as_deref() {
                    None | Some("models") => HfSearchKind::Models,
                    Some("datasets") => HfSearchKind::Datasets,
                    Some(other) => {
                        return Err(PluginError::invalid_params(format!(
                            "invalid kind {other:?} (expected 'models' or 'datasets')"
                        )));
                    }
                };
                let query = args.query;
                let limit = args.limit;
                let items = tokio::task::spawn_blocking(move || search_hf_hub(&query, kind, limit))
                    .await
                    .map_err(|e| PluginError::internal(format!("search_hf join failed: {e}")))?
                    .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                Ok(json!({ "kind": kind, "items": items }))
            })
        },
    );
}

fn shell_quote_display(arg: &str) -> String {
    if !arg.is_empty()
        && arg
            .chars()
            .all(|c| c.is_ascii_alphanumeric() || matches!(c, '/' | '.' | '_' | '-' | ':' | '+'))
    {
        arg.to_string()
    } else {
        format!("'{}'", arg.replace('\'', "'\\''"))
    }
}

fn register_stage_hf_model_op(router: &mut OperationRouter) {
    router.add_json::<StageHfModelOpArgs, Value, _>(
        json_schema_operation::<StageHfModelOpArgs>(
            "stage_hf_model",
            "[Mutating] Stage a sanitized Hugging Face model repository directory locally without uploading.",
        ),
        move |args, _ctx| {
            Box::pin(async move {
                let base_report_raw = args.base_report_path.trim().to_string();
                let tuned_report_raw = args.tuned_report_path.trim().to_string();
                let repo_id = args.repo_id.trim().to_string();
                let base_model = args.base_model.trim().to_string();
                let dataset_repo_id = args.dataset_repo_id.trim().to_string();
                let quant_gguf_name = args.quant_gguf_name.trim().to_string();
                let out_dir_raw = args.out_dir.trim().to_string();
                if base_report_raw.is_empty()
                    || tuned_report_raw.is_empty()
                    || repo_id.is_empty()
                    || base_model.is_empty()
                    || dataset_repo_id.is_empty()
                    || quant_gguf_name.is_empty()
                    || out_dir_raw.is_empty()
                {
                    return Err(PluginError::invalid_params(
                        "base_report_path, tuned_report_path, repo_id, base_model, dataset_repo_id, quant_gguf_name, and out_dir are required",
                    ));
                }
                if repo_id.chars().any(|c| c.is_whitespace() || c.is_control()) {
                    return Err(PluginError::invalid_params(
                        "repo_id must not contain whitespace or control characters",
                    ));
                }
                let spec = ModelStageSpec {
                    base_report: PathBuf::from(base_report_raw),
                    tuned_report: PathBuf::from(tuned_report_raw),
                    teacher_report: None,
                    run_config_path: None,
                    dpo_config_path: None,
                    adapter_dir: trim_non_blank(args.adapter_dir).map(PathBuf::from),
                    quant_gguf_name,
                    quant_gguf_sha256: trim_non_blank(args.quant_gguf_sha256),
                    quant_gguf_bytes: args.quant_gguf_bytes,
                    export_method: None,
                    out_dir: PathBuf::from(out_dir_raw),
                    repo_id: repo_id.clone(),
                    base_model,
                    dataset_repo_id,
                    base_edge_repo_id: None,
                    quantized_by: trim_non_blank(args.quantized_by),
                    source_repo_url: "https://github.com/Mesh-LLM/distill-plugin".to_string(),
                };
                let staged_dir = tokio::task::spawn_blocking(move || stage_model_repo(&spec))
                    .await
                    .map_err(|e| PluginError::internal(format!("stage_hf_model join failed: {e}")))?
                    .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                let staged_str = staged_dir.display().to_string();
                let upload_cmd = format!(
                    "hf upload {} {} --repo-type model",
                    shell_quote_display(&repo_id),
                    shell_quote_display(&staged_str)
                );
                Ok(json!({
                    "staged_dir": staged_str,
                    "repo_id": repo_id,
                    "upload_cmd": upload_cmd,
                }))
            })
        },
    );
}

fn register_stage_hf_dataset_op(router: &mut OperationRouter) {
    router.add_json::<StageHfDatasetOpArgs, Value, _>(
        json_schema_operation::<StageHfDatasetOpArgs>(
            "stage_hf_dataset",
            "[Mutating] Stage a sanitized Hugging Face dataset repository directory locally without uploading.",
        ),
        move |args, _ctx| {
            Box::pin(async move {
                let prepared_raw = args.prepared_dir.trim().to_string();
                let tasks_raw = args.tasks_path.trim().to_string();
                let out_dir_raw = args.out_dir.trim().to_string();
                let repo_id = args.repo_id.trim().to_string();
                if prepared_raw.is_empty()
                    || tasks_raw.is_empty()
                    || out_dir_raw.is_empty()
                    || repo_id.is_empty()
                {
                    return Err(PluginError::invalid_params(
                        "prepared_dir, tasks_path, out_dir, and repo_id are required",
                    ));
                }
                if repo_id.chars().any(|c| c.is_whitespace() || c.is_control()) {
                    return Err(PluginError::invalid_params(
                        "repo_id must not contain whitespace or control characters",
                    ));
                }
                let spec = DatasetStageSpec {
                    prepared_dir: PathBuf::from(prepared_raw),
                    tasks_path: PathBuf::from(tasks_raw),
                    eval_reports: Vec::new(),
                    out_dir: PathBuf::from(out_dir_raw),
                    repo_id: repo_id.clone(),
                    model_repo_id: trim_non_blank(args.model_repo_id),
                    source_repo_url: "https://github.com/Mesh-LLM/distill-plugin".to_string(),
                    domain_summary: trim_non_blank(args.domain_summary),
                    capture_note: trim_non_blank(args.capture_note),
                };
                let staged_dir = tokio::task::spawn_blocking(move || stage_dataset_repo(&spec))
                    .await
                    .map_err(|e| {
                        PluginError::internal(format!("stage_hf_dataset join failed: {e}"))
                    })?
                    .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                let staged_str = staged_dir.display().to_string();
                let upload_cmd = format!(
                    "hf upload {} {} --repo-type dataset",
                    shell_quote_display(&repo_id),
                    shell_quote_display(&staged_str)
                );
                Ok(json!({
                    "staged_dir": staged_str,
                    "repo_id": repo_id,
                    "upload_cmd": upload_cmd,
                }))
            })
        },
    );
}

fn register_discover_and_setup_ops(router: &mut OperationRouter, supervisor: TrainerSupervisor) {
    router.add_json_default::<EmptyArgs, Value, _>(
        json_schema_operation::<EmptyArgs>(
            "discover_paths",
            "Discover local MoA capture JSONL files, evaluation report JSON files, and benchmark task suites under safe bounded roots.",
        ),
        move |_args, _ctx| {
            let jobs_dir = supervisor.jobs_dir();
            Box::pin(async move {
                let found = tokio::task::spawn_blocking(move || discover_local_paths(&jobs_dir))
                    .await
                    .map_err(|e| {
                        PluginError::internal(format!("discover_paths join failed: {e}"))
                    })?;
                serde_json::to_value(found).map_err(|e| PluginError::internal(e.to_string()))
            })
        },
    );

    router.add_json_default::<SetupWorkerOpArgs, Value, _>(
        json_schema_operation::<SetupWorkerOpArgs>(
            "setup_worker",
            "Bootstrap or inspect the managed isolated Python training virtual environment (CUDA or Apple Silicon MLX).",
        ),
        move |args, _ctx| {
            Box::pin(async move {
                let backend = match trim_non_blank(args.backend).as_deref() {
                    None | Some("auto") => SetupBackend::Auto,
                    Some("cuda") => SetupBackend::Cuda,
                    Some("mlx") => SetupBackend::Mlx,
                    Some(other) => {
                        return Err(PluginError::invalid_params(format!(
                            "invalid backend {other:?} (expected 'auto', 'cuda', or 'mlx')"
                        )));
                    }
                };
                let torch_index_url = trim_non_blank(args.torch_index_url);
                if let Some(ref url) = torch_index_url
                    && !url.starts_with("https://")
                {
                    return Err(PluginError::invalid_params(
                        "torch_index_url must use https://",
                    ));
                }
                let opts = SetupWorkerOptions {
                    backend,
                    venv_dir: None,
                    base_python: None,
                    torch_index_url,
                    dry_run: args.dry_run,
                };
                let plan = tokio::task::spawn_blocking(move || execute_setup_worker(&opts))
                    .await
                    .map_err(|e| PluginError::internal(format!("setup_worker join failed: {e}")))?
                    .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                serde_json::to_value(plan).map_err(|e| PluginError::internal(e.to_string()))
            })
        },
    );
}
