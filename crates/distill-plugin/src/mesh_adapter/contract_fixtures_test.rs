//! Contract tests keeping `web-ui/tests/fixtures/rust-contracts.json` in lockstep with
//! the actual Rust `serde` types serialized and deserialized by `mesh-distill`.

use std::collections::BTreeMap;
use std::fs;
use std::path::{Path, PathBuf};
use std::str::FromStr;

use distill_core::{
    CaptureInspection, CapturePruneSummary, DatasetFormat, DistillProfile, IngestManifest, JobId,
    JobPhase, JobProgress, JobRecord, JobSpec, PostTrainPipeline, PostTrainQuantizeSpec,
    PrepareStats, SecretPolicy, TrainRecipe,
};
use distill_export::{
    BundleCheckEntry, BundleVerificationReport, BundleVerifyStatus, ExportBackend,
    PromotedSlotStatus, build_export_plan,
};
use distill_verify::{
    Decision, GateCheckResults, GateStatus, GoNoGoVerdict, SliceGateStatus, SliceGateSummary,
    SliceGateVerdict, SliceSummary, SplitSummary, WinLossTie,
};
use serde_json::{Value, json};

use crate::distill_flow::{DistillReport, DistillStatus};
use crate::hw_probe::{GpuDeviceInfo, PreflightReport, WorkerDepsProbe};
use crate::supervisor::{PreemptPolicy, SupervisorStatus};
use crate::worker_log::JobLogsSnapshot;

use super::VERSION;
use super::args::{
    CapturePruneOpArgs, CompareOpArgs, DistillOpArgs, ExportPlanOpArgs, GradeOpArgs,
    IngestDatasetOpArgs, JobIdOpArgs, PlanJobOpArgs, PrepareOpArgs, VerifyBundleOpArgs,
};

fn sample_status() -> Value {
    let status = SupervisorStatus {
        observation_state: "active".to_string(),
        active_inference_count: 0,
        idle_gpu: true,
        active_job_id: Some(JobId::try_new("job-sft-running").expect("valid id")),
        active_job_phase: Some(JobPhase::RunningSft),
        active_job_progress: Some(JobProgress {
            stage: "sft".to_string(),
            completed: Some(36),
            total: Some(120),
            loss: Some(0.412),
            message: Some("epoch 2/4".to_string()),
            updated_at_unix_secs: 1_760_000_200,
        }),
        active_worker_pid: Some(42_420),
        preemptions_total: 2,
        preempt_policy: PreemptPolicy::PreemptOnInference,
        auto_resume_idle_secs: 90,
        max_temp_celsius: Some(82),
        min_free_disk_gib: Some(25),
        max_power_mw: Some(15_000),
        max_wall_secs: Some(3_600),
        auto_distill_enabled: false,
        auto_distill_last_status: None,
    };
    json!({
        "plugin_name": "mesh-distill",
        "version": VERSION,
        "jobs_dir": "/var/lib/mesh-distill/jobs",
        "supervisor": status,
        "negotiated_capabilities": {
            "inference_observation": true,
            "plugin_status": true
        }
    })
}

fn sample_status_not_granted() -> Value {
    let status = SupervisorStatus {
        observation_state: "not_granted: plugin `mesh-distill` may not observe local inference: the operator has not set allow_inference_observation = true for it".to_string(),
        active_inference_count: 0,
        idle_gpu: false,
        active_job_id: None,
        active_job_phase: None,
        active_job_progress: None,
        active_worker_pid: None,
        preemptions_total: 0,
        preempt_policy: PreemptPolicy::PreemptOnInference,
        auto_resume_idle_secs: 0,
        max_temp_celsius: None,
        min_free_disk_gib: None,
        max_power_mw: None,
        max_wall_secs: None,
        auto_distill_enabled: false,
        auto_distill_last_status: None,
    };
    json!({
        "plugin_name": "mesh-distill",
        "version": VERSION,
        "jobs_dir": "/var/lib/mesh-distill/jobs",
        "supervisor": status,
        "negotiated_capabilities": {
            "inference_observation": false,
            "plugin_status": true
        }
    })
}

fn sample_preflight() -> PreflightReport {
    PreflightReport {
        os: "linux".to_string(),
        arch: "x86_64".to_string(),
        mem_total_mib: Some(64_000),
        mem_available_mib: Some(36_225),
        swap_free_mib: Some(8_192),
        jetson_tegra: false,
        board_power_mw: None,
        max_temp_celsius: Some(66),
        free_disk_mib: Some(128_000),
        gpus: vec![GpuDeviceInfo {
            name: "NVIDIA GeForce RTX 4090".to_string(),
            vram_total_mib: Some(24_564),
            vram_free_mib: Some(22_100),
            unified_memory: false,
        }],
        mesh_llm_version: Some("mesh-llm 0.81.0".to_string()),
        jq_version: Some("jq-1.8.2".to_string()),
        skippy_quantize_found: true,
        llama_quantize_found: false,
        worker_python_version: Some("Python 3.12.8".to_string()),
        mlx_lm_found: false,
        resolved_mesh_llm_bin: "/usr/local/bin/mesh-llm".to_string(),
        worker_deps: WorkerDepsProbe {
            resolved_python: "/opt/mesh-distill/venv/bin/python".to_string(),
            torch_version: Some("2.6.0+cu124".to_string()),
            cuda_available: true,
            peft_found: true,
            trl_found: true,
            bitsandbytes_found: true,
            transformers_found: true,
            datasets_found: true,
            accelerate_found: true,
            mlx_lm_found: false,
            ready_to_train: true,
            missing_deps: Vec::new(),
            ..WorkerDepsProbe::default()
        },
    }
}

fn sample_jobs() -> Vec<JobRecord> {
    let mut running_spec = JobSpec::new(
        "Qwen/Qwen3-4B".to_string(),
        PathBuf::from("staging/dataset/train_sft.jsonl"),
        PathBuf::from("staging/job-sft-running"),
    );
    running_spec.recipe = Some(TrainRecipe::SftDpoLora);
    running_spec.train_dpo_path = Some(PathBuf::from("staging/dataset/train_dpo.jsonl"));
    running_spec.post_train = Some(PostTrainPipeline {
        quantize: Some(PostTrainQuantizeSpec::default()),
        promote: None,
    });

    let mut planned_spec = JobSpec::new(
        "Qwen/Qwen3-4B".to_string(),
        PathBuf::from("staging/dataset/train_sft.jsonl"),
        PathBuf::from("staging/job-planned"),
    );
    planned_spec.recipe = Some(TrainRecipe::SftLora);

    let mut succeeded_spec = JobSpec::new(
        "Qwen/Qwen3-4B".to_string(),
        PathBuf::from("staging/dataset/train_sft.jsonl"),
        PathBuf::from("staging/job-succeeded"),
    );
    succeeded_spec.recipe = Some(TrainRecipe::SftDpoLora);
    succeeded_spec.train_dpo_path = Some(PathBuf::from("staging/dataset/train_dpo.jsonl"));
    succeeded_spec.post_train = Some(PostTrainPipeline {
        quantize: Some(PostTrainQuantizeSpec::default()),
        promote: None,
    });

    vec![
        JobRecord {
            id: JobId::try_new("job-planned").expect("valid id"),
            phase: JobPhase::Planned,
            created_at_unix_secs: 1_760_000_000,
            updated_at_unix_secs: 1_760_000_010,
            preempt_count: 0,
            last_detail: Some("queued for idle GPU".to_string()),
            progress: None,
            promoted_gguf_path: None,
            worker_pgid: None,
            worker_start_marker: None,
            owner_pid: None,
            owner_start_marker: None,
            claim_token: None,
            claim_previous_phase: None,
            cancel_requested: false,
            spec: planned_spec,
        },
        JobRecord {
            id: JobId::try_new("job-sft-running").expect("valid id"),
            phase: JobPhase::RunningSft,
            created_at_unix_secs: 1_760_000_100,
            updated_at_unix_secs: 1_760_000_200,
            preempt_count: 1,
            last_detail: Some("training sft".to_string()),
            progress: Some(JobProgress {
                stage: "sft".to_string(),
                completed: Some(36),
                total: Some(120),
                loss: Some(0.412),
                message: Some("epoch 2/4".to_string()),
                updated_at_unix_secs: 1_760_000_200,
            }),
            promoted_gguf_path: None,
            worker_pgid: Some(42_420),
            worker_start_marker: None,
            owner_pid: Some(10_001),
            owner_start_marker: None,
            claim_token: None,
            claim_previous_phase: Some(JobPhase::Preempted),
            cancel_requested: false,
            spec: running_spec,
        },
        JobRecord {
            id: JobId::try_new("job-succeeded").expect("valid id"),
            phase: JobPhase::Succeeded,
            created_at_unix_secs: 1_759_990_000,
            updated_at_unix_secs: 1_759_995_000,
            preempt_count: 0,
            last_detail: Some("completed cleanly".to_string()),
            progress: Some(JobProgress {
                stage: "quantize".to_string(),
                completed: Some(1),
                total: Some(1),
                loss: None,
                message: Some("Q4_K_M ready".to_string()),
                updated_at_unix_secs: 1_759_995_000,
            }),
            promoted_gguf_path: Some(PathBuf::from(
                "staging/job-succeeded/export/model-Q4_K_M.gguf",
            )),
            worker_pgid: None,
            worker_start_marker: None,
            owner_pid: None,
            owner_start_marker: None,
            claim_token: None,
            claim_previous_phase: None,
            cancel_requested: false,
            spec: succeeded_spec,
        },
    ]
}

fn sample_job_logs() -> JobLogsSnapshot {
    JobLogsSnapshot {
        job_id: "job-sft-running".to_string(),
        worker_log_path: Some(PathBuf::from(
            "staging/job-sft-running/worker-job-sft-running.log",
        )),
        worker_log_tail: vec![
            "=== job job-sft-running worker run ===".to_string(),
            "step 12/120 loss=0.8910".to_string(),
            "step 24/120 loss=0.6140".to_string(),
            "step 36/120 loss=0.4120".to_string(),
        ],
        eval_server_log_path: Some(PathBuf::from(
            "staging/job-sft-running/export/eval-server-job-sft-running.log",
        )),
        eval_server_log_tail: vec!["eval server ready on 127.0.0.1:19401".to_string()],
    }
}

fn sample_slot_active() -> PromotedSlotStatus {
    PromotedSlotStatus {
        slot_dir: PathBuf::from("/var/lib/mesh-distill/slot"),
        has_active: true,
        active_gguf: Some(PathBuf::from(
            "/var/lib/mesh-distill/slot/qwen3-4b-moa-Q4_K_M.gguf",
        )),
        active_sha256: Some(
            "a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f90".to_string(),
        ),
        active_file_exists: true,
        active_file_bytes: Some(2_684_354_560),
        active_sha256_verified: Some(true),
        previous_gguf: Some(PathBuf::from(
            "/var/lib/mesh-distill/slot/qwen3-4b-prev-Q4_K_M.gguf",
        )),
        rollback_available: true,
    }
}

fn sample_slot_empty() -> PromotedSlotStatus {
    PromotedSlotStatus {
        slot_dir: PathBuf::from("/var/lib/mesh-distill/slot"),
        has_active: false,
        active_gguf: None,
        active_sha256: None,
        active_file_exists: false,
        active_file_bytes: None,
        active_sha256_verified: None,
        previous_gguf: None,
        rollback_available: false,
    }
}

fn sample_capture_inspect() -> CaptureInspection {
    CaptureInspection {
        path: "/tmp/moa-captures.jsonl".to_string(),
        file_bytes: 524_288,
        total_lines: 140,
        valid_json_lines: 138,
        synthesized_turns: 96,
        multi_draft_turns: 84,
        turns_with_secrets: 3,
        oldest_ts_unix_secs: Some(1_759_900_000),
        newest_ts_unix_secs: Some(1_760_000_000),
        sample_preview: Vec::new(),
    }
}

fn sample_capture_prune() -> CapturePruneSummary {
    CapturePruneSummary {
        path: "/tmp/moa-captures.jsonl".to_string(),
        lines_before: 140,
        lines_kept: 125,
        lines_removed_age: 12,
        lines_removed_secrets: 3,
        dry_run: true,
    }
}

fn sample_compare() -> Value {
    let mut slices = BTreeMap::new();
    slices.insert(
        "sql".to_string(),
        SliceGateVerdict {
            status: SliceGateStatus::Pass,
            base_count: 15,
            tuned_count: 15,
            strict_pass_pp_delta: 26.7,
            reasoning_delta: 14.2,
            grounding_violation_pp_delta: 0.0,
            win_loss_tie: Some(WinLossTie {
                wins: 6,
                losses: 1,
                ties: 8,
            }),
        },
    );
    slices.insert(
        "jq".to_string(),
        SliceGateVerdict {
            status: SliceGateStatus::Skipped,
            base_count: 4,
            tuned_count: 4,
            strict_pass_pp_delta: 0.0,
            reasoning_delta: 2.5,
            grounding_violation_pp_delta: 0.0,
            win_loss_tie: Some(WinLossTie {
                wins: 1,
                losses: 0,
                ties: 3,
            }),
        },
    );
    let verdict = GoNoGoVerdict {
        decision: Decision::Go,
        eval_reasoning_delta: 12.4,
        eval_style_delta: 5.1,
        eval_strict_pass_pp_delta: 22.5,
        eval_grounding_violation_pp_delta: 0.0,
        eval_escalation_pp_delta: -8.0,
        control_strict_pass_pp_delta: 0.0,
        gates: GateCheckResults {
            reasoning_gain: GateStatus::Pass,
            strict_pass_gain: GateStatus::Pass,
            no_control_regression: GateStatus::Pass,
            no_grounding_regression: GateStatus::Pass,
            no_slice_regression: GateStatus::Pass,
        },
        slices,
        slice_gate: Some(SliceGateSummary {
            evaluated_slices: 1,
            skipped_slices: 1,
            min_slice_count: 6,
            min_slice_strict_pass_pp_delta: -10.0,
            min_slice_strict_pass_loss_count: 3,
            min_slice_reasoning_delta: -6.0,
            min_slice_total_reasoning_loss: 180.0,
        }),
    };
    let wlt = WinLossTie {
        wins: 11,
        losses: 1,
        ties: 8,
    };
    json!({
        "verdict": verdict,
        "eval_win_loss_tie": wlt,
    })
}

fn sample_grade_summary() -> BTreeMap<String, SplitSummary> {
    let mut eval_slices = BTreeMap::new();
    eval_slices.insert(
        "sql".to_string(),
        SliceSummary {
            count: 15,
            strict_pass: 13,
            strict_pass_pct: 86.7,
            mean_score: 94.0,
            mean_style_score: 38.0,
            mean_reasoning_score: 56.0,
            grounding_violation_pct: 0.0,
            request_errors: 0,
        },
    );
    let mut map = BTreeMap::new();
    map.insert(
        "eval".to_string(),
        SplitSummary {
            count: 20,
            strict_pass: 17,
            strict_pass_pct: 85.0,
            mean_score: 92.5,
            mean_style_score: 37.5,
            mean_reasoning_score: 55.0,
            grounding_violation_pct: 0.0,
            escalation_rate_pct: 5.0,
            request_errors: 0,
            latency_p50_ms: 410.5,
            latency_p95_ms: 780.0,
            check_rates_pct: BTreeMap::from([("schema_exact".to_string(), 95.0)]),
            slices: eval_slices,
        },
    );
    map.insert(
        "control".to_string(),
        SplitSummary {
            count: 10,
            strict_pass: 10,
            strict_pass_pct: 100.0,
            mean_score: 100.0,
            mean_style_score: 40.0,
            mean_reasoning_score: 60.0,
            grounding_violation_pct: 0.0,
            escalation_rate_pct: 0.0,
            request_errors: 0,
            latency_p50_ms: 350.0,
            latency_p95_ms: 610.0,
            check_rates_pct: BTreeMap::new(),
            slices: BTreeMap::new(),
        },
    );
    map
}

fn sample_distill_dry_run() -> DistillReport {
    DistillReport {
        status: DistillStatus::DryRunReady,
        prepared_dir: None,
        artifacts_dir: PathBuf::from("staging/distill/runs/run-1/artifacts"),
        prepare_stats: PrepareStats {
            capture_lines_read: 140,
            skipped_invalid_json: 2,
            skipped_not_synthesized: 42,
            skipped_too_few_drafts: 12,
            skipped_missing_user_or_final: 0,
            skipped_eval_or_control_leak: 4,
            skipped_unknown_task: 6,
            skipped_failed_verification: 8,
            skipped_duplicate_prompt: 4,
            kept_examples: 62,
            kept_replay: 10,
            kept_refined: 18,
            kept_multi_draft: 58,
            kept_recovered_drafts: 7,
            kept_dpo_pairs: 24,
            skipped_secret_turns: 0,
            redacted_turns: 3,
        },
        min_examples: 10,
        recipe: "sft-dpo-lora".to_string(),
        job: None,
        bundle_verification: None,
        detail: "dry-run ready: 62 SFT examples and 24 DPO pairs meet min_examples=10".to_string(),
    }
}

fn sample_ingest_manifest() -> IngestManifest {
    IngestManifest {
        format: DatasetFormat::Auto,
        input_files: vec!["consented-chat.jsonl".to_string()],
        secret_policy: SecretPolicy::Redact,
        redact_emails: false,
        kept_examples: 128,
        kept_val_examples: 16,
        skipped_invalid: 2,
        skipped_secret_turns: 0,
        redacted_turns: 4,
        train_sft_sha256: "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"
            .to_string(),
        val_sft_sha256: Some(
            "fedcba9876543210fedcba9876543210fedcba9876543210fedcba9876543210".to_string(),
        ),
        test_sha256: None,
    }
}

fn sample_verify_bundle() -> BundleVerificationReport {
    BundleVerificationReport {
        status: BundleVerifyStatus::Verified,
        manifest_path: PathBuf::from("staging/job-succeeded/bundle-manifest.json"),
        bundle_dir: PathBuf::from("staging/job-succeeded"),
        schema_version: 1,
        job_id: Some("job-succeeded".to_string()),
        base_model: "Qwen/Qwen3-4B".to_string(),
        recipe: Some("sft-dpo-lora".to_string()),
        gate_decision: Some("GO".to_string()),
        checks: vec![
            BundleCheckEntry {
                name: "manifest_schema".to_string(),
                passed: true,
                detail: "schema v1 valid".to_string(),
            },
            BundleCheckEntry {
                name: "adapter_files".to_string(),
                passed: true,
                detail: "4 adapter files verified".to_string(),
            },
            BundleCheckEntry {
                name: "quant_gguf".to_string(),
                passed: true,
                detail: "Q4_K_M SHA-256 and GGUF header verified".to_string(),
            },
        ],
        errors: Vec::new(),
    }
}

fn sample_export_plan() -> distill_export::ExportPlan {
    build_export_plan(
        "Qwen/Qwen3-4B",
        None,
        Path::new("staging/job-succeeded/adapter"),
        Path::new("staging/job-succeeded/export"),
        "Q4_K_M",
        None,
        &ExportBackend::SkippyQuantize {
            bin: PathBuf::from("skippy-quantize"),
        },
    )
    .expect("valid export plan")
}

fn normalize_slashes(val: Value) -> Value {
    match val {
        Value::String(s) => Value::String(s.replace('\\', "/")),
        Value::Array(arr) => Value::Array(arr.into_iter().map(normalize_slashes).collect()),
        Value::Object(map) => Value::Object(
            map.into_iter()
                .map(|(k, v)| (k, normalize_slashes(v)))
                .collect(),
        ),
        other => other,
    }
}

fn load_contract_fixture() -> Value {
    let fixture_path = Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("../../web-ui/tests/fixtures/rust-contracts.json");
    let raw = fs::read_to_string(&fixture_path)
        .unwrap_or_else(|e| panic!("read {}: {e}", fixture_path.display()));
    serde_json::from_str(&raw).expect("parse rust-contracts.json")
}

fn normalize_status_version(mut val: Value) -> Value {
    let ver = val
        .get("version")
        .and_then(Value::as_str)
        .expect("status fixture must carry string version");
    assert!(!ver.is_empty(), "status fixture version must not be empty");
    if let Some(obj) = val.as_object_mut() {
        obj.insert("version".to_string(), Value::String(VERSION.to_string()));
    }
    val
}

#[test]
fn web_ui_response_fixtures_match_rust_serde_types() {
    let fixture = load_contract_fixture();

    assert_eq!(
        normalize_status_version(fixture["status"].clone()),
        sample_status()
    );
    assert_eq!(
        normalize_status_version(fixture["status_not_granted"].clone()),
        sample_status_not_granted()
    );
    assert_eq!(
        fixture["check"],
        serde_json::to_value(sample_preflight()).expect("serialize preflight")
    );
    assert_eq!(fixture["list_jobs"], json!({ "jobs": sample_jobs() }));
    assert_eq!(
        fixture["job_logs"],
        serde_json::to_value(sample_job_logs()).expect("serialize job logs")
    );
    assert_eq!(
        fixture["slot_status_active"],
        serde_json::to_value(sample_slot_active()).expect("serialize active slot")
    );
    assert_eq!(
        fixture["slot_status_empty"],
        serde_json::to_value(sample_slot_empty()).expect("serialize empty slot")
    );
    assert_eq!(
        fixture["capture_inspect"],
        serde_json::to_value(sample_capture_inspect()).expect("serialize capture inspect")
    );
    assert_eq!(
        fixture["capture_prune"],
        serde_json::to_value(sample_capture_prune()).expect("serialize capture prune")
    );
    assert_eq!(fixture["compare"], sample_compare());
    assert_eq!(
        fixture["grade"],
        serde_json::to_value(sample_grade_summary()).expect("serialize grade summary")
    );
    assert_eq!(
        fixture["distill_dry_run"],
        serde_json::to_value(sample_distill_dry_run()).expect("serialize distill dry_run")
    );
    assert_eq!(
        fixture["ingest_dataset"],
        serde_json::to_value(sample_ingest_manifest()).expect("serialize ingest manifest")
    );
    assert_eq!(
        fixture["verify_bundle"],
        serde_json::to_value(sample_verify_bundle()).expect("serialize verify bundle")
    );
    assert_eq!(
        fixture["export_plan"],
        normalize_slashes(
            serde_json::to_value(sample_export_plan()).expect("serialize export plan")
        )
    );
    assert_eq!(
        fixture["delete_job"],
        json!({ "deleted": true, "job": sample_jobs()[0] })
    );
    assert_eq!(
        fixture["list_profiles"],
        json!({ "profiles": distill_core::builtin_profiles() })
    );
}

#[test]
fn web_ui_request_fixtures_deserialize_into_op_args() {
    let fixture = load_contract_fixture();

    let prep_open: PrepareOpArgs =
        serde_json::from_value(fixture["requests"]["prepare_open_traffic"].clone())
            .expect("prepare_open_traffic must match PrepareOpArgs");
    assert!(prep_open.open_traffic);
    assert!(prep_open.tasks_path.is_none());
    assert_eq!(
        SecretPolicy::from_str(prep_open.secret_policy.as_deref().expect("policy"))
            .expect("valid policy"),
        SecretPolicy::Redact
    );
    for policy in ["redact", "drop", "off"] {
        assert!(
            SecretPolicy::from_str(policy).is_ok(),
            "UI SecretPolicy '{policy}' must parse in Rust"
        );
    }

    let prep_tasks: PrepareOpArgs =
        serde_json::from_value(fixture["requests"]["prepare_benchmark_tasks"].clone())
            .expect("prepare_benchmark_tasks must match PrepareOpArgs");
    assert!(!prep_tasks.open_traffic);
    assert!(prep_tasks.tasks_path.is_some());

    let plan_dpo: PlanJobOpArgs =
        serde_json::from_value(fixture["requests"]["plan_job_sft_dpo"].clone())
            .expect("plan_job_sft_dpo must match PlanJobOpArgs");
    assert_eq!(
        TrainRecipe::from_str(plan_dpo.recipe.as_deref().expect("recipe set"))
            .expect("valid TrainRecipe"),
        TrainRecipe::SftDpoLora
    );

    let plan_sft: PlanJobOpArgs =
        serde_json::from_value(fixture["requests"]["plan_job_sft_lora"].clone())
            .expect("plan_job_sft_lora must match PlanJobOpArgs");
    assert_eq!(
        TrainRecipe::from_str(plan_sft.recipe.as_deref().expect("recipe set"))
            .expect("valid TrainRecipe"),
        TrainRecipe::SftLora
    );

    let cmp_req: CompareOpArgs = serde_json::from_value(fixture["requests"]["compare"].clone())
        .expect("compare request must match CompareOpArgs");
    assert_ne!(cmp_req.base_report_path, "");

    let grade_req: GradeOpArgs = serde_json::from_value(fixture["requests"]["grade"].clone())
        .expect("grade request must match GradeOpArgs");
    assert_ne!(grade_req.base_url, "");

    let distill_req: DistillOpArgs =
        serde_json::from_value(fixture["requests"]["distill_dry_run"].clone())
            .expect("distill_dry_run must match DistillOpArgs");
    assert!(distill_req.dry_run);
    assert!(
        SecretPolicy::from_str(&distill_req.secret_policy).is_ok(),
        "distill secret_policy must parse"
    );
    for prof in [
        "edge",
        "apu-rocm",
        "workstation",
        "datacenter",
        "apple-silicon",
        "apple-silicon-pro",
        "cpu-smoke",
    ] {
        assert!(
            DistillProfile::from_str(prof).is_ok(),
            "UI DistillProfile '{prof}' must parse in Rust"
        );
    }
    assert_eq!(
        DistillProfile::from_str(distill_req.profile.as_deref().expect("profile set"))
            .expect("valid DistillProfile"),
        DistillProfile::Edge
    );

    let prune_req: CapturePruneOpArgs =
        serde_json::from_value(fixture["requests"]["capture_prune"].clone())
            .expect("capture_prune must match CapturePruneOpArgs");
    assert!(prune_req.dry_run);

    let ingest_req: IngestDatasetOpArgs =
        serde_json::from_value(fixture["requests"]["ingest_dataset"].clone())
            .expect("ingest_dataset must match IngestDatasetOpArgs");
    for fmt in ["auto", "chat", "tools", "completions", "text"] {
        assert!(
            DatasetFormat::from_str(fmt).is_ok(),
            "UI DatasetFormat '{fmt}' must parse in Rust"
        );
    }
    assert_eq!(
        DatasetFormat::from_str(ingest_req.format.as_deref().expect("format")).expect("valid fmt"),
        DatasetFormat::Auto
    );

    let verify_req: VerifyBundleOpArgs =
        serde_json::from_value(fixture["requests"]["verify_bundle"].clone())
            .expect("verify_bundle must match VerifyBundleOpArgs");
    assert_ne!(verify_req.path, "");

    let export_req: ExportPlanOpArgs =
        serde_json::from_value(fixture["requests"]["export_plan"].clone())
            .expect("export_plan must match ExportPlanOpArgs");
    assert_eq!(export_req.quant_type, "Q4_K_M");

    let delete_req: JobIdOpArgs = serde_json::from_value(fixture["requests"]["delete_job"].clone())
        .expect("delete_job must match JobIdOpArgs");
    assert_eq!(delete_req.job_id, "job-planned");
}
