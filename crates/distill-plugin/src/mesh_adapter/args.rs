//! JSON-schema operation argument structs and default value helpers for `mesh-distill`.

use distill_core::JobSpec;
use schemars::JsonSchema;
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Default, Serialize, Deserialize)]
pub(super) struct NegotiatedCaps {
    pub(super) inference_observation: bool,
    pub(super) plugin_status: bool,
}

#[derive(Debug, Default, Deserialize, JsonSchema)]
pub(super) struct EmptyArgs {}

#[derive(Debug, Deserialize, JsonSchema)]
pub(super) struct PrepareOpArgs {
    pub(super) capture_paths: Vec<String>,
    #[serde(default)]
    pub(super) tasks_path: Option<String>,
    pub(super) out_dir: String,
    #[serde(default = "default_two")]
    pub(super) min_drafts: usize,
    #[serde(default = "default_hundred")]
    pub(super) min_score: u32,
    #[serde(default)]
    pub(super) recover_verified_drafts: bool,
    #[serde(default)]
    pub(super) open_traffic: bool,
    #[serde(default)]
    pub(super) holdout_tasks_path: Option<String>,
    #[serde(default)]
    pub(super) secret_policy: Option<String>,
    #[serde(default)]
    pub(super) redact_emails: bool,
}

#[derive(Debug, Deserialize, JsonSchema)]
pub(super) struct CaptureInspectOpArgs {
    pub(super) path: String,
    #[serde(default)]
    pub(super) check_emails: bool,
}

#[derive(Debug, Deserialize, JsonSchema)]
pub(super) struct CapturePruneOpArgs {
    pub(super) path: String,
    #[serde(default)]
    pub(super) max_age_days: Option<u64>,
    #[serde(default)]
    pub(super) drop_secrets: bool,
    #[serde(default)]
    pub(super) check_emails: bool,
    #[serde(default)]
    pub(super) dry_run: bool,
}

#[derive(Debug, Default, Deserialize, JsonSchema)]
pub(super) struct SlotStatusOpArgs {
    #[serde(default)]
    pub(super) slot_dir: Option<String>,
    #[serde(default)]
    pub(super) no_verify_sha256: bool,
}

#[derive(Debug, Deserialize, JsonSchema)]
pub(super) struct JobLogsOpArgs {
    pub(super) job_id: String,
    #[serde(default = "default_log_lines")]
    pub(super) lines: usize,
}

const fn default_log_lines() -> usize {
    100
}

const fn default_two() -> usize {
    2
}

const fn default_hundred() -> u32 {
    100
}

#[derive(Debug, Deserialize, JsonSchema)]
pub(super) struct IngestDatasetOpArgs {
    pub(super) input_paths: Vec<String>,
    pub(super) out_dir: String,
    #[serde(default)]
    pub(super) format: Option<String>,
    #[serde(default)]
    pub(super) val_path: Option<String>,
    #[serde(default)]
    pub(super) test_path: Option<String>,
    #[serde(default)]
    pub(super) secret_policy: Option<String>,
    #[serde(default)]
    pub(super) redact_emails: bool,
}

#[derive(Debug, Deserialize, JsonSchema)]
pub(super) struct PromoteJobOpArgs {
    pub(super) job_id: String,
    #[serde(default)]
    pub(super) base_report_path: Option<String>,
    #[serde(default)]
    pub(super) tuned_report_path: Option<String>,
    #[serde(default)]
    pub(super) slot_dir: Option<String>,
    #[serde(default)]
    pub(super) allow_unverified_digest: bool,
}

#[derive(Debug, Deserialize, JsonSchema)]
pub(super) struct PlanJobOpArgs {
    pub(super) base_model: String,
    #[serde(default)]
    pub(super) base_model_revision: Option<String>,
    #[serde(default)]
    pub(super) recipe: Option<String>,
    pub(super) train_sft_path: String,
    #[serde(default)]
    pub(super) val_sft_path: Option<String>,
    #[serde(default)]
    pub(super) train_dpo_path: Option<String>,
    pub(super) output_dir: String,
    #[serde(default = "default_seq_len")]
    pub(super) max_seq_len: u32,
    #[serde(default = "default_lora_r")]
    pub(super) lora_r: u32,
    #[serde(default = "default_lora_alpha")]
    pub(super) lora_alpha: u32,
    #[serde(default)]
    pub(super) checkpoint_interval_steps: Option<u32>,
    #[serde(default)]
    pub(super) max_wall_secs: Option<u64>,
    #[serde(default)]
    pub(super) license: Option<String>,
    #[serde(default)]
    pub(super) export_gguf: bool,
    #[serde(default)]
    pub(super) promote_base_report_path: Option<String>,
    #[serde(default)]
    pub(super) promote_tuned_report_path: Option<String>,
    #[serde(default)]
    pub(super) promote_eval_base_url: Option<String>,
    #[serde(default)]
    pub(super) promote_auto_serve: bool,
    #[serde(default)]
    pub(super) promote_eval_ctx_size: Option<u32>,
    #[serde(default)]
    pub(super) promote_tasks_path: Option<String>,
    #[serde(default)]
    pub(super) promote_slot_dir: Option<String>,
}

const fn default_seq_len() -> u32 {
    JobSpec::DEFAULT_MAX_SEQ_LEN
}

const fn default_lora_r() -> u32 {
    JobSpec::DEFAULT_LORA_R
}

const fn default_lora_alpha() -> u32 {
    JobSpec::DEFAULT_LORA_ALPHA
}

#[derive(Debug, Deserialize, JsonSchema)]
pub(super) struct JobIdOpArgs {
    pub(super) job_id: String,
}

#[derive(Debug, Deserialize, JsonSchema)]
pub(super) struct CompareOpArgs {
    pub(super) base_report_path: String,
    pub(super) tuned_report_path: String,
    #[serde(default)]
    pub(super) min_slice_count: Option<std::num::NonZeroUsize>,
}

#[derive(Debug, Deserialize, JsonSchema)]
pub(super) struct ExportPlanOpArgs {
    pub(super) base_model: String,
    pub(super) adapter_dir: String,
    pub(super) work_dir: String,
    #[serde(default = "default_quant_type")]
    pub(super) quant_type: String,
}

fn default_quant_type() -> String {
    JobSpec::DEFAULT_QUANT_TYPE.to_string()
}

#[derive(Debug, Deserialize, JsonSchema)]
pub(super) struct PromoteOpArgs {
    pub(super) candidate_gguf: String,
    pub(super) base_report_path: String,
    pub(super) tuned_report_path: String,
    #[serde(default)]
    pub(super) slot_dir: Option<String>,
    #[serde(default)]
    pub(super) allow_unverified_digest: bool,
}

#[derive(Debug, Default, Deserialize, JsonSchema)]
pub(super) struct RollbackOpArgs {
    #[serde(default)]
    pub(super) slot_dir: Option<String>,
}

#[derive(Debug, Deserialize, JsonSchema)]
pub(super) struct VerifyBundleOpArgs {
    /// Bundle output directory or explicit `bundle-manifest.json` file path.
    pub(super) path: String,
}

#[derive(Debug, Deserialize, JsonSchema)]
#[expect(
    clippy::struct_excessive_bools,
    reason = "JSON-schema op mirrors CLI distill flags"
)]
pub(super) struct DistillOpArgs {
    pub(super) capture_paths: Vec<String>,
    pub(super) work_dir: String,
    #[serde(default)]
    pub(super) profile: Option<String>,
    #[serde(default)]
    pub(super) tasks_path: Option<String>,
    #[serde(default)]
    pub(super) open_traffic: bool,
    #[serde(default)]
    pub(super) holdout_tasks_path: Option<String>,
    #[serde(default)]
    pub(super) base_model: Option<String>,
    #[serde(default)]
    pub(super) base_model_revision: Option<String>,
    #[serde(default)]
    pub(super) recipe: Option<String>,
    #[serde(default = "default_distill_min_drafts")]
    pub(super) min_drafts: usize,
    #[serde(default = "default_distill_min_score")]
    pub(super) min_score: u32,
    #[serde(default)]
    pub(super) no_grade_filter: bool,
    #[serde(default)]
    pub(super) recover_verified_drafts: Option<bool>,
    #[serde(default = "default_distill_secret_policy")]
    pub(super) secret_policy: String,
    #[serde(default)]
    pub(super) redact_emails: bool,
    #[serde(default = "default_distill_min_examples")]
    pub(super) min_examples: usize,
    #[serde(default)]
    pub(super) max_seq_len: Option<u32>,
    #[serde(default)]
    pub(super) lora_r: Option<u32>,
    #[serde(default)]
    pub(super) lora_alpha: Option<u32>,
    #[serde(default)]
    pub(super) checkpoint_interval_steps: Option<u32>,
    #[serde(default)]
    pub(super) max_wall_secs: Option<u64>,
    #[serde(default)]
    pub(super) license: Option<String>,
    #[serde(default)]
    pub(super) export_gguf: Option<bool>,
    #[serde(default)]
    pub(super) promote_base_report_path: Option<String>,
    #[serde(default)]
    pub(super) promote_tuned_report_path: Option<String>,
    #[serde(default)]
    pub(super) promote_eval_base_url: Option<String>,
    #[serde(default)]
    pub(super) promote_auto_serve: bool,
    #[serde(default)]
    pub(super) promote_eval_ctx_size: Option<u32>,
    #[serde(default)]
    pub(super) promote_tasks_path: Option<String>,
    #[serde(default)]
    pub(super) promote_slot_dir: Option<String>,
    #[serde(default)]
    pub(super) dry_run: bool,
}

const fn default_distill_min_examples() -> usize {
    10
}

const fn default_distill_min_drafts() -> usize {
    2
}

const fn default_distill_min_score() -> u32 {
    100
}

fn default_distill_secret_policy() -> String {
    "redact".to_string()
}

pub(super) fn trim_non_blank(opt: Option<String>) -> Option<String> {
    opt.map(|s| s.trim().to_string()).filter(|s| !s.is_empty())
}

#[derive(Debug, Deserialize, JsonSchema)]
pub(super) struct SaveProfileOpArgs {
    pub(super) id: String,
    pub(super) label: String,
    #[serde(default)]
    pub(super) hardware_hint: String,
    pub(super) base_model: String,
    pub(super) recipe: String,
    #[serde(default = "default_distill_secret_policy")]
    pub(super) secret_policy: String,
    #[serde(default = "default_true_flag")]
    pub(super) recover_verified_drafts: bool,
    #[serde(default = "default_distill_min_examples")]
    pub(super) min_examples: usize,
    #[serde(default = "default_seq_len")]
    pub(super) max_seq_len: u32,
    #[serde(default = "default_lora_r")]
    pub(super) lora_r: u32,
    #[serde(default = "default_lora_alpha")]
    pub(super) lora_alpha: u32,
    #[serde(default = "default_checkpoint_steps")]
    pub(super) checkpoint_interval_steps: u32,
    #[serde(default = "default_wall_secs")]
    pub(super) max_wall_secs: u64,
    #[serde(default = "default_quant_type")]
    pub(super) quant_type: String,
    #[serde(default = "default_true_flag")]
    pub(super) export_gguf: bool,
}

#[derive(Debug, Deserialize, JsonSchema)]
pub(super) struct DeleteProfileOpArgs {
    pub(super) id: String,
}

#[derive(Debug, Default, Deserialize, JsonSchema)]
pub(super) struct SetupWorkerOpArgs {
    /// Target backend (`auto`, `cuda`, or `mlx`; defaults to `auto`).
    #[serde(default)]
    pub(super) backend: Option<String>,
    /// Optional HTTPS `PyTorch` wheel index URL (e.g., `https://download.pytorch.org/whl/cu124`).
    #[serde(default)]
    pub(super) torch_index_url: Option<String>,
    /// Return the resolved install commands without modifying disk.
    #[serde(default)]
    pub(super) dry_run: bool,
}

const fn default_true_flag() -> bool {
    true
}

const fn default_checkpoint_steps() -> u32 {
    25
}

const fn default_wall_secs() -> u64 {
    3_600
}

#[derive(Debug, Deserialize, JsonSchema)]
pub(super) struct GradeOpArgs {
    pub(super) base_url: String,
    pub(super) model: String,
    pub(super) tasks_path: String,
    pub(super) out_path: String,
    #[serde(default)]
    pub(super) model_gguf: Option<String>,
    #[serde(default = "default_grade_splits")]
    pub(super) splits: String,
    #[serde(default = "default_max_tokens")]
    pub(super) max_tokens: u32,
    #[serde(default = "default_timeout_secs")]
    pub(super) timeout_secs: u64,
}

fn default_grade_splits() -> String {
    "eval,control".to_string()
}

const fn default_max_tokens() -> u32 {
    1024
}

const fn default_timeout_secs() -> u64 {
    180
}
