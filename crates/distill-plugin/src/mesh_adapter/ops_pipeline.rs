//! Registration of export, grading, promotion, capture maintenance, bundle verification, and one-shot distill operations.

use std::path::PathBuf;
use std::str::FromStr;

use distill_core::{
    DraftRecovery, PrepareOptions, SecretPolicy, Split, TrainRecipe, VerificationMode,
    inspect_capture_file, prune_capture_file,
};
use distill_export::{
    ExportBackend, build_export_plan, inspect_promoted_slot, promote_verified_if_go,
    rollback_promotion, verify_bundle_manifest,
};
use distill_verify::{
    EvalReport, GateThresholds, evaluate_reports_go_no_go, validate_matched_cohort,
    validate_report_summary,
};
use mesh_llm_plugin::{OperationRouter, PluginError, json_schema_operation};
use serde_json::{Value, json};

use crate::distill_flow::{
    DistillExecMode, DistillOptions, DistillRunMode, resolve_distill_source, run_distill_async,
};
use crate::eval_client::{GradeEndpointOptions, evaluate_endpoint, write_eval_report};
use crate::paths::default_promoted_slot_dir;
use crate::post_train::PostTrainOptions;
use crate::supervisor::TrainerSupervisor;

use super::args::{
    CaptureInspectOpArgs, CapturePruneOpArgs, DistillOpArgs, ExportPlanOpArgs, GradeOpArgs,
    PromoteOpArgs, RollbackOpArgs, SlotStatusOpArgs, VerifyBundleOpArgs, trim_non_blank,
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

pub(super) fn register_distill_op(router: &mut OperationRouter, supervisor: TrainerSupervisor) {
    router.add_json::<DistillOpArgs, Value, _>(
        json_schema_operation::<DistillOpArgs>(
            "distill",
            "Run one-shot #2575/#1923 distillation (prepare -> min_examples yield gate -> plan -> start preemptible job, or side-effect-free dry_run).",
        ),
        move |args, _ctx| {
            let sup = supervisor.clone();
            Box::pin(async move {
                let captures: Vec<PathBuf> = args
                    .capture_paths
                    .into_iter()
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
                let recipe = match trim_non_blank(args.recipe).as_deref() {
                    Some(raw) => {
                        Some(TrainRecipe::from_str(raw).map_err(PluginError::invalid_params)?)
                    }
                    None => None,
                };
                let secret_policy = SecretPolicy::from_str(args.secret_policy.trim())
                    .map_err(PluginError::invalid_params)?;
                let source = resolve_distill_source(
                    args.open_traffic,
                    trim_non_blank(args.tasks_path).map(PathBuf::from),
                    trim_non_blank(args.holdout_tasks_path).map(PathBuf::from),
                )
                .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                let opts = DistillOptions {
                    captures,
                    source,
                    prepare: PrepareOptions {
                        min_drafts: args.min_drafts,
                        verification: if args.no_grade_filter {
                            VerificationMode::Unfiltered
                        } else {
                            VerificationMode::RequireScore {
                                min_score: args.min_score,
                            }
                        },
                        draft_recovery: if args.recover_verified_drafts {
                            DraftRecovery::RecoverVerified
                        } else {
                            DraftRecovery::Disabled
                        },
                        secret_policy,
                        redact_emails: args.redact_emails,
                    },
                    work_dir: PathBuf::from(work_dir),
                    base_model: args.base_model,
                    base_model_revision: trim_non_blank(args.base_model_revision),
                    recipe,
                    min_examples: args.min_examples,
                    max_seq_len: args.max_seq_len,
                    lora_r: args.lora_r,
                    lora_alpha: args.lora_alpha,
                    checkpoint_interval_steps: args.checkpoint_interval_steps,
                    max_wall_secs: args.max_wall_secs,
                    license: trim_non_blank(args.license),
                    post_train: PostTrainOptions {
                        export_gguf: args.export_gguf,
                        skippy_quantize_bin: None,
                        promote_base_report: trim_non_blank(args.promote_base_report_path)
                            .map(PathBuf::from),
                        promote_tuned_report: trim_non_blank(args.promote_tuned_report_path)
                            .map(PathBuf::from),
                        promote_eval_url: trim_non_blank(args.promote_eval_base_url),
                        promote_auto_serve: args.promote_auto_serve,
                        promote_eval_ctx_size: args.promote_eval_ctx_size,
                        promote_mesh_llm_bin: None,
                        promote_tasks: trim_non_blank(args.promote_tasks_path).map(PathBuf::from),
                        promote_slot_dir: trim_non_blank(args.promote_slot_dir).map(PathBuf::from),
                    },
                    run_mode: if args.dry_run {
                        DistillRunMode::DryRun
                    } else {
                        DistillRunMode::Execute
                    },
                };
                let report = run_distill_async(opts, sup, DistillExecMode::StartDetached)
                    .await
                    .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                serde_json::to_value(report).map_err(|e| PluginError::internal(e.to_string()))
            })
        },
    );
}
