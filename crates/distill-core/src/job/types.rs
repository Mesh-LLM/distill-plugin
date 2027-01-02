//! Strongly-typed job identifiers, errors, phases, recipes, and post-train pipeline specs.

use std::fmt;
use std::path::PathBuf;
use std::str::FromStr;

use serde::{Deserialize, Serialize};
use thiserror::Error;
use uuid::Uuid;

/// Strongly-typed identifier for a distillation/training job.
#[derive(Debug, Clone, PartialEq, Eq, PartialOrd, Ord, Hash, Serialize, Deserialize)]
#[serde(try_from = "String", into = "String")]
pub struct JobId(String);

impl JobId {
    /// Generate a fresh random job identifier (`job-<uuid>`).
    #[must_use]
    pub fn generate() -> Self {
        Self(format!("job-{}", Uuid::new_v4()))
    }

    /// Parse and validate a non-empty safe filename job identifier.
    ///
    /// # Errors
    ///
    /// Returns [`JobError::InvalidId`] if the ID is empty or contains path separators.
    pub fn try_new(raw: impl Into<String>) -> Result<Self, JobError> {
        let s = raw.into();
        if s.is_empty()
            || !s
                .chars()
                .all(|c| c.is_ascii_alphanumeric() || c == '-' || c == '_')
        {
            return Err(JobError::InvalidId(s));
        }
        Ok(Self(s))
    }

    /// Borrow the underlying string slice.
    #[must_use]
    pub fn as_str(&self) -> &str {
        &self.0
    }

    /// Consume the identifier and return the owned inner [`String`].
    #[must_use]
    pub fn into_inner(self) -> String {
        self.0
    }
}

impl AsRef<str> for JobId {
    fn as_ref(&self) -> &str {
        &self.0
    }
}

impl From<JobId> for String {
    fn from(id: JobId) -> Self {
        id.0
    }
}

impl fmt::Display for JobId {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.write_str(&self.0)
    }
}

impl FromStr for JobId {
    type Err = JobError;

    fn from_str(s: &str) -> Result<Self, Self::Err> {
        Self::try_new(s)
    }
}

impl TryFrom<String> for JobId {
    type Error = JobError;

    fn try_from(value: String) -> Result<Self, Self::Error> {
        Self::try_new(value)
    }
}

impl TryFrom<&str> for JobId {
    type Error = JobError;

    fn try_from(value: &str) -> Result<Self, Self::Error> {
        Self::try_new(value)
    }
}

/// Errors produced by [`super::JobStore`] and job state transitions.
#[derive(Debug, Error)]
#[non_exhaustive]
pub enum JobError {
    /// Job identifier was empty or contained unsafe path characters.
    #[error("invalid job id {0:?}")]
    InvalidId(String),
    /// No job record existed on disk for the given [`JobId`].
    #[error("job {0} not found")]
    NotFound(JobId),
    /// Attempted to move a job out of a terminal [`JobPhase`].
    #[error("invalid state transition for {id}: {from} -> {to}")]
    InvalidTransition {
        /// Target job ID.
        id: JobId,
        /// Current persisted phase.
        from: JobPhase,
        /// Requested destination phase.
        to: JobPhase,
    },
    /// Attempted to claim a job for execution from a non-startable phase (e.g. already `RunningSft` or terminal).
    #[error("job {id} cannot be claimed for execution from phase {phase}")]
    NotStartable {
        /// Target job ID.
        id: JobId,
        /// Current persisted phase.
        phase: JobPhase,
    },
    /// Attempted to delete a job record while it is actively running or claimed by a supervisor.
    #[error("job {id} cannot be deleted while in active phase {phase}; cancel it first")]
    ActiveJobCannotBeDeleted {
        /// Target job ID.
        id: JobId,
        /// Current persisted phase.
        phase: JobPhase,
    },
    /// Another active or preempted job already owns checkpoints in the same `output_dir`.
    #[error(
        "job {id} cannot claim output_dir {path}: active/preempted job {other_id} ({other_phase}) owns checkpoints there"
    )]
    OutputDirBusy {
        /// Target job ID attempting to start.
        id: JobId,
        /// Competing non-terminal job ID holding `output_dir`.
        other_id: JobId,
        /// Phase of the competing job.
        other_phase: JobPhase,
        /// Conflicting `output_dir` path.
        path: String,
    },
    /// Job specification contained invalid or non-finite hyperparameters.
    #[error("invalid job specification: {0}")]
    InvalidSpec(String),
    /// Persisted job record ID did not match its filename.
    #[error("job record ID mismatch in {path}: expected {expected}, found {found}")]
    MismatchedId {
        /// Path of the mismatched JSON record.
        path: String,
        /// Expected [`JobId`].
        expected: JobId,
        /// Deserialized [`JobId`] inside the file.
        found: JobId,
    },
    /// Filesystem read, write, sync, or rename error before the destination record changed.
    #[error("job store I/O failed on {path}: {source}")]
    Io {
        /// Path that failed I/O.
        path: String,
        /// Underlying OS error.
        #[source]
        source: std::io::Error,
    },
    /// Atomic rename committed the new record on disk, but syncing the containing directory failed.
    #[error("job record committed at {path}, but directory sync failed: {source}")]
    SyncAfterCommit {
        /// Directory path whose `sync_all` failed after rename.
        path: String,
        /// Underlying OS error.
        #[source]
        source: std::io::Error,
    },
    /// Malformed job JSON record at a known path.
    #[error("malformed job record {path}: {source}")]
    RecordJson {
        /// Path of the malformed JSON record.
        path: String,
        /// Underlying JSON parser error.
        #[source]
        source: serde_json::Error,
    },
    /// Unserializable job JSON payload.
    #[error("job JSON error: {0}")]
    Json(#[from] serde_json::Error),
}

impl JobError {
    /// Whether the underlying `fs::rename` already made the updated record visible on disk.
    #[must_use]
    pub const fn is_committed(&self) -> bool {
        matches!(self, Self::SyncAfterCommit { .. })
    }
}

/// Lifecycle phases of a bounded local fine-tuning job (`#1923`).
#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum JobPhase {
    /// Persisted and awaiting idle-GPU admission.
    Planned,
    /// Stage 1 `QLoRA` SFT worker subprocess is actively running.
    RunningSft,
    /// Stage 2 `#3298` worker-draft DPO subprocess is actively running.
    RunningDpo,
    /// Converting and quantizing fused `SafeTensors` into GGUF.
    ExportingGguf,
    /// Grading candidate GGUF against held-out `eval` and `control` splits.
    EvaluatingGate,
    /// Passed Go/No-Go gate (or training completed cleanly).
    Succeeded,
    /// Reaped mid-run to yield VRAM to incoming local inference; eligible to resume.
    Preempted,
    /// Explicitly cancelled by the operator.
    Cancelled,
    /// Completed training/export but failed the `#2575` Go/No-Go gate.
    RejectedByGate,
    /// Worker subprocess or export pipeline exited with an error.
    Failed,
}

impl JobPhase {
    /// Canonical `snake_case` phase name.
    #[must_use]
    pub const fn as_str(self) -> &'static str {
        match self {
            Self::Planned => "planned",
            Self::RunningSft => "running_sft",
            Self::RunningDpo => "running_dpo",
            Self::ExportingGguf => "exporting_gguf",
            Self::EvaluatingGate => "evaluating_gate",
            Self::Succeeded => "succeeded",
            Self::Preempted => "preempted",
            Self::Cancelled => "cancelled",
            Self::RejectedByGate => "rejected_by_gate",
            Self::Failed => "failed",
        }
    }

    /// Whether the job has reached a terminal state (unless resumed from `Preempted`).
    #[must_use]
    pub const fn is_terminal(self) -> bool {
        matches!(
            self,
            Self::Succeeded | Self::Cancelled | Self::RejectedByGate | Self::Failed
        )
    }

    /// Whether a GPU subprocess may actively hold VRAM in this phase.
    #[must_use]
    pub const fn is_running(self) -> bool {
        matches!(
            self,
            Self::RunningSft | Self::RunningDpo | Self::ExportingGguf | Self::EvaluatingGate
        )
    }
}

impl fmt::Display for JobPhase {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.write_str(self.as_str())
    }
}

/// `llama.cpp` converter and quantizer paths for [`PostTrainQuantizeSpec`].
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct LlamaCppExportSpec {
    /// Python executable running `convert_hf_to_gguf.py`.
    pub python_bin: PathBuf,
    /// Path to `convert_hf_to_gguf.py`.
    pub convert_script: PathBuf,
    /// Path to `llama-quantize`.
    pub quantize_bin: PathBuf,
}

/// Post-training GGUF conversion and quantization settings (`JobPhase::ExportingGguf`).
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
pub struct PostTrainQuantizeSpec {
    /// Optional binary name or path for `skippy-quantize` (defaults to `"skippy-quantize"`).
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub skippy_quantize_bin: Option<PathBuf>,
    /// Optional `llama.cpp` backend override (`convert_hf_to_gguf.py` + `llama-quantize`).
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub llama_cpp: Option<LlamaCppExportSpec>,
}

/// Post-export `#2575` Go/No-Go evaluation and atomic slot promotion settings (`JobPhase::EvaluatingGate`).
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct PostTrainPromoteSpec {
    /// Base model evaluation report JSON (`eval-base.json`).
    pub base_report_path: PathBuf,
    /// Pre-computed tuned evaluation report JSON (used when `eval_base_url` is omitted).
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub tuned_report_path: Option<PathBuf>,
    /// Optional live `OpenAI`-compatible `/v1` endpoint URL serving the newly quantized GGUF.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub eval_base_url: Option<String>,
    /// Spawn a temporary local `mesh-llm serve --local-model-only --gguf <candidate>` server on an
    /// ephemeral loopback port for hands-free `#2575` gate evaluation (mutually exclusive with
    /// `eval_base_url` and `tuned_report_path`).
    #[serde(default)]
    pub auto_serve: bool,
    /// Optional `mesh-llm` binary override for `auto_serve` (CLI-only; ignored over plugin IPC).
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub mesh_llm_bin: Option<PathBuf>,
    /// Benchmark `tasks.jsonl` path required when grading `eval_base_url` or `auto_serve`.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub tasks_path: Option<PathBuf>,
    /// Optional model identifier sent in live evaluation requests (defaults to `base_model`).
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub eval_model: Option<String>,
    /// Optional context window size (`--ctx-size`) for `auto_serve` evaluation (default: `max_seq_len` clamped to `2048..=4096`).
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub eval_ctx_size: Option<u32>,
    /// Destination promotion slot directory receiving `active.json`.
    pub slot_dir: PathBuf,
}

/// Optional automated post-training `ExportingGguf` -> `EvaluatingGate` -> `Promoted` pipeline.
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
pub struct PostTrainPipeline {
    /// Convert and quantize `output_dir/export/fused-safetensors` into a verified GGUF file.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub quantize: Option<PostTrainQuantizeSpec>,
    /// Evaluate or compare against `base_report_path` and promote into `slot_dir` on `GO`.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub promote: Option<PostTrainPromoteSpec>,
}

/// Typed training recipe declared in [`super::JobSpec`] (`#1923`).
#[derive(Debug, Clone, Copy, Default, PartialEq, Eq, Hash, Serialize, Deserialize)]
#[serde(rename_all = "kebab-case")]
pub enum TrainRecipe {
    /// Supervised `LoRA`/`QLoRA` fine-tuning (`train_sft_path` only).
    #[default]
    SftLora,
    /// Two-stage `LoRA`/`QLoRA` SFT followed by `#3298` DPO preference refinement.
    SftDpoLora,
    /// Single-stage reference-free Odds Ratio Preference Optimization (`ORPO`) on preference pairs (`train_dpo_path`).
    OrpoLora,
}

impl TrainRecipe {
    /// Canonical kebab-case recipe name.
    #[must_use]
    pub const fn as_str(self) -> &'static str {
        match self {
            Self::SftLora => "sft-lora",
            Self::SftDpoLora => "sft-dpo-lora",
            Self::OrpoLora => "orpo-lora",
        }
    }

    /// Whether this recipe consumes `#3298` preference pairs (`train_dpo_path`).
    #[must_use]
    pub const fn requires_preference_pairs(self) -> bool {
        matches!(self, Self::SftDpoLora | Self::OrpoLora)
    }
}

impl fmt::Display for TrainRecipe {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.write_str(self.as_str())
    }
}

impl FromStr for TrainRecipe {
    type Err = String;

    fn from_str(s: &str) -> Result<Self, Self::Err> {
        match s.trim().to_ascii_lowercase().as_str() {
            "sft-lora" | "sft_lora" => Ok(Self::SftLora),
            "sft-dpo-lora" | "sft_dpo_lora" => Ok(Self::SftDpoLora),
            "orpo-lora" | "orpo_lora" => Ok(Self::OrpoLora),
            other => Err(format!(
                "invalid recipe {other:?} (expected 'sft-lora', 'sft-dpo-lora', or 'orpo-lora')"
            )),
        }
    }
}

/// Hardware-aware distillation profile providing sensible training defaults across
/// edge GPUs, AMD APUs, workstations, datacenter GPUs, Apple Silicon, and CPU fallback hosts.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, Serialize, Deserialize)]
#[serde(rename_all = "kebab-case")]
pub enum DistillProfile {
    /// 8–12 GB CUDA GPUs and Jetson Orin Nano (1h wall limit, reference-free ORPO, `Q4_K_M` export).
    Edge,
    /// AMD Ryzen APUs & `ROCm` unified memory (e.g. Ryzen 8700G, Strix Halo).
    ApuRocm,
    /// 16–24 GB discrete GPUs (RTX 4080/4090, RX 7900 XTX, Colab T4/L4).
    Workstation,
    /// 40–80+ GB datacenter & cloud GPUs (A100, H100, L40S, Colab/HF A100).
    Datacenter,
    /// 16–24 GB Apple Silicon unified memory via MLX (`sft-lora` only).
    AppleSilicon,
    /// 36–128+ GB Apple Silicon Pro/Max/Ultra unified memory via MLX (`sft-lora` only).
    AppleSiliconPro,
    /// CPU-only fallback for small-model smoke tests on hosts without an AI GPU.
    CpuSmoke,
}

/// Default distillation parameters resolved from a [`DistillProfile`].
#[expect(
    clippy::struct_excessive_bools,
    reason = "typed factory defaults mirror independent export, draft-recovery, kernel, and CPU-fallback flags"
)]
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub struct DistillProfileDefaults {
    /// Default base Hugging Face model ID.
    pub base_model: &'static str,
    /// Default training recipe.
    pub recipe: TrainRecipe,
    /// Default maximum sequence length in tokens.
    pub max_seq_len: u32,
    /// Default `LoRA` rank `r`.
    pub lora_r: u32,
    /// Default `LoRA` scaling factor `alpha`.
    pub lora_alpha: u32,
    /// Default per-job wall-time ceiling in seconds.
    pub max_wall_secs: u64,
    /// Default mid-epoch checkpoint save cadence in optimizer steps.
    pub checkpoint_interval_steps: u32,
    /// Default GGUF quantization scheme.
    pub quant_type: &'static str,
    /// Whether post-train GGUF export is enabled by default.
    pub export_gguf: bool,
    /// Whether `#3298` verified draft recovery is enabled by default.
    pub recover_verified_drafts: bool,
    /// Whether TRL sequence packing is enabled by default.
    pub packing: bool,
    /// Whether Liger fused kernels are enabled by default.
    pub use_liger_kernel: bool,
    /// Whether opt-in CPU-only `LoRA` fallback is enabled by default.
    pub allow_cpu_fallback: bool,
}

impl DistillProfile {
    /// All built-in hardware profiles in canonical display order.
    pub const ALL: &'static [Self] = &[
        Self::Edge,
        Self::ApuRocm,
        Self::Workstation,
        Self::Datacenter,
        Self::AppleSilicon,
        Self::AppleSiliconPro,
        Self::CpuSmoke,
    ];

    /// Canonical kebab-case profile name.
    #[must_use]
    pub const fn as_str(self) -> &'static str {
        match self {
            Self::Edge => "edge",
            Self::ApuRocm => "apu-rocm",
            Self::Workstation => "workstation",
            Self::Datacenter => "datacenter",
            Self::AppleSilicon => "apple-silicon",
            Self::AppleSiliconPro => "apple-silicon-pro",
            Self::CpuSmoke => "cpu-smoke",
        }
    }

    /// Resolve the typed parameter defaults for this profile.
    #[must_use]
    pub const fn defaults(self) -> DistillProfileDefaults {
        match self {
            Self::Edge | Self::ApuRocm => DistillProfileDefaults {
                base_model: "Qwen/Qwen3-1.7B",
                recipe: TrainRecipe::OrpoLora,
                max_seq_len: 2048,
                lora_r: 16,
                lora_alpha: 32,
                max_wall_secs: 3_600,
                checkpoint_interval_steps: 25,
                quant_type: "Q4_K_M",
                export_gguf: true,
                recover_verified_drafts: true,
                packing: false,
                use_liger_kernel: false,
                allow_cpu_fallback: false,
            },
            Self::Workstation => DistillProfileDefaults {
                base_model: "Qwen/Qwen3-4B",
                recipe: TrainRecipe::SftDpoLora,
                max_seq_len: 2048,
                lora_r: 16,
                lora_alpha: 32,
                max_wall_secs: 7_200,
                checkpoint_interval_steps: 50,
                quant_type: "Q4_K_M",
                export_gguf: true,
                recover_verified_drafts: true,
                packing: true,
                use_liger_kernel: false,
                allow_cpu_fallback: false,
            },
            Self::Datacenter => DistillProfileDefaults {
                base_model: "Qwen/Qwen3-8B",
                recipe: TrainRecipe::SftDpoLora,
                max_seq_len: 4096,
                lora_r: 32,
                lora_alpha: 64,
                max_wall_secs: 14_400,
                checkpoint_interval_steps: 100,
                quant_type: "Q6_K",
                export_gguf: true,
                recover_verified_drafts: true,
                packing: true,
                use_liger_kernel: false,
                allow_cpu_fallback: false,
            },
            Self::AppleSilicon => DistillProfileDefaults {
                base_model: "Qwen/Qwen3-4B",
                recipe: TrainRecipe::SftLora,
                max_seq_len: 2048,
                lora_r: 16,
                lora_alpha: 32,
                max_wall_secs: 3_600,
                checkpoint_interval_steps: 25,
                quant_type: "Q4_K_M",
                export_gguf: true,
                recover_verified_drafts: true,
                packing: false,
                use_liger_kernel: false,
                allow_cpu_fallback: false,
            },
            Self::AppleSiliconPro => DistillProfileDefaults {
                base_model: "Qwen/Qwen3-8B",
                recipe: TrainRecipe::SftLora,
                max_seq_len: 4096,
                lora_r: 32,
                lora_alpha: 64,
                max_wall_secs: 7_200,
                checkpoint_interval_steps: 50,
                quant_type: "Q5_K_M",
                export_gguf: true,
                recover_verified_drafts: true,
                packing: false,
                use_liger_kernel: false,
                allow_cpu_fallback: false,
            },
            Self::CpuSmoke => DistillProfileDefaults {
                base_model: "Qwen/Qwen2.5-0.5B-Instruct",
                recipe: TrainRecipe::SftLora,
                max_seq_len: 1024,
                lora_r: 8,
                lora_alpha: 16,
                max_wall_secs: 1_800,
                checkpoint_interval_steps: 10,
                quant_type: "Q4_K_M",
                export_gguf: true,
                recover_verified_drafts: true,
                packing: false,
                use_liger_kernel: false,
                allow_cpu_fallback: true,
            },
        }
    }
}

impl fmt::Display for DistillProfile {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.write_str(self.as_str())
    }
}

impl FromStr for DistillProfile {
    type Err = String;

    fn from_str(s: &str) -> Result<Self, Self::Err> {
        match s.trim().to_ascii_lowercase().as_str() {
            "edge" => Ok(Self::Edge),
            "apu-rocm" | "apu_rocm" | "rocm" | "apu" => Ok(Self::ApuRocm),
            "workstation" => Ok(Self::Workstation),
            "datacenter" | "cloud" | "cloud-gpu" | "cloud_gpu" | "server" => Ok(Self::Datacenter),
            "apple-silicon" | "apple_silicon" | "mlx" => Ok(Self::AppleSilicon),
            "apple-silicon-pro" | "apple_silicon_pro" | "mlx-pro" | "mlx_pro" | "apple-studio"
            | "apple_studio" => Ok(Self::AppleSiliconPro),
            "cpu-smoke" | "cpu_smoke" | "cpu" | "cpu-only" | "cpu_only" => Ok(Self::CpuSmoke),
            other => Err(format!(
                "invalid profile {other:?} (expected 'edge', 'apu-rocm', 'workstation', 'datacenter', 'apple-silicon', 'apple-silicon-pro', or 'cpu-smoke')"
            )),
        }
    }
}

#[cfg(test)]
mod tests {
    use super::{DistillProfile, JobError, JobPhase, TrainRecipe};
    use std::str::FromStr;

    #[test]
    fn job_error_is_committed_and_train_recipe_and_phase_helpers_cover_variants() {
        let committed = JobError::SyncAfterCommit {
            path: "/tmp/jobs".to_string(),
            source: std::io::Error::other("fsync failed"),
        };
        assert!(committed.is_committed());
        assert!(!JobError::InvalidSpec("bad".to_string()).is_committed());
        assert!(
            !JobError::Io {
                path: "/tmp/jobs".to_string(),
                source: std::io::Error::other("io"),
            }
            .is_committed()
        );

        assert_eq!(TrainRecipe::SftLora.as_str(), "sft-lora");
        assert_eq!(TrainRecipe::SftDpoLora.as_str(), "sft-dpo-lora");
        assert_eq!(TrainRecipe::OrpoLora.as_str(), "orpo-lora");
        assert_eq!(TrainRecipe::SftLora.to_string(), "sft-lora");
        assert_eq!(TrainRecipe::SftDpoLora.to_string(), "sft-dpo-lora");
        assert_eq!(TrainRecipe::OrpoLora.to_string(), "orpo-lora");
        assert!(!TrainRecipe::SftLora.requires_preference_pairs());
        assert!(TrainRecipe::SftDpoLora.requires_preference_pairs());
        assert!(TrainRecipe::OrpoLora.requires_preference_pairs());
        assert_eq!(
            TrainRecipe::from_str("sft-lora").ok(),
            Some(TrainRecipe::SftLora)
        );
        assert_eq!(
            TrainRecipe::from_str("SFT_LORA").ok(),
            Some(TrainRecipe::SftLora)
        );
        assert_eq!(
            TrainRecipe::from_str("sft-dpo-lora").ok(),
            Some(TrainRecipe::SftDpoLora)
        );
        assert_eq!(
            TrainRecipe::from_str("sft_dpo_lora").ok(),
            Some(TrainRecipe::SftDpoLora)
        );
        assert_eq!(
            TrainRecipe::from_str("orpo-lora").ok(),
            Some(TrainRecipe::OrpoLora)
        );
        assert_eq!(
            TrainRecipe::from_str("ORPO_LORA").ok(),
            Some(TrainRecipe::OrpoLora)
        );
        assert!(TrainRecipe::from_str("unknown").is_err());

        for (phase, name, terminal, running) in [
            (JobPhase::Planned, "planned", false, false),
            (JobPhase::RunningSft, "running_sft", false, true),
            (JobPhase::RunningDpo, "running_dpo", false, true),
            (JobPhase::ExportingGguf, "exporting_gguf", false, true),
            (JobPhase::EvaluatingGate, "evaluating_gate", false, true),
            (JobPhase::Succeeded, "succeeded", true, false),
            (JobPhase::Preempted, "preempted", false, false),
            (JobPhase::Cancelled, "cancelled", true, false),
            (JobPhase::RejectedByGate, "rejected_by_gate", true, false),
            (JobPhase::Failed, "failed", true, false),
        ] {
            assert_eq!(phase.as_str(), name);
            assert_eq!(phase.to_string(), name);
            assert_eq!(phase.is_terminal(), terminal);
            assert_eq!(phase.is_running(), running);
        }
    }

    #[test]
    fn distill_profile_parses_and_resolves_hardware_defaults() {
        assert_eq!(DistillProfile::ALL.len(), 7);
        for (raw, expected) in [
            ("edge", DistillProfile::Edge),
            ("apu-rocm", DistillProfile::ApuRocm),
            ("rocm", DistillProfile::ApuRocm),
            ("workstation", DistillProfile::Workstation),
            ("datacenter", DistillProfile::Datacenter),
            ("cloud", DistillProfile::Datacenter),
            ("apple-silicon", DistillProfile::AppleSilicon),
            ("mlx", DistillProfile::AppleSilicon),
            ("apple-silicon-pro", DistillProfile::AppleSiliconPro),
            ("mlx-pro", DistillProfile::AppleSiliconPro),
            ("cpu-smoke", DistillProfile::CpuSmoke),
            ("cpu", DistillProfile::CpuSmoke),
        ] {
            assert_eq!(
                DistillProfile::from_str(raw).ok(),
                Some(expected),
                "profile alias {raw:?}"
            );
        }
        assert!(DistillProfile::from_str("unknown").is_err());

        assert_eq!(
            DistillProfile::Edge.defaults().recipe,
            TrainRecipe::OrpoLora
        );
        assert_eq!(DistillProfile::Edge.defaults().max_wall_secs, 3_600);
        assert_eq!(DistillProfile::Workstation.defaults().max_wall_secs, 7_200);
        assert!(DistillProfile::Workstation.defaults().packing);
        assert_eq!(DistillProfile::Datacenter.defaults().max_seq_len, 4096);
        assert_eq!(
            DistillProfile::AppleSilicon.defaults().recipe,
            TrainRecipe::SftLora
        );
        assert_eq!(DistillProfile::AppleSiliconPro.defaults().lora_r, 32);
        assert!(DistillProfile::CpuSmoke.defaults().allow_cpu_fallback);
    }
}
