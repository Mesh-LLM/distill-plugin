//! Dual-mode entrypoint for `mesh-distill` (standalone CLI + Mesh-LLM v3 plugin).

use std::fs;
use std::path::Path;
use std::str::FromStr;
use std::time::Duration;

use anyhow::{Context, Result, bail};
use clap::Parser;
use distill_core::{
    DistillProfileConfig, DraftRecovery, IngestOptions, JobId, JobPhase, JobSpec, JobStore,
    PrepareOptions, ProfileStore, SchemaMode, Split, TaskSpec, VerificationMode,
    inspect_capture_file, load_tasks, normalize_consented_dataset, prepare_dataset,
    prepare_open_traffic_dataset, prune_capture_file,
};
use distill_export::{
    BundleVerifyStatus, DatasetStageSpec, ExportBackend, ModelStageSpec, build_export_plan,
    inspect_promoted_slot, promote_verified_if_go, rollback_promotion, stage_dataset_repo,
    stage_model_repo, verify_bundle_manifest,
};
use distill_verify::{
    EvalReport, GateThresholds, compute_win_loss_tie, evaluate_reports_go_no_go,
    format_comparison_markdown_with_thresholds, grade_open_traffic_candidate, grade_task,
    grade_verdict, infer_open_traffic_spec, validate_matched_cohort, validate_report_summary,
};
use serde_json::json;
use tracing_subscriber::EnvFilter;

use mesh_distill::cli::{
    BundleCmd, CaptureCmd, Cli, Command, DistillArgs, JobCmd, ProfileCmd, SlotCmd, StageHfCmd,
};
use mesh_distill::discover::discover_local_paths;
use mesh_distill::distill_flow::{
    DistillExecMode, DistillOptions, DistillRunMode, DistillStatus,
    preview_distill_dry_run_for_worker, resolve_distill_source, run_distill_async,
};
use mesh_distill::eval_client::{
    ChatProbeOptions, GradeEndpointOptions, evaluate_endpoint, probe_chat_endpoint,
    write_eval_report,
};
use mesh_distill::hf_search::{HfSearchKind, search_hf_hub};
use mesh_distill::hw_probe::{
    recommend_host_profile_with_python, resolve_profile_config_with_python, run_preflight,
};
use mesh_distill::mesh_adapter::{
    build_manifest, build_workflow_guide, resolved_plugin_name_from_env, run_mesh_plugin,
};
use mesh_distill::paths::{
    default_promoted_slot_dir, render_init_config_toml, resolve_effective_worker_python,
};
use mesh_distill::post_train::{PostTrainOptions, build_post_train_pipeline, promote_job_artifact};
use mesh_distill::reports::list_discovered_reports;
use mesh_distill::setup_worker::{SetupWorkerOptions, execute_setup_worker};
use mesh_distill::supervisor::{
    PreemptPolicy, SupervisorStatus, TrainerSupervisor, terminate_recorded_worker_group,
};
use mesh_distill::worker_log::read_job_logs;
use mesh_distill::worker_proc::is_recorded_worker_live;

fn load_report(path: &Path) -> Result<EvalReport> {
    let raw = fs::read_to_string(path).with_context(|| format!("read {}", path.display()))?;
    serde_json::from_str(&raw).with_context(|| format!("parse {}", path.display()))
}

fn verify_suite_references(tasks_path: &Path) -> Result<()> {
    let tasks = load_tasks(tasks_path, &[]).context("load tasks")?;
    let mut verified_exec = 0_usize;
    let mut verified_replay = 0_usize;
    for task in &tasks {
        match &task.spec {
            TaskSpec::Exec {
                exec_kind,
                schema_mode,
                reference_solution: Some(ref_sol),
                ..
            } => {
                let payload = match schema_mode {
                    SchemaMode::PlanFirst => json!({
                        "kind": exec_kind.as_str(),
                        "plan": "Execute deterministic reference solution.",
                        "solution": ref_sol,
                    }),
                    SchemaMode::Compact => json!({
                        "kind": exec_kind.as_str(),
                        "solution": ref_sol,
                        "why": "Reference verification.",
                    }),
                };
                let raw = serde_json::to_string(&payload)?;
                let graded = grade_task(task, &raw);
                if !graded.strict_pass {
                    bail!(
                        "reference solution failed for {}: score={} reasons={:?}",
                        task.id,
                        graded.score,
                        graded.reasons
                    );
                }
                verified_exec += 1;
            }
            TaskSpec::Control { .. } => {
                let ref_ans = task
                    .raw_json
                    .get("reference_answer")
                    .or_else(|| task.raw_json.get("reference_solution"))
                    .and_then(serde_json::Value::as_str);
                if let Some(ref_ans) = ref_ans {
                    let graded = grade_task(task, ref_ans);
                    if !graded.strict_pass {
                        bail!(
                            "reference answer failed for {}: score={} reasons={:?}",
                            task.id,
                            graded.score,
                            graded.reasons
                        );
                    }
                    verified_replay += 1;
                } else if task.split == distill_core::Split::TrainReplay {
                    bail!(
                        "train_replay task {} missing reference_answer/reference_solution",
                        task.id
                    );
                }
            }
            TaskSpec::Exec {
                reference_solution: None,
                ..
            }
            | TaskSpec::CliOps { .. } => {}
        }
    }
    if verified_exec == 0 && verified_replay == 0 {
        bail!("no reference solutions found in {}", tasks_path.display());
    }
    println!(
        "verified {verified_exec} exec reference(s) and {verified_replay} replay/control reference(s) across {} total tasks in {}",
        tasks.len(),
        tasks_path.display()
    );
    Ok(())
}

fn cmd_check(plugin_args: &mesh_distill::cli::PluginArgs, json_out: bool) -> Result<()> {
    let report = run_preflight(
        &plugin_args.mesh_llm,
        &plugin_args.worker_python.display().to_string(),
    );
    if json_out {
        println!("{}", serde_json::to_string_pretty(&report)?);
    } else {
        println!(
            "mesh-distill check: os={}/{} mem_avail={:?}MiB swap_free={:?}MiB jetson={} power_mw={:?} max_temp_c={:?}",
            report.os,
            report.arch,
            report.mem_available_mib,
            report.swap_free_mib,
            report.jetson_tegra,
            report.board_power_mw,
            report.max_temp_celsius,
        );
        println!("  gpus: {}", report.gpus.len());
        for gpu in &report.gpus {
            println!(
                "    - {} (total={:?}MiB, free={:?}MiB, uma={})",
                gpu.name, gpu.vram_total_mib, gpu.vram_free_mib, gpu.unified_memory
            );
        }
        println!(
            "  mesh-llm: {:?} (bin={})",
            report.mesh_llm_version, report.resolved_mesh_llm_bin
        );
        println!("  jq: {:?}", report.jq_version);
        println!(
            "  quantizers: skippy-quantize={} llama-quantize={}",
            report.skippy_quantize_found, report.llama_quantize_found
        );
        println!(
            "  worker python: {:?} ({})",
            report.worker_python_version, report.worker_deps.resolved_python
        );
        println!(
            "  training deps: ready={} torch={:?} cuda={} peft={} trl={} bnb={} mlx_lm={}",
            report.worker_deps.ready_to_train,
            report.worker_deps.torch_version,
            report.worker_deps.cuda_available,
            report.worker_deps.peft_found,
            report.worker_deps.trl_found,
            report.worker_deps.bitsandbytes_found,
            report.worker_deps.mlx_lm_found
        );
        if !report.worker_deps.missing_deps.is_empty() {
            println!(
                "  missing deps: {} (run `mesh-distill setup-worker`)",
                report.worker_deps.missing_deps.join(", ")
            );
        }
    }
    Ok(())
}

fn cmd_compare(
    base: &Path,
    tuned: &Path,
    teacher: Option<&Path>,
    min_slice_count: Option<std::num::NonZeroUsize>,
    json_out: bool,
) -> Result<()> {
    let base_rep = load_report(base)?;
    let tuned_rep = load_report(tuned)?;
    let teacher_rep = teacher.map(load_report).transpose()?;
    validate_report_summary(&base_rep)
        .map_err(|reason| anyhow::anyhow!("refusing comparison: {reason}"))?;
    validate_report_summary(&tuned_rep)
        .map_err(|reason| anyhow::anyhow!("refusing comparison: {reason}"))?;
    if let Some(tr) = &teacher_rep {
        validate_report_summary(tr)
            .map_err(|reason| anyhow::anyhow!("refusing comparison (teacher): {reason}"))?;
    }
    validate_matched_cohort(&base_rep, &tuned_rep)
        .map_err(|reason| anyhow::anyhow!("refusing comparison: {reason}"))?;

    let mut thresholds = GateThresholds::default();
    if let Some(n) = min_slice_count {
        thresholds.min_slice_count = n.get();
    }

    if json_out {
        let verdict = evaluate_reports_go_no_go(&base_rep, &tuned_rep, thresholds);
        let wlt = compute_win_loss_tie(&base_rep, &tuned_rep, "eval");
        let mut out_json = json!({
            "verdict": verdict,
            "eval_win_loss_tie": wlt,
        });
        if let Some(tr) = &teacher_rep {
            out_json["teacher_summary"] = serde_json::to_value(&tr.summary)?;
        }
        println!("{}", serde_json::to_string_pretty(&out_json)?);
    } else {
        let b_name = base
            .file_name()
            .and_then(|n| n.to_str())
            .unwrap_or("base.json");
        let t_name = tuned
            .file_name()
            .and_then(|n| n.to_str())
            .unwrap_or("tuned.json");
        let m_ref = teacher_rep.as_ref().map(|tr| {
            let m_name = teacher
                .and_then(|p| p.file_name())
                .and_then(|n| n.to_str())
                .unwrap_or("teacher.json");
            (m_name, tr)
        });
        print!(
            "{}",
            format_comparison_markdown_with_thresholds(
                b_name, &base_rep, t_name, &tuned_rep, m_ref, thresholds
            )
        );
    }
    Ok(())
}

fn cmd_stage_hf(target: StageHfCmd) -> Result<()> {
    match target {
        StageHfCmd::Dataset(args) => {
            let mut parsed_reports = Vec::with_capacity(args.eval_reports.len());
            for item in args.eval_reports {
                let Some((label, path_str)) = item.split_once('=') else {
                    bail!("expected --eval-report <label>=<path>, got {item:?}");
                };
                parsed_reports.push((label.trim().to_string(), std::path::PathBuf::from(path_str)));
            }
            let staged = stage_dataset_repo(&DatasetStageSpec {
                prepared_dir: args.prepared_dir,
                tasks_path: args.tasks,
                eval_reports: parsed_reports,
                out_dir: args.out_dir,
                repo_id: args.repo_id,
                model_repo_id: args.model_repo_id,
                source_repo_url: args.source_repo_url,
                domain_summary: args.domain_summary,
                capture_note: args.capture_note,
            })?;
            println!("Staged dataset repo locally at {}", staged.display());
            Ok(())
        }
        StageHfCmd::Model(args) => {
            let staged = stage_model_repo(&ModelStageSpec {
                base_report: args.base_report,
                tuned_report: args.tuned_report,
                teacher_report: args.teacher_report,
                run_config_path: args.run_config,
                dpo_config_path: args.dpo_config,
                adapter_dir: args.adapter_dir,
                quant_gguf_name: args.quant_gguf_name,
                quant_gguf_sha256: args.quant_gguf_sha256,
                quant_gguf_bytes: args.quant_gguf_bytes,
                export_method: args.export_method,
                out_dir: args.out_dir,
                repo_id: args.repo_id,
                base_model: args.base_model,
                dataset_repo_id: args.dataset_repo_id,
                base_edge_repo_id: args.base_edge_repo_id,
                quantized_by: args.quantized_by,
                source_repo_url: args.source_repo_url,
            })?;
            println!("Staged model repo locally at {}", staged.display());
            Ok(())
        }
    }
}

fn cmd_promote(
    candidate_gguf: &Path,
    base_report: &Path,
    tuned_report: &Path,
    slot_dir: &Path,
    allow_unverified_digest: bool,
) -> Result<()> {
    let base_rep = load_report(base_report)?;
    let tuned_rep = load_report(tuned_report)?;
    validate_report_summary(&base_rep)
        .map_err(|reason| anyhow::anyhow!("refusing promotion: {reason}"))?;
    validate_report_summary(&tuned_rep)
        .map_err(|reason| anyhow::anyhow!("refusing promotion: {reason}"))?;
    validate_matched_cohort(&base_rep, &tuned_rep)
        .map_err(|reason| anyhow::anyhow!("refusing promotion: {reason}"))?;
    if !allow_unverified_digest {
        if tuned_rep.tasks_sha256.is_none() {
            bail!(
                "refusing promotion: reports ({} / {}) lack `tasks_sha256` benchmark fingerprint; re-run `mesh-distill grade` or pass `--allow-unverified-digest`",
                base_report.display(),
                tuned_report.display()
            );
        }
        if tuned_rep.model_sha256.is_none() {
            bail!(
                "refusing promotion: tuned report ({}) has no `model_sha256` binding; record it via `mesh-distill grade --model-gguf <PATH>` or pass `--allow-unverified-digest`",
                tuned_report.display()
            );
        }
    }
    let verdict = evaluate_reports_go_no_go(&base_rep, &tuned_rep, GateThresholds::default());
    let slot = promote_verified_if_go(
        candidate_gguf,
        &verdict,
        tuned_rep.model_sha256.as_deref(),
        slot_dir,
    )?;
    println!("{}", serde_json::to_string_pretty(&slot)?);
    Ok(())
}

const DEFAULT_TASKS_PATH: &str = "benchmarks/gate0/prompts/fleet_sql_tasks.jsonl";

fn cmd_prepare(
    captures: &[std::path::PathBuf],
    tasks: Option<&Path>,
    out_dir: &Path,
    open_traffic: bool,
    holdout_tasks: Option<&Path>,
    opts: &PrepareOptions,
) -> Result<()> {
    if open_traffic && tasks.is_some() {
        bail!(
            "--tasks cannot be combined with --open-traffic; pass --holdout-tasks to block held-out evaluation prompts"
        );
    }
    if !open_traffic && holdout_tasks.is_some() {
        bail!("--holdout-tasks requires --open-traffic");
    }
    let manifest = if open_traffic {
        prepare_open_traffic_dataset(captures, holdout_tasks, out_dir, opts, |rec, raw| {
            let spec = infer_open_traffic_spec(rec);
            grade_open_traffic_candidate(&spec, raw)
        })?
    } else {
        let resolved_tasks = tasks.unwrap_or_else(|| Path::new(DEFAULT_TASKS_PATH));
        prepare_dataset(captures, resolved_tasks, out_dir, opts, grade_verdict)?
    };
    println!("{}", serde_json::to_string_pretty(&manifest.stats)?);
    Ok(())
}

fn cmd_capture(action: CaptureCmd) -> Result<()> {
    match action {
        CaptureCmd::Inspect { path, check_emails } => {
            let summary = inspect_capture_file(&path, check_emails)?;
            println!("{}", serde_json::to_string_pretty(&summary)?);
            Ok(())
        }
        CaptureCmd::Prune {
            path,
            max_age_days,
            drop_secrets,
            check_emails,
            dry_run,
        } => {
            if max_age_days.is_none() && !drop_secrets {
                bail!("specify at least one of --max-age-days or --drop-secrets");
            }
            let summary =
                prune_capture_file(&path, max_age_days, drop_secrets, check_emails, dry_run)?;
            println!("{}", serde_json::to_string_pretty(&summary)?);
            Ok(())
        }
    }
}

fn cmd_export_plan(
    base_model: &str,
    adapter_dir: &Path,
    work_dir: &Path,
    quant_type: &str,
    skippy_quantize: std::path::PathBuf,
) -> Result<()> {
    let plan = build_export_plan(
        base_model,
        None,
        adapter_dir,
        work_dir,
        quant_type,
        None,
        &ExportBackend::SkippyQuantize {
            bin: skippy_quantize,
        },
    )?;
    println!("{}", serde_json::to_string_pretty(&plan)?);
    Ok(())
}

fn cmd_grade(splits: &str, opts: &GradeEndpointOptions<'_>, out: &Path) -> Result<()> {
    let parsed_splits: Vec<Split> = splits
        .split(',')
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(Split::from_str)
        .collect::<std::result::Result<Vec<_>, _>>()?;
    if parsed_splits.is_empty() {
        bail!("--splits must name at least one split");
    }
    let resolved = GradeEndpointOptions {
        splits: &parsed_splits,
        ..*opts
    };
    let report = evaluate_endpoint(&resolved)?;
    write_eval_report(&report, out)?;
    println!("{}", serde_json::to_string_pretty(&report.summary)?);
    Ok(())
}

fn print_package_manifest() -> Result<()> {
    let manifest = build_manifest(&resolved_plugin_name_from_env());
    println!("{}", mesh_llm_plugin::package_manifest_json(&manifest)?);
    Ok(())
}

fn main() -> Result<()> {
    tracing_subscriber::fmt()
        .with_writer(std::io::stderr)
        .with_env_filter(
            EnvFilter::try_from_default_env().unwrap_or_else(|_| EnvFilter::new("info")),
        )
        .init();

    let cli = Cli::parse();
    if cli.print_package_manifest {
        return print_package_manifest();
    }
    dispatch_command(cli)
}

fn cmd_init_config(
    plugin_args: &mesh_distill::cli::PluginArgs,
    auto_resume_idle_secs: u64,
) -> Result<()> {
    let jobs_dir = plugin_args.resolved_jobs_dir();
    let worker_python = resolve_effective_worker_python(&plugin_args.worker_python);
    let rendered = render_init_config_toml(
        &jobs_dir,
        &worker_python,
        &plugin_args.worker_script,
        auto_resume_idle_secs,
    )
    .map_err(|e| anyhow::anyhow!("{e}"))?;
    print!("{rendered}");
    Ok(())
}

fn cmd_setup_worker(opts: &SetupWorkerOptions) -> Result<()> {
    let plan = execute_setup_worker(opts)?;
    println!("{}", serde_json::to_string_pretty(&plan)?);
    Ok(())
}

fn cmd_ingest(inputs: &[std::path::PathBuf], out_dir: &Path, opts: &IngestOptions) -> Result<()> {
    let manifest = normalize_consented_dataset(inputs, out_dir, opts)?;
    println!("{}", serde_json::to_string_pretty(&manifest)?);
    Ok(())
}

fn cmd_job_plan(
    store: &JobStore,
    plugin_args: &mesh_distill::cli::PluginArgs,
    args: mesh_distill::cli::JobPlanArgs,
) -> Result<()> {
    let prof = args
        .profile
        .as_deref()
        .map(|id| {
            resolve_profile_config_with_python(
                &plugin_args.resolved_jobs_dir(),
                Some(&plugin_args.worker_python),
                id,
            )
        })
        .transpose()?;
    let base_model = args.base_model.unwrap_or_else(|| {
        prof.as_ref()
            .map_or("Qwen/Qwen3-4B", |p| p.base_model.as_str())
            .to_string()
    });
    let export_gguf = args.export_gguf || prof.as_ref().is_some_and(|p| p.export_gguf);
    let mut spec = JobSpec::new(base_model, args.train_sft, args.output_dir);
    spec.base_model_revision = args.base_model_revision;
    spec.recipe = args.recipe.or_else(|| prof.as_ref().map(|p| p.recipe));
    spec.val_sft_path = args.val_sft;
    spec.train_dpo_path = args.train_dpo;
    spec.max_seq_len = args.max_seq_len.unwrap_or_else(|| {
        prof.as_ref()
            .map_or(JobSpec::DEFAULT_MAX_SEQ_LEN, |p| p.max_seq_len)
    });
    spec.lora_r = args
        .lora_r
        .unwrap_or_else(|| prof.as_ref().map_or(JobSpec::DEFAULT_LORA_R, |p| p.lora_r));
    spec.lora_alpha = args.lora_alpha.unwrap_or_else(|| {
        prof.as_ref()
            .map_or(JobSpec::DEFAULT_LORA_ALPHA, |p| p.lora_alpha)
    });
    spec.checkpoint_interval_steps = args
        .checkpoint_interval_steps
        .or_else(|| prof.as_ref().map(|p| p.checkpoint_interval_steps));
    spec.max_wall_secs = args
        .max_wall_secs
        .or_else(|| prof.as_ref().map(|p| p.max_wall_secs));
    if let Some(quant) = args
        .quant_type
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(str::to_string)
        .or_else(|| prof.as_ref().map(|p| p.quant_type.clone()))
    {
        spec.quant_type = quant;
    }
    spec.license = args.license;
    spec.packing = resolve_tri_flag(
        (args.packing, args.no_packing),
        prof.as_ref().is_some_and(|p| p.packing),
    );
    spec.use_liger_kernel = resolve_tri_flag(
        (args.use_liger_kernel, args.no_use_liger_kernel),
        prof.as_ref().is_some_and(|p| p.use_liger_kernel),
    );
    spec.allow_cpu_fallback = resolve_tri_flag(
        (args.allow_cpu_fallback, args.no_allow_cpu_fallback),
        prof.as_ref().is_some_and(|p| p.allow_cpu_fallback),
    );
    spec.post_train = build_post_train_pipeline(PostTrainOptions {
        export_gguf,
        skippy_quantize_bin: args.skippy_quantize,
        promote_base_report: args.promote_base_report,
        promote_tuned_report: args.promote_tuned_report,
        promote_eval_url: args.promote_eval_url,
        promote_auto_serve: args.promote_auto_serve,
        promote_eval_ctx_size: args.promote_eval_ctx_size,
        promote_mesh_llm_bin: if args.promote_auto_serve && plugin_args.mesh_llm != "mesh-llm" {
            Some(std::path::PathBuf::from(&plugin_args.mesh_llm))
        } else {
            None
        },
        promote_tasks: args.promote_tasks,
        promote_slot_dir: args.promote_slot_dir,
    })?;
    let rec = store.plan(spec)?;
    println!("{}", serde_json::to_string_pretty(&rec)?);
    Ok(())
}

fn dispatch_command(cli: Cli) -> Result<()> {
    let plugin_args = cli.plugin_args;
    match cli.command {
        Some(Command::Manifest) => print_package_manifest(),
        Some(Command::Check { json }) => cmd_check(&plugin_args, json),
        Some(Command::InitConfig) => cmd_init_config(
            &plugin_args,
            plugin_args.resolved_init_config_auto_resume_idle_secs(),
        ),
        Some(Command::SetupWorker {
            backend,
            venv_dir,
            python,
            torch_index_url,
            dry_run,
        }) => cmd_setup_worker(&SetupWorkerOptions {
            backend,
            venv_dir,
            base_python: python,
            torch_index_url,
            dry_run,
        }),
        Some(Command::VerifySuite { tasks }) => verify_suite_references(&tasks),
        Some(Command::Prepare {
            captures,
            tasks,
            out_dir,
            min_drafts,
            min_score,
            no_grade_filter,
            recover_verified_drafts,
            open_traffic,
            holdout_tasks,
            secret_policy,
            redact_emails,
        }) => {
            let opts = PrepareOptions {
                min_drafts,
                verification: if no_grade_filter {
                    VerificationMode::Unfiltered
                } else {
                    VerificationMode::RequireScore { min_score }
                },
                draft_recovery: if recover_verified_drafts {
                    DraftRecovery::RecoverVerified
                } else {
                    DraftRecovery::Disabled
                },
                secret_policy,
                redact_emails,
            };
            cmd_prepare(
                &captures,
                tasks.as_deref(),
                &out_dir,
                open_traffic,
                holdout_tasks.as_deref(),
                &opts,
            )
        }
        Some(Command::Grade {
            base_url,
            model,
            model_gguf,
            tasks,
            splits,
            max_tokens,
            timeout_secs,
            api_key,
            out,
        }) => cmd_grade(
            &splits,
            &GradeEndpointOptions {
                base_url: &base_url,
                model: &model,
                model_gguf: model_gguf.as_deref(),
                tasks_path: &tasks,
                splits: &[],
                max_tokens,
                timeout_secs,
                api_key: api_key.as_deref(),
            },
            &out,
        ),
        Some(Command::Compare {
            base,
            tuned,
            teacher,
            min_slice_count,
            json: json_out,
        }) => cmd_compare(&base, &tuned, teacher.as_deref(), min_slice_count, json_out),
        Some(other) => dispatch_artifact_or_job_command(plugin_args, other),
        None => run_async_plugin(plugin_args),
    }
}

fn dispatch_artifact_or_job_command(
    plugin_args: mesh_distill::cli::PluginArgs,
    command: Command,
) -> Result<()> {
    match command {
        Command::Ingest {
            inputs,
            format,
            out_dir,
            val,
            test,
            secret_policy,
            redact_emails,
        } => cmd_ingest(
            &inputs,
            &out_dir,
            &IngestOptions {
                format,
                secret_policy,
                redact_emails,
                val_path: val,
                test_path: test,
            },
        ),
        Command::Capture { action } => cmd_capture(action),
        Command::ExportPlan {
            base_model,
            adapter_dir,
            work_dir,
            quant_type,
            skippy_quantize,
        } => cmd_export_plan(
            &base_model,
            &adapter_dir,
            &work_dir,
            &quant_type,
            skippy_quantize,
        ),
        Command::Promote {
            candidate_gguf,
            base_report,
            tuned_report,
            slot_dir,
            allow_unverified_digest,
        } => cmd_promote(
            &candidate_gguf,
            &base_report,
            &tuned_report,
            &slot_dir.unwrap_or_else(default_promoted_slot_dir),
            allow_unverified_digest,
        ),
        Command::Rollback { slot_dir } => {
            let slot = rollback_promotion(slot_dir.unwrap_or_else(default_promoted_slot_dir))?;
            println!("{}", serde_json::to_string_pretty(&slot)?);
            Ok(())
        }
        Command::Slot { action } => match action {
            SlotCmd::Status {
                slot_dir,
                no_verify_sha256,
            } => {
                let status = inspect_promoted_slot(
                    slot_dir.unwrap_or_else(default_promoted_slot_dir),
                    !no_verify_sha256,
                )?;
                println!("{}", serde_json::to_string_pretty(&status)?);
                Ok(())
            }
        },
        Command::Bundle { action } => match action {
            BundleCmd::Verify { path, json } => {
                let report = verify_bundle_manifest(&path)?;
                if json {
                    println!("{}", serde_json::to_string_pretty(&report)?);
                } else {
                    println!(
                        "bundle verify {:?}: model={} recipe={:?} checks={}",
                        report.status,
                        report.base_model,
                        report.recipe,
                        report.checks.len()
                    );
                    for chk in &report.checks {
                        let mark = if chk.passed { "OK" } else { "FAIL" };
                        println!("  [{mark}] {}: {}", chk.name, chk.detail);
                    }
                }
                if report.status != BundleVerifyStatus::Verified {
                    bail!(
                        "bundle verification failed ({:?}): {}",
                        report.status,
                        report.errors.join("; ")
                    );
                }
                Ok(())
            }
        },
        Command::StageHf { target } => cmd_stage_hf(*target),
        Command::Job { action } => run_job_cli(&plugin_args, action),
        Command::Profile { action } => run_profile_cli(&plugin_args, action),
        Command::Distill(args) => run_standalone_distill(&plugin_args, *args),
        Command::Plugin => run_async_plugin(plugin_args),
        other => dispatch_ai_parity_command(&plugin_args, other),
    }
}

fn dispatch_ai_parity_command(
    plugin_args: &mesh_distill::cli::PluginArgs,
    command: Command,
) -> Result<()> {
    match command {
        Command::Guide { no_playbook } => cmd_guide(plugin_args, !no_playbook),
        Command::Reports { extra } => {
            let reports = list_discovered_reports(&plugin_args.resolved_jobs_dir(), &extra);
            println!(
                "{}",
                serde_json::to_string_pretty(&json!({ "reports": reports }))?
            );
            Ok(())
        }
        Command::TestEndpoint {
            base_url,
            model,
            prompt,
            system_prompt,
            max_tokens,
            timeout_secs,
        } => {
            let result = probe_chat_endpoint(&ChatProbeOptions {
                base_url: &base_url,
                model: model.trim(),
                prompt: prompt.trim(),
                system_prompt: system_prompt.as_deref(),
                max_tokens,
                timeout_secs,
                api_key: None,
            })?;
            println!("{}", serde_json::to_string_pretty(&result)?);
            Ok(())
        }
        Command::SearchHf { query, kind, limit } => {
            let parsed_kind = match kind.trim().to_ascii_lowercase().as_str() {
                "models" => HfSearchKind::Models,
                "datasets" => HfSearchKind::Datasets,
                other => bail!("invalid --kind {other:?} (expected 'models' or 'datasets')"),
            };
            let items = search_hf_hub(&query, parsed_kind, limit)?;
            println!(
                "{}",
                serde_json::to_string_pretty(&json!({ "kind": parsed_kind, "items": items }))?
            );
            Ok(())
        }
        _ => unreachable!("handled by dispatch_command"),
    }
}

fn cmd_guide(plugin_args: &mesh_distill::cli::PluginArgs, include_markdown: bool) -> Result<()> {
    let jobs_dir = plugin_args.resolved_jobs_dir();
    let jobs = JobStore::open(&jobs_dir)
        .and_then(|s| s.list())
        .unwrap_or_default();
    let py_bin = resolve_effective_worker_python(&plugin_args.worker_python)
        .display()
        .to_string();
    let preflight = run_preflight(&plugin_args.mesh_llm, &py_bin);
    let slot_dir = default_promoted_slot_dir();
    let slot =
        inspect_promoted_slot(&slot_dir, false).unwrap_or(distill_export::PromotedSlotStatus {
            slot_dir,
            has_active: false,
            active_gguf: None,
            active_file_exists: false,
            active_file_bytes: None,
            active_sha256: None,
            active_sha256_verified: None,
            previous_gguf: None,
            rollback_available: false,
        });
    let discovered = discover_local_paths(&jobs_dir);
    let supervisor = SupervisorStatus {
        observation_state: "standalone_cli".to_string(),
        active_inference_count: 0,
        idle_gpu: true,
        active_job_id: None,
        active_job_phase: None,
        active_job_progress: None,
        active_worker_pid: None,
        preemptions_total: 0,
        preempt_policy: if plugin_args.no_preempt {
            PreemptPolicy::AllowConcurrent
        } else {
            PreemptPolicy::PreemptOnInference
        },
        auto_resume_idle_secs: plugin_args.resolved_auto_resume_idle_secs(),
        max_temp_celsius: plugin_args.max_temp_celsius,
        min_free_disk_gib: plugin_args.min_free_disk_gib,
        max_power_mw: plugin_args.max_power_mw,
        max_wall_secs: plugin_args.max_wall_secs,
        auto_distill_enabled: false,
        auto_distill_last_status: None,
    };
    let guide = build_workflow_guide(
        &supervisor,
        &preflight,
        &jobs,
        &slot,
        &discovered,
        include_markdown,
    );
    println!("{}", serde_json::to_string_pretty(&guide)?);
    Ok(())
}

fn run_job_cli(plugin_args: &mesh_distill::cli::PluginArgs, action: JobCmd) -> Result<()> {
    let store = JobStore::open(plugin_args.resolved_jobs_dir()).context("open JobStore")?;
    match action {
        JobCmd::Plan(args) => cmd_job_plan(&store, plugin_args, *args),
        JobCmd::Status { job_id } => {
            let id = JobId::try_new(job_id)?;
            let rec = store.load(&id)?;
            println!("{}", serde_json::to_string_pretty(&rec)?);
            Ok(())
        }
        JobCmd::List => {
            let list = store.list()?;
            println!("{}", serde_json::to_string_pretty(&list)?);
            Ok(())
        }
        JobCmd::Cancel { job_id } => {
            let id = JobId::try_new(job_id)?;
            let pending =
                store.request_cancel(&id, Some("cancellation requested via CLI".to_string()))?;
            let rec = if pending.phase == JobPhase::Cancelled {
                pending
            } else {
                if let Some(pgid) = pending.worker_pgid {
                    terminate_recorded_worker_group(pgid, pending.worker_start_marker.as_deref())
                        .with_context(|| {
                        format!("failed terminating worker group {pgid} for job {id}")
                    })?;
                }
                let live_external_owner = pending.owner_pid.is_some_and(|owner| {
                    owner != std::process::id()
                        && is_recorded_worker_live(
                            Some(owner),
                            pending.owner_start_marker.as_deref(),
                        )
                });
                if live_external_owner {
                    // Leave cancel_requested = true intact so the live owning supervisor
                    // (e.g. running post-training GGUF conversion or finalizing the worker)
                    // stops cleanly and records terminal Cancelled itself.
                    pending
                } else {
                    store.transition(
                        &id,
                        JobPhase::Cancelled,
                        Some("cancelled via CLI".to_string()),
                    )?
                }
            };
            println!("{}", serde_json::to_string_pretty(&rec)?);
            Ok(())
        }
        JobCmd::Delete { job_id } => {
            let id = JobId::try_new(job_id)?;
            let deleted = store.delete(&id)?;
            println!(
                "{}",
                serde_json::to_string_pretty(&serde_json::json!({
                    "deleted": true,
                    "job": deleted,
                }))?
            );
            Ok(())
        }
        JobCmd::Run { job_id } => run_standalone_job(&store, plugin_args, &job_id),
        JobCmd::Logs { job_id, lines } => {
            let id = JobId::try_new(job_id)?;
            let rec = store.load(&id)?;
            let logs = read_job_logs(&rec.spec.output_dir, &id, usize::from(lines));
            println!("{}", serde_json::to_string_pretty(&logs)?);
            Ok(())
        }
        JobCmd::Promote {
            job_id,
            base_report,
            tuned_report,
            slot_dir,
            allow_unverified_digest,
        } => {
            let id = JobId::try_new(job_id)?;
            let (slot, verdict, bundle) = promote_job_artifact(
                &store,
                &id,
                base_report.as_deref(),
                tuned_report.as_deref(),
                slot_dir.as_deref(),
                allow_unverified_digest,
            )
            .map_err(anyhow::Error::msg)?;
            println!(
                "{}",
                serde_json::to_string_pretty(&json!({
                    "slot": slot,
                    "verdict": verdict,
                    "bundle": bundle,
                }))?
            );
            Ok(())
        }
    }
}

async fn configure_standalone_supervisor(
    sup: TrainerSupervisor,
    plugin_args: &mesh_distill::cli::PluginArgs,
) -> TrainerSupervisor {
    sup.set_mesh_llm_bin(plugin_args.mesh_llm.clone());
    if plugin_args.max_temp_celsius.is_some() {
        sup.set_max_temp_celsius(plugin_args.max_temp_celsius).await;
    }
    if plugin_args.min_free_disk_gib.is_some() {
        sup.set_min_free_disk_gib(plugin_args.min_free_disk_gib)
            .await;
    }
    if plugin_args.max_power_mw.is_some() {
        sup.set_max_power_mw(plugin_args.max_power_mw).await;
    }
    if plugin_args.max_wall_secs.is_some() {
        sup.set_max_wall_secs(plugin_args.max_wall_secs).await;
    }
    let auto_resume = plugin_args.resolved_auto_resume_idle_secs();
    if auto_resume > 0 {
        sup.set_auto_resume_cooldown(Some(Duration::from_secs(auto_resume)))
            .await;
    }
    sup
}

async fn build_standalone_supervisor(
    store: JobStore,
    plugin_args: &mesh_distill::cli::PluginArgs,
) -> TrainerSupervisor {
    let policy = if plugin_args.no_preempt {
        PreemptPolicy::AllowConcurrent
    } else {
        PreemptPolicy::PreemptOnInference
    };
    let sup = TrainerSupervisor::new(
        store,
        plugin_args.worker_python.clone(),
        plugin_args.worker_script.clone(),
        policy,
    );
    configure_standalone_supervisor(sup, plugin_args).await
}

async fn build_standalone_supervisor_deferred(
    plugin_args: &mesh_distill::cli::PluginArgs,
) -> TrainerSupervisor {
    let policy = if plugin_args.no_preempt {
        PreemptPolicy::AllowConcurrent
    } else {
        PreemptPolicy::PreemptOnInference
    };
    let sup = TrainerSupervisor::new_deferred(
        plugin_args.resolved_jobs_dir(),
        plugin_args.worker_python.clone(),
        plugin_args.worker_script.clone(),
        policy,
    );
    configure_standalone_supervisor(sup, plugin_args).await
}

fn run_profile_cli(plugin_args: &mesh_distill::cli::PluginArgs, action: ProfileCmd) -> Result<()> {
    let store = ProfileStore::for_jobs_dir(&plugin_args.resolved_jobs_dir());
    match action {
        ProfileCmd::List => {
            let profiles = store.list()?;
            println!("{}", serde_json::to_string_pretty(&profiles)?);
            Ok(())
        }
        ProfileCmd::Recommend => {
            let rec = recommend_host_profile_with_python(Some(&plugin_args.worker_python));
            let resolved = store.get(rec.profile.as_str())?;
            println!(
                "{}",
                serde_json::to_string_pretty(&json!({
                    "profile": rec.profile,
                    "reason": rec.reason,
                    "config": resolved,
                }))?
            );
            Ok(())
        }
        ProfileCmd::Save {
            id,
            label,
            hardware_hint,
            base_model,
            recipe,
            secret_policy,
            no_recover_verified_drafts,
            min_examples,
            max_seq_len,
            lora_r,
            lora_alpha,
            checkpoint_interval_steps,
            max_wall_secs,
            quant_type,
            no_export_gguf,
            packing,
            use_liger_kernel,
            allow_cpu_fallback,
        } => {
            let cfg = DistillProfileConfig {
                label: label.unwrap_or_else(|| id.clone()),
                id,
                hardware_hint,
                builtin: false,
                base_model,
                recipe,
                secret_policy,
                recover_verified_drafts: !no_recover_verified_drafts,
                min_examples,
                max_seq_len,
                lora_r,
                lora_alpha,
                checkpoint_interval_steps,
                max_wall_secs,
                quant_type,
                export_gguf: !no_export_gguf,
                packing,
                use_liger_kernel,
                allow_cpu_fallback,
            };
            let saved = store.save(cfg)?;
            println!("{}", serde_json::to_string_pretty(&saved)?);
            Ok(())
        }
        ProfileCmd::Delete { id } => {
            let outcome = store.delete(&id)?;
            println!("{}", serde_json::to_string_pretty(&outcome)?);
            Ok(())
        }
    }
}

fn resolve_tri_flag(override_pair: (bool, bool), profile_default: bool) -> bool {
    match override_pair {
        (true, _) => true,
        (false, true) => false,
        (false, false) => profile_default,
    }
}

fn build_standalone_distill_prepare(
    args: &DistillArgs,
    prof: Option<&DistillProfileConfig>,
) -> PrepareOptions {
    let recover_verified_drafts =
        args.recover_verified_drafts || prof.is_some_and(|p| p.recover_verified_drafts);
    PrepareOptions {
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
        secret_policy: args.secret_policy,
        redact_emails: args.redact_emails,
    }
}

fn build_standalone_distill_options(
    plugin_args: &mesh_distill::cli::PluginArgs,
    args: DistillArgs,
) -> Result<DistillOptions> {
    let prof = args
        .profile
        .as_deref()
        .map(|id| {
            resolve_profile_config_with_python(
                &plugin_args.resolved_jobs_dir(),
                Some(&plugin_args.worker_python),
                id,
            )
        })
        .transpose()?;
    let prepare = build_standalone_distill_prepare(&args, prof.as_ref());
    let source = resolve_distill_source(args.open_traffic, args.tasks, args.holdout_tasks)?;
    let export_gguf = args.export_gguf || prof.as_ref().is_some_and(|p| p.export_gguf);
    let quant_type = args
        .quant_type
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(str::to_string)
        .or_else(|| prof.as_ref().map(|p| p.quant_type.clone()));
    let post_train = PostTrainOptions {
        export_gguf,
        skippy_quantize_bin: args.skippy_quantize,
        promote_base_report: args.promote_base_report,
        promote_tuned_report: args.promote_tuned_report,
        promote_eval_url: args.promote_eval_url,
        promote_auto_serve: args.promote_auto_serve,
        promote_eval_ctx_size: args.promote_eval_ctx_size,
        promote_mesh_llm_bin: (args.promote_auto_serve && plugin_args.mesh_llm != "mesh-llm")
            .then(|| std::path::PathBuf::from(&plugin_args.mesh_llm)),
        promote_tasks: args.promote_tasks,
        promote_slot_dir: args.promote_slot_dir,
    };
    Ok(DistillOptions {
        captures: args.captures,
        source,
        prepare,
        work_dir: args.work_dir,
        base_model: args.base_model.unwrap_or_else(|| {
            prof.as_ref()
                .map_or("Qwen/Qwen3-4B", |p| p.base_model.as_str())
                .to_string()
        }),
        base_model_revision: args.base_model_revision,
        recipe: args.recipe.or_else(|| prof.as_ref().map(|p| p.recipe)),
        min_examples: args.min_examples as usize,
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
        quant_type,
        license: args.license,
        packing: resolve_tri_flag(
            (args.packing, args.no_packing),
            prof.as_ref().is_some_and(|p| p.packing),
        ),
        use_liger_kernel: resolve_tri_flag(
            (args.use_liger_kernel, args.no_use_liger_kernel),
            prof.as_ref().is_some_and(|p| p.use_liger_kernel),
        ),
        allow_cpu_fallback: resolve_tri_flag(
            (args.allow_cpu_fallback, args.no_allow_cpu_fallback),
            prof.as_ref().is_some_and(|p| p.allow_cpu_fallback),
        ),
        post_train,
        run_mode: if args.dry_run {
            DistillRunMode::DryRun
        } else {
            DistillRunMode::Execute
        },
    })
}

fn run_standalone_distill(
    plugin_args: &mesh_distill::cli::PluginArgs,
    args: DistillArgs,
) -> Result<()> {
    let json_out = args.json;
    let opts = build_standalone_distill_options(plugin_args, args)?;
    let report = if opts.run_mode == DistillRunMode::DryRun {
        preview_distill_dry_run_for_worker(&opts, &plugin_args.worker_script)?
    } else {
        let rt = tokio::runtime::Builder::new_multi_thread()
            .worker_threads(2)
            .enable_all()
            .build()?;
        rt.block_on(async move {
            let sup = build_standalone_supervisor_deferred(plugin_args).await;
            run_distill_async(opts, sup, DistillExecMode::StartAndWait).await
        })?
    };
    if json_out {
        println!("{}", serde_json::to_string_pretty(&report)?);
    } else {
        println!(
            "mesh-distill distill {:?}: recipe={} sft={} dpo={} ({})",
            report.status,
            report.recipe,
            report.prepare_stats.kept_examples,
            report.prepare_stats.kept_dpo_pairs,
            report.detail
        );
    }
    match report.status {
        DistillStatus::DryRunReady | DistillStatus::Completed | DistillStatus::Started => Ok(()),
        DistillStatus::InsufficientYield | DistillStatus::Preempted | DistillStatus::Failed => {
            bail!("{}", report.detail)
        }
    }
}

fn run_standalone_job(
    store: &JobStore,
    plugin_args: &mesh_distill::cli::PluginArgs,
    job_id: &str,
) -> Result<()> {
    let id = JobId::try_new(job_id)?;
    let rt = tokio::runtime::Builder::new_multi_thread()
        .worker_threads(2)
        .enable_all()
        .build()?;
    let store = store.clone();
    rt.block_on(async move {
        let sup = build_standalone_supervisor(store, plugin_args).await;
        // Install the Ctrl-C handler before start_job spawns the worker process group, and run
        // start_job inside an owned task so a SIGINT mid-admission still lets shutdown unwind
        // the admission reservation and clean up any claim or child cleanly.
        let ctrl_c = tokio::signal::ctrl_c();
        tokio::pin!(ctrl_c);
        let sup_for_start = sup.clone();
        let id_for_start = id.clone();
        let mut start_task =
            tokio::spawn(async move { sup_for_start.start_job(&id_for_start).await });
        let started = tokio::select! {
            biased;
            sig = &mut ctrl_c => {
                sig.context("listen for Ctrl-C during standalone job startup")?;
                let _ = sup.preempt_active("interrupted by Ctrl-C").await;
                sup.shutdown().await;
                let _ = start_task.await;
                None
            }
            res = &mut start_task => Some(res.context("join standalone job startup task")??),
        };
        let final_rec = if started.is_some() {
            let sup_for_settle = sup.clone();
            let id_for_settle = id.clone();
            let mut settle_task =
                tokio::spawn(
                    async move { sup_for_settle.wait_until_settled(&id_for_settle).await },
                );
            tokio::select! {
                settled = &mut settle_task => settled.context("join settlement task")??,
                sig = &mut ctrl_c => {
                    sig.context("listen for Ctrl-C during standalone job run")?;
                    let _ = sup.preempt_active("interrupted by Ctrl-C").await;
                    sup.shutdown().await;
                    settle_task.await.context("join settlement task after Ctrl-C")??
                }
            }
        } else {
            sup.wait_until_settled(&id).await?
        };
        println!("{}", serde_json::to_string_pretty(&final_rec)?);
        if final_rec.phase != JobPhase::Succeeded {
            bail!("job {} finished in phase {:?}", id, final_rec.phase);
        }
        Ok(())
    })
}

fn run_async_plugin(args: mesh_distill::cli::PluginArgs) -> Result<()> {
    let rt = tokio::runtime::Builder::new_multi_thread()
        .worker_threads(2)
        .enable_all()
        .build()
        .context("build tokio runtime")?;
    let res = rt.block_on(run_mesh_plugin(args));
    rt.shutdown_timeout(Duration::from_secs(2));
    res
}
