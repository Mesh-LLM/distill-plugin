//! Registration of status, hardware preflight, dataset preparation, comparison, and job operations.

use std::path::PathBuf;
use std::str::FromStr;
use std::sync::Arc;

use distill_core::{
    DatasetFormat, DraftRecovery, IngestOptions, JobId, JobSpec, PrepareOptions, SecretPolicy,
    TrainRecipe, VerificationMode, normalize_consented_dataset, prepare_dataset,
    prepare_open_traffic_dataset,
};
use distill_verify::{
    EvalReport, GateThresholds, compute_paired_task_diffs, compute_win_loss_tie,
    evaluate_reports_go_no_go, grade_open_traffic_candidate, grade_verdict,
    infer_open_traffic_spec, validate_matched_cohort, validate_report_summary,
};
use mesh_llm_plugin::{OperationRouter, PluginError, json_schema_operation};
use serde_json::{Value, json};
use tokio::sync::Mutex;

use crate::hw_probe::run_preflight;
use crate::post_train::{PostTrainOptions, build_post_train_pipeline, promote_job_artifact};
use crate::supervisor::TrainerSupervisor;
use crate::worker_log::read_job_logs;

use super::VERSION;
use super::args::{
    CompareOpArgs, EmptyArgs, IngestDatasetOpArgs, JobIdOpArgs, JobLogsOpArgs, NegotiatedCaps,
    PlanJobOpArgs, PrepareOpArgs, PromoteJobOpArgs, trim_non_blank,
};

pub(super) fn register_status_and_check_ops(
    router: &mut OperationRouter,
    plugin_name: &str,
    supervisor: &TrainerSupervisor,
    caps: &Arc<Mutex<NegotiatedCaps>>,
    mesh_llm_bin: String,
) {
    let sup = supervisor.clone();
    let plugin_name = plugin_name.to_string();
    let caps = caps.clone();
    router.add_json_default::<EmptyArgs, Value, _>(
        json_schema_operation::<EmptyArgs>(
            "status",
            "Return mesh-distill supervisor status, active inference count, idle-GPU flag, and preemption counters.",
        ),
        move |_args, _ctx| {
            let sup = sup.clone();
            let plugin_name = plugin_name.clone();
            let caps = caps.clone();
            Box::pin(async move {
                let st = sup.status().await;
                let jobs_dir = sup.jobs_dir().display().to_string();
                let negotiated = caps.lock().await.clone();
                Ok(json!({
                    "plugin_name": plugin_name,
                    "version": VERSION,
                    "jobs_dir": jobs_dir,
                    "supervisor": st,
                    "negotiated_capabilities": negotiated,
                }))
            })
        },
    );

    let check_sup = supervisor.clone();
    router.add_json_default::<EmptyArgs, Value, _>(
        json_schema_operation::<EmptyArgs>(
            "check",
            "Probe host RAM, swap, GPU/Jetson unified memory, INA3221 power rail, and distillation toolchains.",
        ),
        move |_args, _ctx| {
            let mesh_bin = mesh_llm_bin.clone();
            let py_bin = check_sup.worker_python().display().to_string();
            Box::pin(async move {
                let report = tokio::task::spawn_blocking(move || run_preflight(&mesh_bin, &py_bin))
                    .await
                    .map_err(|e| PluginError::internal(format!("preflight join failed: {e}")))?;
                serde_json::to_value(report).map_err(|e| PluginError::internal(e.to_string()))
            })
        },
    );
}

pub(super) fn register_prepare_op(router: &mut OperationRouter) {
    router.add_json::<PrepareOpArgs, Value, _>(
        json_schema_operation::<PrepareOpArgs>(
            "prepare",
            "Ingest #3298 MESH_MOA_CAPTURE_PATH JSONL logs into verified, leak-free SFT and DPO datasets.",
        ),
        move |args, _ctx| {
            Box::pin(async move {
                if args.min_score > 100 {
                    return Err(PluginError::invalid_params(format!(
                        "min_score must be in 0..=100 (got {})",
                        args.min_score
                    )));
                }
                let tasks_path = args
                    .tasks_path
                    .as_deref()
                    .filter(|s| !s.trim().is_empty())
                    .map(PathBuf::from);
                let holdout_path = match args.holdout_tasks_path.as_deref() {
                    Some(raw) if raw.trim().is_empty() => {
                        return Err(PluginError::invalid_params(
                            "holdout_tasks_path cannot be empty",
                        ));
                    }
                    Some(raw) => Some(PathBuf::from(raw)),
                    None => None,
                };
                if args.open_traffic {
                    if tasks_path.is_some() {
                        return Err(PluginError::invalid_params(
                            "tasks_path cannot be combined with open_traffic=true; pass holdout_tasks_path to block held-out evaluation prompts",
                        ));
                    }
                } else {
                    if holdout_path.is_some() {
                        return Err(PluginError::invalid_params(
                            "holdout_tasks_path requires open_traffic=true",
                        ));
                    }
                    if tasks_path.is_none() {
                        return Err(PluginError::invalid_params(
                            "tasks_path is required when open_traffic is false",
                        ));
                    }
                }

                let secret_policy = match args.secret_policy.as_deref() {
                    Some(raw) => SecretPolicy::from_str(raw).map_err(PluginError::invalid_params)?,
                    None => SecretPolicy::Redact,
                };
                let manifest = tokio::task::spawn_blocking(move || {
                    let opts = PrepareOptions {
                        min_drafts: args.min_drafts,
                        verification: VerificationMode::RequireScore {
                            min_score: args.min_score,
                        },
                        draft_recovery: if args.recover_verified_drafts {
                            DraftRecovery::RecoverVerified
                        } else {
                            DraftRecovery::Disabled
                        },
                        secret_policy,
                        redact_emails: args.redact_emails,
                    };
                    if args.open_traffic {
                        prepare_open_traffic_dataset(
                            &args.capture_paths,
                            holdout_path.as_deref(),
                            args.out_dir,
                            &opts,
                            |rec, raw| {
                                let spec = infer_open_traffic_spec(rec);
                                grade_open_traffic_candidate(&spec, raw)
                            },
                        )
                    } else {
                        let resolved_tasks =
                            tasks_path.expect("validated non-empty tasks_path above");
                        prepare_dataset(
                            &args.capture_paths,
                            resolved_tasks,
                            args.out_dir,
                            &opts,
                            grade_verdict,
                        )
                    }
                })
                .await
                .map_err(|e| PluginError::internal(format!("prepare join error: {e}")))?
                .map_err(|e| PluginError::invalid_params(e.to_string()))?;

                serde_json::to_value(manifest).map_err(|e| PluginError::internal(e.to_string()))
            })
        },
    );
}

pub(super) fn register_compare_op(router: &mut OperationRouter) {
    router.add_json::<CompareOpArgs, Value, _>(
        json_schema_operation::<CompareOpArgs>(
            "compare",
            "Evaluate Base vs. Tuned reports against pre-registered #2575 Go/No-Go gates.",
        ),
        move |args, _ctx| {
            Box::pin(async move {
                let base_raw = tokio::fs::read_to_string(&args.base_report_path)
                    .await
                    .map_err(|e| PluginError::invalid_params(format!("read base: {e}")))?;
                let tuned_raw = tokio::fs::read_to_string(&args.tuned_report_path)
                    .await
                    .map_err(|e| PluginError::invalid_params(format!("read tuned: {e}")))?;
                let base: EvalReport = serde_json::from_str(&base_raw)
                    .map_err(|e| PluginError::invalid_params(format!("parse base: {e}")))?;
                let tuned: EvalReport = serde_json::from_str(&tuned_raw)
                    .map_err(|e| PluginError::invalid_params(format!("parse tuned: {e}")))?;
                validate_report_summary(&base).map_err(|reason| {
                    PluginError::invalid_params(format!("invalid base report summary: {reason}"))
                })?;
                validate_report_summary(&tuned).map_err(|reason| {
                    PluginError::invalid_params(format!("invalid tuned report summary: {reason}"))
                })?;
                validate_matched_cohort(&base, &tuned).map_err(|reason| {
                    PluginError::invalid_params(format!("cohort mismatch: {reason}"))
                })?;
                let mut thresholds = GateThresholds::default();
                if let Some(n) = args.min_slice_count {
                    thresholds.min_slice_count = n.get();
                }
                let verdict = evaluate_reports_go_no_go(&base, &tuned, thresholds);
                let wlt = compute_win_loss_tie(&base, &tuned, "eval");
                let task_diffs = compute_paired_task_diffs(&base, &tuned, "eval");
                Ok(json!({
                    "verdict": verdict,
                    "eval_win_loss_tie": wlt,
                    "task_diffs": task_diffs,
                }))
            })
        },
    );
}

pub(super) fn register_job_ops(router: &mut OperationRouter, supervisor: TrainerSupervisor) {
    register_plan_job_op(router, supervisor.clone());
    register_query_job_ops(router, supervisor.clone());
    register_run_and_cancel_job_ops(router, supervisor);
}

fn register_plan_job_op(router: &mut OperationRouter, supervisor: TrainerSupervisor) {
    let sup = supervisor;
    router.add_json::<PlanJobOpArgs, Value, _>(
        json_schema_operation::<PlanJobOpArgs>(
            "plan_job",
            "Create a durable restart-safe QLoRA SFT (+ optional #3298 DPO) job record.",
        ),
        move |args, _ctx| {
            let sup = sup.clone();
            Box::pin(async move {
                let mut spec = JobSpec::new(
                    args.base_model,
                    PathBuf::from(args.train_sft_path.trim()),
                    PathBuf::from(args.output_dir.trim()),
                );
                spec.base_model_revision = trim_non_blank(args.base_model_revision);
                spec.recipe = match trim_non_blank(args.recipe).as_deref() {
                    Some(raw) => {
                        Some(TrainRecipe::from_str(raw).map_err(PluginError::invalid_params)?)
                    }
                    None => None,
                };
                spec.val_sft_path = trim_non_blank(args.val_sft_path).map(PathBuf::from);
                spec.train_dpo_path = trim_non_blank(args.train_dpo_path).map(PathBuf::from);
                spec.max_seq_len = args.max_seq_len;
                spec.lora_r = args.lora_r;
                spec.lora_alpha = args.lora_alpha;
                spec.checkpoint_interval_steps = args.checkpoint_interval_steps;
                spec.max_wall_secs = args.max_wall_secs;
                spec.license = trim_non_blank(args.license);
                spec.packing = args.packing;
                spec.use_liger_kernel = args.use_liger_kernel;
                spec.allow_cpu_fallback = args.allow_cpu_fallback;
                spec.post_train = build_post_train_pipeline(PostTrainOptions {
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
                })
                .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                let rec = tokio::task::spawn_blocking(move || sup.open_store()?.plan(spec))
                    .await
                    .map_err(|e| PluginError::internal(format!("plan_job join failed: {e}")))?
                    .map_err(|e| match e {
                        distill_core::JobError::InvalidSpec(msg) => {
                            PluginError::invalid_params(msg)
                        }
                        other => PluginError::internal(other.to_string()),
                    })?;
                serde_json::to_value(rec).map_err(|e| PluginError::internal(e.to_string()))
            })
        },
    );
}

fn register_query_job_ops(router: &mut OperationRouter, supervisor: TrainerSupervisor) {
    let sup = supervisor.clone();
    router.add_json::<JobIdOpArgs, Value, _>(
        json_schema_operation::<JobIdOpArgs>(
            "job_status",
            "Return a single durable distillation job record by job_id.",
        ),
        move |args, _ctx| {
            let sup = sup.clone();
            Box::pin(async move {
                let id = JobId::try_new(args.job_id)
                    .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                let rec = tokio::task::spawn_blocking(move || sup.open_store()?.load(&id))
                    .await
                    .map_err(|e| PluginError::internal(format!("job_status join failed: {e}")))?
                    .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                serde_json::to_value(rec).map_err(|e| PluginError::internal(e.to_string()))
            })
        },
    );

    let sup = supervisor;
    router.add_json_default::<EmptyArgs, Value, _>(
        json_schema_operation::<EmptyArgs>(
            "list_jobs",
            "List all durable distillation jobs sorted by creation time with job_id tie-breaker.",
        ),
        move |_args, _ctx| {
            let sup = sup.clone();
            Box::pin(async move {
                let jobs = tokio::task::spawn_blocking(move || sup.open_store()?.list())
                    .await
                    .map_err(|e| PluginError::internal(format!("list_jobs join failed: {e}")))?
                    .map_err(|e| PluginError::internal(e.to_string()))?;
                Ok(json!({ "jobs": jobs }))
            })
        },
    );
}

fn register_run_and_cancel_job_ops(router: &mut OperationRouter, supervisor: TrainerSupervisor) {
    let sup = supervisor.clone();
    router.add_json::<JobIdOpArgs, Value, _>(
        json_schema_operation::<JobIdOpArgs>(
            "run_job",
            "Admit and launch an isolated GPU trainer subprocess if no local host inference is active.",
        ),
        move |args, _ctx| {
            let sup = sup.clone();
            Box::pin(async move {
                let id = JobId::try_new(args.job_id)
                    .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                let rec = sup
                    .start_job(&id)
                    .await
                    .map_err(|e| PluginError::invalid_params(format!("{e:#}")))?;
                serde_json::to_value(rec).map_err(|e| PluginError::internal(e.to_string()))
            })
        },
    );

    let cancel_sup = supervisor.clone();
    router.add_json::<JobIdOpArgs, Value, _>(
        json_schema_operation::<JobIdOpArgs>(
            "cancel_job",
            "Immediately reap any running GPU worker process group for job_id and mark it Cancelled.",
        ),
        move |args, _ctx| {
            let sup = cancel_sup.clone();
            Box::pin(async move {
                let id = JobId::try_new(args.job_id)
                    .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                let rec = sup
                    .cancel(&id)
                    .await
                    .map_err(|e| PluginError::invalid_params(format!("{e:#}")))?;
                serde_json::to_value(rec).map_err(|e| PluginError::internal(e.to_string()))
            })
        },
    );

    router.add_json::<JobIdOpArgs, Value, _>(
        json_schema_operation::<JobIdOpArgs>(
            "delete_job",
            "Delete a non-running durable distillation job record from jobs_dir without removing output_dir artifacts.",
        ),
        move |args, _ctx| {
            let sup = supervisor.clone();
            Box::pin(async move {
                let id = JobId::try_new(args.job_id)
                    .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                if sup.status().await.active_job_id.as_ref() == Some(&id) {
                    return Err(PluginError::invalid_params(format!(
                        "job {id} is currently active on the supervisor; cancel it first"
                    )));
                }
                let deleted = tokio::task::spawn_blocking(move || sup.open_store()?.delete(&id))
                    .await
                    .map_err(|e| PluginError::internal(format!("delete_job join failed: {e}")))?
                    .map_err(|e| match e {
                        distill_core::JobError::NotFound(_)
                        | distill_core::JobError::ActiveJobCannotBeDeleted { .. } => {
                            PluginError::invalid_params(e.to_string())
                        }
                        other => PluginError::internal(other.to_string()),
                    })?;
                Ok(json!({ "deleted": true, "job": deleted }))
            })
        },
    );
}

pub(super) fn register_job_logs_op(router: &mut OperationRouter, supervisor: TrainerSupervisor) {
    let logs_sup = supervisor.clone();
    router.add_json::<JobLogsOpArgs, Value, _>(
        json_schema_operation::<JobLogsOpArgs>(
            "job_logs",
            "Return bounded trailing lines of worker-<job_id>.log and eval-server-<job_id>.log for job_id.",
        ),
        move |args, _ctx| {
            let sup = logs_sup.clone();
            Box::pin(async move {
                let id = JobId::try_new(args.job_id)
                    .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                let lines = args.lines;
                let snapshot = tokio::task::spawn_blocking(move || {
                    let rec = sup.open_store()?.load(&id)?;
                    Ok::<_, distill_core::JobError>(read_job_logs(&rec.spec.output_dir, &id, lines))
                })
                .await
                .map_err(|e| PluginError::internal(format!("job_logs join failed: {e}")))?
                .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                serde_json::to_value(snapshot).map_err(|e| PluginError::internal(e.to_string()))
            })
        },
    );

    router.add_json::<PromoteJobOpArgs, Value, _>(
        json_schema_operation::<PromoteJobOpArgs>(
            "promote_job",
            "Promote a completed job's exported GGUF into the active slot after #2575 Go/No-Go verification and update bundle-manifest.json.",
        ),
        move |args, _ctx| {
            let sup = supervisor.clone();
            Box::pin(async move {
                let id = JobId::try_new(args.job_id)
                    .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                let res = tokio::task::spawn_blocking(move || -> Result<Value, String> {
                    let store = sup.open_store().map_err(|e| e.to_string())?;
                    let base = args
                        .base_report_path
                        .filter(|s| !s.trim().is_empty())
                        .map(PathBuf::from);
                    let tuned = args
                        .tuned_report_path
                        .filter(|s| !s.trim().is_empty())
                        .map(PathBuf::from);
                    let slot_dir = args
                        .slot_dir
                        .filter(|s| !s.trim().is_empty())
                        .map(PathBuf::from);
                    let (slot, verdict, bundle) = promote_job_artifact(
                        &store,
                        &id,
                        base.as_deref(),
                        tuned.as_deref(),
                        slot_dir.as_deref(),
                        args.allow_unverified_digest,
                    )?;
                    Ok(json!({ "slot": slot, "verdict": verdict, "bundle": bundle }))
                })
                .await
                .map_err(|e| PluginError::internal(format!("promote_job join failed: {e}")))?
                .map_err(PluginError::invalid_params)?;
                Ok(res)
            })
        },
    );

    register_ingest_dataset_op(router);
}

fn register_ingest_dataset_op(router: &mut OperationRouter) {
    router.add_json::<IngestDatasetOpArgs, Value, _>(
        json_schema_operation::<IngestDatasetOpArgs>(
            "ingest_dataset",
            "Normalize explicit consented chat/tools/completions/text JSONL datasets into redacted train_sft.jsonl + split SHA-256 manifest.",
        ),
        move |args, _ctx| {
            Box::pin(async move {
                let format = match args.format.as_deref() {
                    Some(raw) => DatasetFormat::from_str(raw).map_err(PluginError::invalid_params)?,
                    None => DatasetFormat::Auto,
                };
                let secret_policy = match args.secret_policy.as_deref() {
                    Some(raw) => SecretPolicy::from_str(raw).map_err(PluginError::invalid_params)?,
                    None => SecretPolicy::Redact,
                };
                let out_dir = args.out_dir.trim().to_string();
                if out_dir.is_empty() {
                    return Err(PluginError::invalid_params("out_dir cannot be empty"));
                }
                if args.input_paths.is_empty()
                    || args.input_paths.iter().any(|p| p.trim().is_empty())
                {
                    return Err(PluginError::invalid_params(
                        "input_paths must be non-empty and contain no blank entries",
                    ));
                }
                let val_path = args
                    .val_path
                    .filter(|s| !s.trim().is_empty())
                    .map(PathBuf::from);
                let test_path = args
                    .test_path
                    .filter(|s| !s.trim().is_empty())
                    .map(PathBuf::from);
                let manifest = tokio::task::spawn_blocking(move || {
                    normalize_consented_dataset(
                        &args.input_paths,
                        out_dir,
                        &IngestOptions {
                            format,
                            secret_policy,
                            redact_emails: args.redact_emails,
                            val_path,
                            test_path,
                        },
                    )
                })
                .await
                .map_err(|e| PluginError::internal(format!("ingest_dataset join failed: {e}")))?
                .map_err(|e| PluginError::invalid_params(e.to_string()))?;
                serde_json::to_value(manifest).map_err(|e| PluginError::internal(e.to_string()))
            })
        },
    );
}
