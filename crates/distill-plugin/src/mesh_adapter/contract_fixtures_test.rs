//! Contract tests keeping `web-ui/tests/fixtures/rust-contracts.json` in lockstep with
//! the actual Rust `serde` types serialized and deserialized by `mesh-distill`.

use std::fs;
use std::path::{Path, PathBuf};
use std::str::FromStr;

use distill_core::{
    CaptureInspection, JobId, JobPhase, JobProgress, JobRecord, JobSpec, PostTrainPipeline,
    PostTrainQuantizeSpec, SecretPolicy, TrainRecipe,
};
use distill_export::PromotedSlotStatus;
use serde_json::{Value, json};

use crate::hw_probe::{GpuDeviceInfo, PreflightReport, WorkerDepsProbe};
use crate::supervisor::{PreemptPolicy, SupervisorStatus};
use crate::worker_log::JobLogsSnapshot;

use super::VERSION;
use super::args::{PlanJobOpArgs, PrepareOpArgs};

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
    }
}

#[test]
fn web_ui_contract_fixtures_match_rust_serde_types() {
    let fixture_path = Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("../../web-ui/tests/fixtures/rust-contracts.json");
    let raw = fs::read_to_string(&fixture_path)
        .unwrap_or_else(|e| panic!("read {}: {e}", fixture_path.display()));
    let fixture: Value = serde_json::from_str(&raw).expect("parse rust-contracts.json");

    assert_eq!(fixture["status"], sample_status());
    assert_eq!(fixture["status_not_granted"], sample_status_not_granted());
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

    // Verify request payload fixtures deserialize cleanly into real IPC op structs.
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
}
