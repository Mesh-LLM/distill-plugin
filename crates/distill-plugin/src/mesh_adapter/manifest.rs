//! Mesh-LLM v3 plugin manifest and host configuration schema builders.

use mesh_llm_plugin::inference_observation::inference_observation;
use mesh_llm_plugin::plugin_status::plugin_status;
use mesh_llm_plugin::{
    capability, config_boolean, config_integer, config_path, config_schema, config_setting,
    config_string, operation, plugin_manifest, proto,
};
use serde_json::json;

use crate::cli::{DEFAULT_WORKER_PYTHON, DEFAULT_WORKER_SCRIPT};

use super::args::{
    CaptureInspectOpArgs, CapturePruneOpArgs, CompareOpArgs, DistillOpArgs, EmptyArgs,
    ExportPlanOpArgs, GradeOpArgs, IngestDatasetOpArgs, JobIdOpArgs, JobLogsOpArgs, PlanJobOpArgs,
    PrepareOpArgs, PromoteJobOpArgs, PromoteOpArgs, RollbackOpArgs, SlotStatusOpArgs,
    VerifyBundleOpArgs,
};

fn build_config_schema(plugin_name: &str) -> mesh_llm_plugin::PluginConfigSchemaBuilder {
    config_schema(plugin_name)
        .setting(
            config_setting("jobs_dir", config_path()).description(
                "Directory storing durable atomic job state JSON records (defaults to $XDG_STATE_HOME/mesh-distill/jobs).",
            ),
        )
        .setting(
            config_setting("worker_python", config_string())
                .description(
                    "Python interpreter with peft/trl/bitsandbytes or mlx_lm (auto-detects managed setup-worker venv when default).",
                )
                .default_value(&json!(DEFAULT_WORKER_PYTHON)),
        )
        .setting(
            config_setting("worker_script", config_path())
                .description(
                    "Path to isolated GPU worker script (workers/cuda-qlora/worker.py or workers/mlx-lora/worker.py).",
                )
                .default_value(&json!(DEFAULT_WORKER_SCRIPT)),
        )
        .setting(
            config_setting("preempt_on_inference", config_boolean())
                .description(
                    "Immediately reap active training workers when local host inference starts.",
                )
                .default_value(&json!(true)),
        )
        .setting(
            config_setting("auto_resume_idle_secs", config_integer())
                .description(
                    "Automatically resume Preempted training jobs once local inference stays idle for this many seconds (0 disables).",
                )
                .default_value(&json!(0)),
        )
        .setting(
            config_setting("max_temp_celsius", config_integer())
                .description(
                    "Optional GPU/SoC thermal ceiling in degrees Celsius (0 disables, or 40..=110) before deferring training admission.",
                )
                .default_value(&json!(0)),
        )
        .setting(
            config_setting("min_free_disk_gib", config_integer())
                .description(
                    "Optional minimum free disk headroom in GiB (0 disables, or 1..=10000) required on output_dir before admitting a job.",
                )
                .default_value(&json!(0)),
        )
        .setting(
            config_setting("max_power_mw", config_integer())
                .description(
                    "Optional maximum Jetson INA3221 board power in milliwatts (0 disables, or 1000..=1000000) before deferring training admission.",
                )
                .default_value(&json!(0)),
        )
        .setting(
            config_setting("max_wall_secs", config_integer())
                .description(
                    "Optional default per-job wall-time ceiling in seconds (0 disables, or 60..=604800) before clean checkpoint preemption.",
                )
                .default_value(&json!(0)),
        )
}

/// Build the Mesh-LLM v3 `PluginManifest` for `mesh-distill`.
#[must_use]
pub fn build_manifest(plugin_name: &str) -> proto::PluginManifest {
    let schema = build_config_schema(plugin_name);

    plugin_manifest()
        .item(capability("model-trainer.v1"))
        .item(capability("distiller:moa-v1"))
        .item(schema)
        .item(inference_observation().required(false))
        .item(plugin_status(1).required(false))
        .item(operation::<EmptyArgs>(
            "status",
            "Return mesh-distill supervisor status, active inference count, idle-GPU flag, and preemption counters.",
        ))
        .item(operation::<EmptyArgs>(
            "check",
            "Probe host RAM, swap, GPU/Jetson unified memory, INA3221 power rail, ML packages, and distillation toolchains.",
        ))
        .item(operation::<PrepareOpArgs>(
            "prepare",
            "Ingest #3298 MESH_MOA_CAPTURE_PATH JSONL logs into verified, secret-scrubbed, leak-free SFT and DPO datasets.",
        ))
        .item(operation::<IngestDatasetOpArgs>(
            "ingest_dataset",
            "Normalize explicit consented chat/tools/completions/text JSONL datasets into redacted train_sft.jsonl + split SHA-256 manifest.",
        ))
        .item(operation::<CaptureInspectOpArgs>(
            "capture_inspect",
            "Inspect turn counts, timestamps, and secret hits in a #3298 capture JSONL log.",
        ))
        .item(operation::<CapturePruneOpArgs>(
            "capture_prune",
            "Atomically prune old or secret-bearing turns from a #3298 capture JSONL log.",
        ))
        .item(operation::<PlanJobOpArgs>(
            "plan_job",
            "Create a durable restart-safe QLoRA SFT (+ optional #3298 DPO and post-train export/gate) job record.",
        ))
        .item(operation::<JobIdOpArgs>(
            "job_status",
            "Return a single durable distillation job record by job_id.",
        ))
        .item(operation::<EmptyArgs>(
            "list_jobs",
            "List all durable distillation jobs sorted by creation time with job_id tie-breaker.",
        ))
        .item(operation::<JobIdOpArgs>(
            "run_job",
            "Admit and launch an isolated GPU trainer subprocess if no local host inference is active.",
        ))
        .item(operation::<JobIdOpArgs>(
            "cancel_job",
            "Immediately reap any running GPU worker process group for job_id and mark it Cancelled.",
        ))
        .item(operation::<JobLogsOpArgs>(
            "job_logs",
            "Return bounded trailing lines of worker-<job_id>.log and eval-server-<job_id>.log for job_id.",
        ))
        .item(operation::<PromoteJobOpArgs>(
            "promote_job",
            "Promote a completed job's exported GGUF into the active slot after #2575 Go/No-Go verification and update bundle-manifest.json.",
        ))
        .item(operation::<CompareOpArgs>(
            "compare",
            "Evaluate Base vs. Tuned reports against pre-registered #2575 Go/No-Go gates.",
        ))
        .item(operation::<GradeOpArgs>(
            "grade",
            "Evaluate a live OpenAI-compatible inference endpoint on eval,control benchmark splits.",
        ))
        .item(operation::<ExportPlanOpArgs>(
            "export_plan",
            "Construct a deterministic SafeTensors -> BF16 GGUF -> quantized GGUF export plan.",
        ))
        .item(operation::<PromoteOpArgs>(
            "promote",
            "Atomically promote a candidate GGUF into slot_dir/active.json iff Base vs. Tuned passes #2575 Go/No-Go gates.",
        ))
        .item(operation::<RollbackOpArgs>(
            "rollback",
            "Atomically roll back slot_dir/active.json to the previous verified promoted GGUF.",
        ))
        .item(operation::<SlotStatusOpArgs>(
            "slot_status",
            "Inspect active promoted GGUF metadata, SHA-256 verification, and rollback availability.",
        ))
        .item(operation::<VerifyBundleOpArgs>(
            "verify_bundle",
            "Cryptographically verify a #1923 bundle-manifest.json against adapter, fused SafeTensors, tokenizer, and GGUF artifacts.",
        ))
        .item(operation::<DistillOpArgs>(
            "distill",
            "Run one-shot #2575/#1923 distillation (prepare -> min_examples yield gate -> plan -> start preemptible job, or side-effect-free dry_run).",
        ))
        .build()
}
