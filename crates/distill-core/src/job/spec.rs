//! Declarative job specification, validation, live progress snapshots, and durable job records.

use std::path::PathBuf;

use serde::{Deserialize, Serialize};

use super::types::{JobError, JobId, JobPhase, PostTrainPipeline, TrainRecipe};

/// Declarative specification for a bounded `QLoRA` SFT (+ optional `#3298` DPO) training job.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct JobSpec {
    /// Upstream Hugging Face base model identifier (e.g., `"Qwen/Qwen3-4B"`).
    pub base_model: String,
    /// Optional pinned upstream Hugging Face revision/commit SHA for `base_model`.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub base_model_revision: Option<String>,
    /// Typed training recipe (`"sft-lora"`, `"sft-dpo-lora"`, or `"orpo-lora"`). Omitted in pre-`v0.7.0` records.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub recipe: Option<TrainRecipe>,
    /// Path to `train_sft.jsonl`.
    pub train_sft_path: PathBuf,
    /// Optional held-out validation JSONL path (`val_sft.jsonl`) hashed into the bundle manifest.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub val_sft_path: Option<PathBuf>,
    /// Optional path to `train_dpo.jsonl` for Stage 2 preference tuning.
    pub train_dpo_path: Option<PathBuf>,
    /// Output directory receiving adapter checkpoints and telemetry JSON.
    pub output_dir: PathBuf,
    /// Maximum token sequence length during training.
    pub max_seq_len: u32,
    /// `LoRA` rank `r`.
    pub lora_r: u32,
    /// `LoRA` scaling factor `alpha`.
    pub lora_alpha: u32,
    /// Stage 1 SFT peak learning rate.
    pub learning_rate: f64,
    /// Stage 1 SFT epoch count.
    pub sft_epochs: u32,
    /// Stage 2 DPO KL penalty `beta`.
    pub dpo_beta: f64,
    /// Stage 2 DPO peak learning rate.
    pub dpo_learning_rate: f64,
    /// Stage 2 DPO epoch count.
    pub dpo_epochs: u32,
    /// Target GGUF quantization type (e.g., `"Q4_K_M"`).
    pub quant_type: String,
    /// Optional mid-epoch checkpoint save cadence in optimizer steps (`1..=10_000`) for step-level resume.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub checkpoint_interval_steps: Option<u32>,
    /// Optional per-job wall-time ceiling in seconds (`60..=604_800`) before clean checkpoint preemption.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub max_wall_secs: Option<u64>,
    /// Optional SPDX license or provenance declaration recorded in `bundle-manifest.json`.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub license: Option<String>,
    /// Enable TRL sequence packing in SFT (`packing=True`) for higher token throughput on short examples.
    #[serde(default, skip_serializing_if = "std::ops::Not::not")]
    pub packing: bool,
    /// Enable Liger fused Triton/CUDA kernels (`use_liger_kernel=True`) when `liger-kernel` is installed.
    #[serde(default, skip_serializing_if = "std::ops::Not::not")]
    pub use_liger_kernel: bool,
    /// Explicitly allow CPU-only `LoRA` training (`bf16`/`fp32`, no `bitsandbytes`) when no GPU accelerator is available.
    #[serde(default, skip_serializing_if = "std::ops::Not::not")]
    pub allow_cpu_fallback: bool,
    /// Optional post-training GGUF export, Go/No-Go gate evaluation, and atomic slot promotion.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub post_train: Option<PostTrainPipeline>,
}

fn is_loopback_eval_url(url: &str) -> bool {
    let trimmed = url.trim();
    let Some(rest) = trimmed.strip_prefix("http://") else {
        return false;
    };
    let authority = rest.split(['/', '?', '#']).next().unwrap_or_default();
    if authority.is_empty() || authority.contains('@') {
        return false;
    }
    let host = if let Some(after_bracket) = authority.strip_prefix("[::1]") {
        if after_bracket.is_empty()
            || after_bracket
                .strip_prefix(':')
                .is_some_and(|p| !p.is_empty() && p.bytes().all(|b| b.is_ascii_digit()))
        {
            "[::1]"
        } else {
            return false;
        }
    } else if let Some((h, port)) = authority.rsplit_once(':') {
        if port.is_empty() || !port.bytes().all(|b| b.is_ascii_digit()) {
            return false;
        }
        h
    } else {
        authority
    };
    host.eq_ignore_ascii_case("localhost") || host == "127.0.0.1" || host == "[::1]"
}

impl JobSpec {
    /// Validated Gate 0 v4.1 default sequence length (`2048` tokens).
    pub const DEFAULT_MAX_SEQ_LEN: u32 = 2048;
    /// Validated Gate 0 v4.1 default `LoRA` rank (`16`).
    pub const DEFAULT_LORA_R: u32 = 16;
    /// Validated Gate 0 v4.1 default `LoRA` alpha (`32`).
    pub const DEFAULT_LORA_ALPHA: u32 = 32;
    /// Validated Gate 0 v4.1 Stage 1 SFT learning rate (`7e-5`).
    pub const DEFAULT_LEARNING_RATE: f64 = 7e-5;
    /// Validated Gate 0 v4.1 Stage 1 SFT epoch count (`4`).
    pub const DEFAULT_SFT_EPOCHS: u32 = 4;
    /// Validated Gate 0 v4.1 Stage 2 DPO `beta` (`0.25`).
    pub const DEFAULT_DPO_BETA: f64 = 0.25;
    /// Validated Gate 0 v4.1 Stage 2 DPO learning rate (`5e-6`).
    pub const DEFAULT_DPO_LEARNING_RATE: f64 = 5e-6;
    /// Validated Gate 0 v4.1 Stage 2 DPO epoch count (`1`).
    pub const DEFAULT_DPO_EPOCHS: u32 = 1;
    /// Default GGUF quantization scheme (`"Q4_K_M"`).
    pub const DEFAULT_QUANT_TYPE: &'static str = "Q4_K_M";

    /// Construct a [`JobSpec`] pre-populated with the validated Gate 0 v4.1 hyperparameters.
    #[must_use]
    pub fn new(base_model: String, train_sft_path: PathBuf, output_dir: PathBuf) -> Self {
        Self {
            base_model,
            base_model_revision: None,
            recipe: None,
            train_sft_path,
            val_sft_path: None,
            train_dpo_path: None,
            output_dir,
            max_seq_len: Self::DEFAULT_MAX_SEQ_LEN,
            lora_r: Self::DEFAULT_LORA_R,
            lora_alpha: Self::DEFAULT_LORA_ALPHA,
            learning_rate: Self::DEFAULT_LEARNING_RATE,
            sft_epochs: Self::DEFAULT_SFT_EPOCHS,
            dpo_beta: Self::DEFAULT_DPO_BETA,
            dpo_learning_rate: Self::DEFAULT_DPO_LEARNING_RATE,
            dpo_epochs: Self::DEFAULT_DPO_EPOCHS,
            quant_type: Self::DEFAULT_QUANT_TYPE.to_string(),
            checkpoint_interval_steps: None,
            max_wall_secs: None,
            license: None,
            packing: false,
            use_liger_kernel: false,
            allow_cpu_fallback: false,
            post_train: None,
        }
    }

    /// Return the effective [`TrainRecipe`], inferring `SftDpoLora` when `recipe` was omitted on
    /// historical specs that specify `train_dpo_path`.
    #[must_use]
    pub const fn effective_recipe(&self) -> TrainRecipe {
        if let Some(r) = self.recipe {
            r
        } else if self.train_dpo_path.is_some() {
            TrainRecipe::SftDpoLora
        } else {
            TrainRecipe::SftLora
        }
    }

    fn validate_paths_and_identifiers(&self) -> Result<(), JobError> {
        if self.base_model.trim().is_empty() {
            return Err(JobError::InvalidSpec(
                "base_model cannot be empty".to_string(),
            ));
        }
        let model_tail = self.base_model.rsplit('/').next().unwrap_or("");
        if model_tail.is_empty()
            || model_tail == "."
            || model_tail == ".."
            || model_tail.contains('\\')
            || model_tail.contains('\0')
        {
            return Err(JobError::InvalidSpec(format!(
                "base_model has invalid final path component: '{}'",
                self.base_model
            )));
        }
        if self.train_sft_path.as_os_str().is_empty() || self.output_dir.as_os_str().is_empty() {
            return Err(JobError::InvalidSpec(
                "train_sft_path and output_dir cannot be empty".to_string(),
            ));
        }
        if self
            .val_sft_path
            .as_ref()
            .is_some_and(|p| p.as_os_str().is_empty())
        {
            return Err(JobError::InvalidSpec(
                "val_sft_path cannot be empty when set".to_string(),
            ));
        }
        if self
            .train_dpo_path
            .as_ref()
            .is_some_and(|p| p.as_os_str().is_empty())
        {
            return Err(JobError::InvalidSpec(
                "train_dpo_path cannot be empty when set".to_string(),
            ));
        }
        if let Some(rev) = &self.base_model_revision {
            let valid_rev = !rev.is_empty()
                && rev.len() <= 128
                && !rev.starts_with('-')
                && !rev.contains("..")
                && rev
                    .bytes()
                    .all(|b| b.is_ascii_alphanumeric() || matches!(b, b'.' | b'_' | b'/' | b'-'));
            if !valid_rev {
                return Err(JobError::InvalidSpec(
                    "base_model_revision must be 1..=128 chars in [A-Za-z0-9._/-], without leading '-' or '..'".to_string(),
                ));
            }
        }
        if let Some(lic) = &self.license
            && (lic.trim().is_empty() || lic.len() > 128)
        {
            return Err(JobError::InvalidSpec(
                "license must be non-empty and <= 128 chars".to_string(),
            ));
        }
        let valid_quant = !self.quant_type.is_empty()
            && self.quant_type.len() <= 64
            && !self.quant_type.starts_with('.')
            && !self.quant_type.starts_with('-')
            && !self.quant_type.contains("..")
            && self
                .quant_type
                .bytes()
                .all(|b| b.is_ascii_alphanumeric() || matches!(b, b'_' | b'-' | b'.'));
        if !valid_quant {
            return Err(JobError::InvalidSpec(format!(
                "quant_type must be 1..=64 safe filename chars [A-Za-z0-9._-] without path separators (got '{}')",
                self.quant_type
            )));
        }
        Ok(())
    }

    /// Validate hyperparameters before persisting a job record.
    ///
    /// # Errors
    ///
    /// Returns [`JobError::InvalidSpec`] if any numeric or string parameter is out of range.
    pub fn validate(&self) -> Result<(), JobError> {
        self.validate_paths_and_identifiers()?;
        if let Some(recipe) = self.recipe {
            match recipe {
                TrainRecipe::SftDpoLora if self.train_dpo_path.is_none() => {
                    return Err(JobError::InvalidSpec(
                        "recipe 'sft-dpo-lora' requires train_dpo_path".to_string(),
                    ));
                }
                TrainRecipe::OrpoLora if self.train_dpo_path.is_none() => {
                    return Err(JobError::InvalidSpec(
                        "recipe 'orpo-lora' requires train_dpo_path".to_string(),
                    ));
                }
                TrainRecipe::SftLora if self.train_dpo_path.is_some() => {
                    return Err(JobError::InvalidSpec(
                        "recipe 'sft-lora' cannot be combined with train_dpo_path (use 'sft-dpo-lora' or 'orpo-lora')".to_string(),
                    ));
                }
                _ => {}
            }
        }
        if let Some(steps) = self.checkpoint_interval_steps
            && !(1..=10_000).contains(&steps)
        {
            return Err(JobError::InvalidSpec(format!(
                "checkpoint_interval_steps must be in 1..=10000 (got {steps})"
            )));
        }
        if let Some(secs) = self.max_wall_secs
            && !(60..=604_800).contains(&secs)
        {
            return Err(JobError::InvalidSpec(format!(
                "max_wall_secs must be in 60..=604800 (got {secs})"
            )));
        }
        if self.max_seq_len == 0 || self.lora_r == 0 || self.lora_alpha == 0 || self.sft_epochs == 0
        {
            return Err(JobError::InvalidSpec(
                "max_seq_len, lora_r, lora_alpha, and sft_epochs must be > 0".to_string(),
            ));
        }
        if self.train_dpo_path.is_some() && self.dpo_epochs == 0 {
            return Err(JobError::InvalidSpec(
                "dpo_epochs must be > 0 when train_dpo_path is set".to_string(),
            ));
        }
        for (name, val) in [
            ("learning_rate", self.learning_rate),
            ("dpo_beta", self.dpo_beta),
            ("dpo_learning_rate", self.dpo_learning_rate),
        ] {
            if !val.is_finite() || val <= 0.0 {
                return Err(JobError::InvalidSpec(format!(
                    "{name} must be finite and > 0 (got {val})"
                )));
            }
        }
        if let Some(post) = &self.post_train {
            validate_post_train_pipeline(post)?;
        }
        Ok(())
    }
}

fn validate_post_train_pipeline(post: &PostTrainPipeline) -> Result<(), JobError> {
    let Some(prom) = &post.promote else {
        return Ok(());
    };
    if post.quantize.is_none() {
        return Err(JobError::InvalidSpec(
            "post_train.promote requires post_train.quantize to be enabled".to_string(),
        ));
    }
    if prom.base_report_path.as_os_str().is_empty() || prom.slot_dir.as_os_str().is_empty() {
        return Err(JobError::InvalidSpec(
            "post_train.promote requires non-empty base_report_path and slot_dir".to_string(),
        ));
    }
    let live_url = prom
        .eval_base_url
        .as_deref()
        .map(str::trim)
        .filter(|u| !u.is_empty());
    let has_tuned = prom
        .tuned_report_path
        .as_ref()
        .is_some_and(|p| !p.as_os_str().is_empty());
    let has_tasks = prom
        .tasks_path
        .as_ref()
        .is_some_and(|p| !p.as_os_str().is_empty());
    if let Some(ctx) = prom.eval_ctx_size {
        if !prom.auto_serve {
            return Err(JobError::InvalidSpec(
                "post_train.promote.eval_ctx_size requires post_train.promote.auto_serve"
                    .to_string(),
            ));
        }
        if !(512..=32_768).contains(&ctx) {
            return Err(JobError::InvalidSpec(format!(
                "post_train.promote.eval_ctx_size must be in 512..=32768 (got {ctx})"
            )));
        }
    }
    if prom.auto_serve {
        if live_url.is_some() || has_tuned {
            return Err(JobError::InvalidSpec(
                "post_train.promote.auto_serve cannot be combined with eval_base_url or tuned_report_path"
                    .to_string(),
            ));
        }
        if !has_tasks {
            return Err(JobError::InvalidSpec(
                "post_train.promote requires non-empty tasks_path when auto_serve is enabled"
                    .to_string(),
            ));
        }
    } else if let Some(url) = live_url {
        if !is_loopback_eval_url(url) {
            return Err(JobError::InvalidSpec(format!(
                "post_train.promote.eval_base_url must be a loopback http:// URL (got {url})"
            )));
        }
        if !has_tasks {
            return Err(JobError::InvalidSpec(
                "post_train.promote requires non-empty tasks_path when eval_base_url is set"
                    .to_string(),
            ));
        }
    } else if !has_tuned {
        return Err(JobError::InvalidSpec(
            "post_train.promote requires tuned_report_path, eval_base_url, or auto_serve"
                .to_string(),
        ));
    }
    Ok(())
}

/// Structured live execution progress for an active training or post-training job.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct JobProgress {
    /// Current substage (`"sft"`, `"dpo"`, `"fuse"`, `"quantize"`, `"eval_gate"`).
    pub stage: String,
    /// Completed steps or evaluated tasks in the current substage.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub completed: Option<u64>,
    /// Total expected steps or tasks in the current substage.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub total: Option<u64>,
    /// Latest training loss when reported by the worker.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub loss: Option<f64>,
    /// Short human-readable status note (e.g. `"task eval-12"` or `"epoch 2/4"`).
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub message: Option<String>,
    /// Unix timestamp (seconds) when this progress snapshot was recorded.
    pub updated_at_unix_secs: u64,
}

/// Durable job record persisted atomically by [`super::JobStore`].
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct JobRecord {
    /// Unique job identifier.
    pub id: JobId,
    /// Current lifecycle phase.
    pub phase: JobPhase,
    /// Creation timestamp (seconds since Unix epoch).
    pub created_at_unix_secs: u64,
    /// Last transition timestamp (seconds since Unix epoch).
    pub updated_at_unix_secs: u64,
    /// Number of times this job yielded the GPU due to incoming inference.
    pub preempt_count: u32,
    /// Human-readable note from the most recent phase transition.
    pub last_detail: Option<String>,
    /// Most recent structured substage progress snapshot while running (or final completed substage).
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub progress: Option<JobProgress>,
    /// Path to promoted GGUF once `EvaluatingGate` succeeds.
    pub promoted_gguf_path: Option<PathBuf>,
    /// Active isolated worker process-group ID while `phase` is `RunningSft` or `RunningDpo`.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub worker_pgid: Option<u32>,
    /// OS process-start fingerprint paired with `worker_pgid` to detect PID reuse across crashes.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub worker_start_marker: Option<String>,
    /// Supervisor process ID owning an active claim (including post-training export/evaluation).
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub owner_pid: Option<u32>,
    /// OS process-start fingerprint paired with `owner_pid` to prevent PID-reuse false liveness.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub owner_start_marker: Option<String>,
    /// Unique lease token minted per `claim_for_run` to isolate concurrent or restarted supervisors.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub claim_token: Option<String>,
    /// Startable phase (`Planned` or `Preempted`) prior to the active claim, for crash recovery.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub claim_previous_phase: Option<JobPhase>,
    /// Durable cross-process cancellation intent recorded before signalling `worker_pgid`.
    #[serde(default, skip_serializing_if = "std::ops::Not::not")]
    pub cancel_requested: bool,
    /// Immutable training and export hyperparameters.
    pub spec: JobSpec,
}
