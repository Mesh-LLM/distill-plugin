//! Public and internal supervisor state types, errors, and runtime configuration.

use std::collections::{BTreeMap, BTreeSet};
use std::path::PathBuf;
use std::sync::Arc;
use std::sync::atomic::AtomicBool;
use std::time::Duration;

use distill_core::{JobError, JobId, JobPhase, JobProgress, JobSpec, JobStore};
use serde::{Deserialize, Serialize};
use thiserror::Error;
use tokio::process::Child;

use crate::worker_proc::WorkerJobObject;

use super::telemetry::{LiveRunTelemetry, PersistedRunTelemetry};

pub(super) const INITIAL_SNAPSHOT_WAIT: Duration = Duration::from_secs(2);

/// Errors returned by [`super::TrainerSupervisor`] job admission and cancellation operations.
#[derive(Debug, Error)]
#[non_exhaustive]
pub enum SupervisorError {
    /// Underlying durable [`JobStore`] error.
    #[error(transparent)]
    Job(#[from] JobError),
    /// GPU admission was refused because one or more local inferences are currently running.
    #[error("admission denied: {active_inferences} local inference execution(s) currently active")]
    AdmissionDenied {
        /// Number of in-flight local host inference executions.
        active_inferences: usize,
    },
    /// GPU admission was refused because `PreemptOnInference` is active and no live observation snapshot is available.
    #[error("admission denied: local inference observation feed is not live ({state})")]
    ObservationUnavailable {
        /// Current observation stream status string.
        state: String,
    },
    /// Another training worker is already active or mid-spawn.
    #[error("another training job is already active: {detail}")]
    Busy {
        /// Identifier or state of the competing job.
        detail: String,
    },
    /// Requested job is not in a startable phase (`Planned` or `Preempted`).
    #[error("job {id} cannot be started from phase {phase}")]
    InvalidStartPhase {
        /// Target job ID.
        id: JobId,
        /// Current non-startable phase.
        phase: JobPhase,
    },
    /// GPU admission was refused because the host temperature exceeded the configured thermal limit.
    #[error(
        "admission denied: host temperature {current_celsius}C meets or exceeds thermal limit {max_celsius}C"
    )]
    ThermalThrottled {
        /// Maximum live sensor temperature in degrees Celsius.
        current_celsius: u32,
        /// Configured thermal ceiling in degrees Celsius.
        max_celsius: u32,
    },
    /// Admission was refused because free disk space on the job output filesystem is below the configured headroom.
    #[error(
        "admission denied: free disk space on {path} is {available_mib} MiB (< required {min_required_mib} MiB)"
    )]
    InsufficientDisk {
        /// Target job output path probed.
        path: String,
        /// Observed free disk space in MiB.
        available_mib: u64,
        /// Minimum required free disk headroom in MiB.
        min_required_mib: u64,
    },
    /// Admission was refused because instantaneous board power exceeded the configured power ceiling.
    #[error(
        "admission denied: board power {current_mw} mW meets or exceeds power limit {max_mw} mW"
    )]
    PowerBudgetExceeded {
        /// Observed board power in milliwatts.
        current_mw: u64,
        /// Configured power ceiling in milliwatts.
        max_mw: u64,
    },
    /// Admission was refused because the job already exhausted its configured wall-time budget.
    #[error(
        "admission denied: job {id} already used {elapsed_secs:.1}s of its {limit_secs}s wall-time budget"
    )]
    WallTimeExhausted {
        /// Target job ID.
        id: JobId,
        /// Cumulative elapsed training seconds recorded for the job.
        elapsed_secs: f64,
        /// Effective wall-time ceiling in seconds.
        limit_secs: u64,
    },
    /// Spawning or feeding the isolated GPU worker subprocess failed.
    #[error("failed to launch isolated trainer worker `{command}`: {source}")]
    WorkerSpawn {
        /// Worker command summary.
        command: String,
        /// Underlying OS I/O error.
        #[source]
        source: std::io::Error,
    },
    /// Serializing the worker job envelope failed.
    #[error("worker JSON error: {0}")]
    Json(#[from] serde_json::Error),
}

/// Preemption policy when local host inference starts.
#[derive(Debug, Clone, Copy, Default, PartialEq, Eq, Hash, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum PreemptPolicy {
    /// Immediately kill the worker process group and transition job to `Preempted`.
    #[default]
    PreemptOnInference,
    /// Allow a running job to continue alongside inference (testing only).
    AllowConcurrent,
}

#[expect(
    clippy::trivially_copy_pass_by_ref,
    reason = "serde skip_serializing_if requires fn(&bool) -> bool"
)]
const fn is_false(v: &bool) -> bool {
    !*v
}

/// Snapshot of [`super::TrainerSupervisor`] state exposed via `status` and `plugin_status.v1`.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct SupervisorStatus {
    /// Current `local_inference_observation.v1` stream state.
    pub observation_state: String,
    /// Number of in-flight local inference executions reported by the host.
    pub active_inference_count: usize,
    /// `true` iff zero local inferences AND zero training workers are active.
    pub idle_gpu: bool,
    /// Currently running training or post-training job ID, if any.
    pub active_job_id: Option<JobId>,
    /// Current lifecycle phase of `active_job_id`, if any.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub active_job_phase: Option<JobPhase>,
    /// Most recent structured substage progress for `active_job_id`, if reported.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub active_job_progress: Option<JobProgress>,
    /// OS PID of the isolated GPU worker process group leader, if running.
    pub active_worker_pid: Option<u32>,
    /// Cumulative number of worker preemptions triggered since startup.
    pub preemptions_total: u64,
    /// Configured preemption policy.
    pub preempt_policy: PreemptPolicy,
    /// Configured idle-GPU auto-resume cooldown in seconds (`0` when disabled).
    #[serde(default)]
    pub auto_resume_idle_secs: u64,
    /// Configured maximum host temperature in degrees Celsius before deferring training (`None` when disabled).
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub max_temp_celsius: Option<u32>,
    /// Configured minimum free disk headroom in GiB required on `output_dir` (`None` when disabled).
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub min_free_disk_gib: Option<u32>,
    /// Configured maximum Jetson INA3221 board or desktop NVIDIA GPU power in milliwatts (`None` when disabled).
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub max_power_mw: Option<u64>,
    /// Configured default per-job wall-time ceiling in seconds (`None` when disabled).
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub max_wall_secs: Option<u64>,
    /// Whether opt-in autonomous idle-GPU auto-distillation is enabled.
    #[serde(default, skip_serializing_if = "is_false")]
    pub auto_distill_enabled: bool,
    /// Summary of the most recent autonomous idle-GPU auto-distillation check or launch.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub auto_distill_last_status: Option<String>,
}

#[derive(Debug, Serialize, Deserialize)]
pub(super) struct WorkerJobEnvelope {
    pub(super) job_id: String,
    pub(super) spec: JobSpec,
}

#[derive(Debug, Default, Deserialize)]
#[serde(deny_unknown_fields)]
pub(super) struct HostPluginSettings {
    pub(super) jobs_dir: Option<String>,
    pub(super) worker_python: Option<String>,
    pub(super) worker_script: Option<String>,
    pub(super) preempt_on_inference: Option<bool>,
    pub(super) auto_resume_idle_secs: Option<u64>,
    pub(super) max_temp_celsius: Option<u32>,
    pub(super) min_free_disk_gib: Option<u32>,
    pub(super) max_power_mw: Option<u64>,
    pub(super) max_wall_secs: Option<u64>,
    pub(super) auto_distill_enabled: Option<bool>,
    pub(super) auto_distill_capture_path: Option<String>,
    pub(super) auto_distill_min_examples: Option<u32>,
    pub(super) auto_distill_profile: Option<String>,
    pub(super) auto_distill_cooldown_secs: Option<u64>,
}

#[derive(Debug, Clone)]
pub(super) struct AutoDistillPolicy {
    pub(super) enabled: bool,
    pub(super) capture_path: Option<PathBuf>,
    pub(super) min_examples: usize,
    pub(super) profile: String,
    pub(super) cooldown_secs: u64,
    pub(super) last_attempt_unix_secs: Option<u64>,
    pub(super) last_capture_stamp: Option<(u64, u64)>,
    pub(super) last_status: Option<String>,
    pub(super) in_flight: bool,
}

impl Default for AutoDistillPolicy {
    fn default() -> Self {
        Self {
            enabled: false,
            capture_path: None,
            min_examples: 25,
            profile: "edge".to_string(),
            cooldown_secs: 3600,
            last_attempt_unix_secs: None,
            last_capture_stamp: None,
            last_status: None,
            in_flight: false,
        }
    }
}

#[derive(Debug, Clone)]
pub(super) struct RuntimeConfig {
    pub(super) jobs_dir: PathBuf,
    pub(super) store: Option<JobStore>,
    pub(super) worker_python: PathBuf,
    pub(super) worker_script: PathBuf,
    pub(super) mesh_llm_bin: String,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub(super) enum ObservationFreshness {
    NotRequired,
    AwaitingSnapshot,
    Live,
}

#[derive(Debug, Clone)]
pub(super) struct PostTrainControl {
    pub(super) cancel_flag: Arc<AtomicBool>,
    pub(super) preempt_flag: Arc<AtomicBool>,
    pub(super) auto_serve: bool,
}

pub(super) struct WatchdogGuard(pub(super) Option<tokio::sync::watch::Sender<bool>>);

impl Drop for WatchdogGuard {
    fn drop(&mut self) {
        if let Some(stop_tx) = self.0.take() {
            let _ = stop_tx.send(true);
        }
    }
}

pub(super) struct RunningWorker {
    pub(super) job_id: JobId,
    pub(super) claim_token: Option<String>,
    pub(super) spec: JobSpec,
    pub(super) pid: Option<u32>,
    pub(super) start_marker: Option<String>,
    pub(super) job_object: Option<Arc<WorkerJobObject>>,
    pub(super) child: Child,
    pub(super) worker_log: Option<(PathBuf, u64)>,
    pub(super) telemetry: Arc<std::sync::Mutex<LiveRunTelemetry>>,
    pub(super) watchdog: WatchdogGuard,
}

#[derive(Debug, Clone)]
pub(super) struct DeferredSuccessFinalization {
    pub(super) claim_token: Option<String>,
    pub(super) spec: JobSpec,
    pub(super) cumulative: PersistedRunTelemetry,
    pub(super) post_train_ctrl: Option<PostTrainControl>,
}

#[derive(Debug, Clone)]
pub(super) enum DeferredPostExit {
    Transition(PendingTransition),
    ContinueSuccess(Box<DeferredSuccessFinalization>),
}

#[derive(Debug, Clone)]
pub(super) struct UnreapedWorker {
    pub(super) job_id: JobId,
    pub(super) pid: Option<u32>,
    pub(super) start_marker: Option<String>,
    pub(super) job_object: Option<Arc<WorkerJobObject>>,
    pub(super) deferred: Option<DeferredPostExit>,
}

pub(super) struct ExitedWorker {
    pub(super) job_id: JobId,
    pub(super) claim_token: Option<String>,
    pub(super) pid: Option<u32>,
    pub(super) start_marker: Option<String>,
    pub(super) job_object: Option<Arc<WorkerJobObject>>,
    pub(super) spec: JobSpec,
    pub(super) exit_status: std::process::ExitStatus,
    pub(super) worker_log: Option<(PathBuf, u64)>,
    pub(super) telemetry: Arc<std::sync::Mutex<LiveRunTelemetry>>,
    pub(super) post_train_ctrl: Option<PostTrainControl>,
}

#[derive(Debug, Default)]
pub(super) struct RecoveryLoops {
    pub(super) unreaped_reaper: bool,
    pub(super) pending_retry: bool,
}

#[derive(Debug, Clone)]
pub(super) struct PendingTransition {
    pub(super) claim_token: Option<String>,
    pub(super) phase: JobPhase,
    pub(super) detail: String,
    pub(super) promoted_gguf: Option<PathBuf>,
    pub(super) is_rollback: bool,
}

pub(super) struct SupervisorInner {
    pub(super) observation_state: String,
    pub(super) freshness: ObservationFreshness,
    pub(super) active_inferences: BTreeSet<u64>,
    pub(super) saw_started_during_admit: bool,
    pub(super) running: Option<RunningWorker>,
    pub(super) unreaped_worker: Option<UnreapedWorker>,
    pub(super) recovery_loops: RecoveryLoops,
    pub(super) admitting: Option<JobId>,
    pub(super) cancelling: BTreeMap<JobId, usize>,
    pub(super) finalizing: BTreeSet<JobId>,
    pub(super) post_train_cancels: BTreeMap<JobId, PostTrainControl>,
    pub(super) pending_completions: BTreeMap<JobId, PendingTransition>,
    pub(super) auto_resume_deferred: BTreeMap<JobId, u64>,
    pub(super) cancel_admitting: bool,
    pub(super) shutting_down: bool,
    pub(super) preemptions_total: u64,
    pub(super) preempt_policy: PreemptPolicy,
    pub(super) auto_resume_cooldown: Option<Duration>,
    pub(super) auto_resume_generation: u64,
    pub(super) max_temp_celsius: Option<u32>,
    pub(super) min_free_disk_gib: Option<u32>,
    pub(super) max_power_mw: Option<u64>,
    pub(super) max_wall_secs: Option<u64>,
    pub(super) auto_distill: AutoDistillPolicy,
}

#[derive(Debug, Clone)]
pub(super) struct ActiveProgressState {
    pub(super) job_id: JobId,
    pub(super) phase: JobPhase,
    pub(super) progress: Option<JobProgress>,
}
