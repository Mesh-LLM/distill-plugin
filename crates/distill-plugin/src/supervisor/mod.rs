//! Process-isolated GPU trainer coordinator (`WorkerCoordinator` pattern) with
//! instant `local_inference_observation.v1` process-group preemption (`0 MB` idle VRAM).

mod auto_resume;
mod launch;
mod lifecycle;
mod recovery;
mod settings;
mod telemetry;
mod types;

use std::collections::{BTreeMap, BTreeSet};
use std::fmt;
use std::path::PathBuf;
use std::sync::{Arc, RwLock};

use distill_core::{JobError, JobPhase, JobStore};
use mesh_llm_plugin::proto;
use tokio::sync::Mutex;

use crate::paths::resolve_mesh_llm_bin;
pub use crate::worker_proc::{
    TerminationOutcome, is_recorded_worker_live, probe_worker_start_marker,
    resolve_worker_script_path, resolve_worker_script_path_from, terminate_recorded_worker_group,
};

pub use types::{PreemptPolicy, SupervisorError, SupervisorStatus};

use telemetry::{
    LiveRunTelemetry, PersistedRunTelemetry, load_cumulative_telemetry,
    merge_and_save_cumulative_telemetry,
};
use types::{
    ActiveProgressState, AutoDistillPolicy, DeferredPostExit, DeferredSuccessFinalization,
    ExitedWorker, INITIAL_SNAPSHOT_WAIT, ObservationFreshness, PendingTransition, PostTrainControl,
    RecoveryLoops, RunningWorker, RuntimeConfig, SupervisorInner, UnreapedWorker, WatchdogGuard,
    WorkerJobEnvelope,
};

/// Coordinates isolated GPU training subprocesses against live Mesh-LLM inference activity.
#[derive(Clone)]
pub struct TrainerSupervisor {
    config: Arc<RwLock<RuntimeConfig>>,
    inner: Arc<Mutex<SupervisorInner>>,
    active_progress: Arc<RwLock<Option<ActiveProgressState>>>,
    finalizing_notify: Arc<tokio::sync::Notify>,
    admit_interrupt_notify: Arc<tokio::sync::Notify>,
    snapshot_notify: Arc<tokio::sync::Notify>,
    status_notify: Arc<tokio::sync::Notify>,
}

const _: () = {
    const fn assert_send_sync<T: Send + Sync>() {}
    assert_send_sync::<TrainerSupervisor>();
};

impl fmt::Debug for TrainerSupervisor {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        let mut s = f.debug_struct("TrainerSupervisor");
        if let Ok(cfg) = self.config.try_read() {
            s.field("jobs_dir", &cfg.jobs_dir)
                .field("store", &cfg.store)
                .field("worker_python", &cfg.worker_python)
                .field("worker_script", &cfg.worker_script);
        }
        s.finish_non_exhaustive()
    }
}

impl TrainerSupervisor {
    /// Create a new [`TrainerSupervisor`] with an already-opened [`JobStore`].
    #[must_use]
    pub fn new(
        store: JobStore,
        worker_python: PathBuf,
        worker_script: PathBuf,
        preempt_policy: PreemptPolicy,
    ) -> Self {
        let jobs_dir = store.root().to_path_buf();
        Self::with_config(
            RuntimeConfig {
                jobs_dir,
                store: Some(store),
                worker_python,
                worker_script,
                mesh_llm_bin: "mesh-llm".to_string(),
            },
            preempt_policy,
        )
    }

    /// Create a [`TrainerSupervisor`] that defers opening `jobs_dir` until host
    /// `[plugin.settings]` are resolved during `Initialize`.
    #[must_use]
    pub fn new_deferred(
        jobs_dir: PathBuf,
        worker_python: PathBuf,
        worker_script: PathBuf,
        preempt_policy: PreemptPolicy,
    ) -> Self {
        Self::with_config(
            RuntimeConfig {
                jobs_dir,
                store: None,
                worker_python,
                worker_script,
                mesh_llm_bin: "mesh-llm".to_string(),
            },
            preempt_policy,
        )
    }

    fn with_config(cfg: RuntimeConfig, preempt_policy: PreemptPolicy) -> Self {
        Self {
            config: Arc::new(RwLock::new(cfg)),
            inner: Arc::new(Mutex::new(SupervisorInner {
                observation_state: "unsubscribed".to_string(),
                freshness: ObservationFreshness::NotRequired,
                active_inferences: BTreeSet::new(),
                saw_started_during_admit: false,
                running: None,
                unreaped_worker: None,
                recovery_loops: RecoveryLoops::default(),
                admitting: None,
                cancelling: BTreeMap::new(),
                finalizing: BTreeSet::new(),
                post_train_cancels: BTreeMap::new(),
                pending_completions: BTreeMap::new(),
                auto_resume_deferred: BTreeMap::new(),
                cancel_admitting: false,
                shutting_down: false,
                preemptions_total: 0,
                preempt_policy,
                auto_resume_cooldown: None,
                auto_resume_generation: 0,
                max_temp_celsius: None,
                min_free_disk_gib: None,
                max_power_mw: None,
                max_wall_secs: None,
                auto_distill: AutoDistillPolicy::default(),
            })),
            active_progress: Arc::new(RwLock::new(None)),
            finalizing_notify: Arc::new(tokio::sync::Notify::new()),
            admit_interrupt_notify: Arc::new(tokio::sync::Notify::new()),
            snapshot_notify: Arc::new(tokio::sync::Notify::new()),
            status_notify: Arc::new(tokio::sync::Notify::new()),
        }
    }

    /// Return a handle notified whenever supervisor status changes (used by `plugin_status.v1`).
    #[must_use]
    pub fn status_notifier(&self) -> Arc<tokio::sync::Notify> {
        self.status_notify.clone()
    }

    /// Override the default `mesh-llm` executable path used for ephemeral `auto_serve` gating.
    ///
    /// # Panics
    ///
    /// Panics if the internal configuration lock was poisoned.
    pub fn set_mesh_llm_bin(&self, bin: impl Into<String>) {
        self.config
            .write()
            .expect("supervisor config lock poisoned")
            .mesh_llm_bin = resolve_mesh_llm_bin(&bin.into());
    }

    /// Return the configured jobs directory path without touching the filesystem.
    ///
    /// # Panics
    ///
    /// Panics if the internal configuration lock was poisoned.
    #[must_use]
    pub fn jobs_dir(&self) -> PathBuf {
        self.config
            .read()
            .expect("supervisor config lock poisoned")
            .jobs_dir
            .clone()
    }

    /// Return the active [`JobStore`], opening the configured `jobs_dir` on demand if deferred.
    ///
    /// # Errors
    ///
    /// Returns [`JobError`] if `jobs_dir` has not been opened yet and creating it fails.
    ///
    /// # Panics
    ///
    /// Panics if the internal configuration lock was poisoned.
    pub fn open_store(&self) -> Result<JobStore, JobError> {
        let jobs_dir = {
            let cfg = self.config.read().expect("supervisor config lock poisoned");
            if let Some(st) = &cfg.store {
                return Ok(st.clone());
            }
            cfg.jobs_dir.clone()
        };
        let opened = JobStore::open(&jobs_dir)?;
        let mut cfg = self
            .config
            .write()
            .expect("supervisor config lock poisoned");
        if let Some(st) = &cfg.store {
            return Ok(st.clone());
        }
        cfg.jobs_dir = opened.root().to_path_buf();
        cfg.store = Some(opened.clone());
        Ok(opened)
    }

    /// Return the configured isolated worker Python executable path.
    ///
    /// # Panics
    ///
    /// Panics if the internal configuration lock was poisoned.
    #[must_use]
    pub fn worker_python(&self) -> PathBuf {
        self.config
            .read()
            .expect("supervisor config lock poisoned")
            .worker_python
            .clone()
    }

    /// Return the configured isolated worker script path.
    ///
    /// # Panics
    ///
    /// Panics if the internal configuration lock was poisoned.
    #[must_use]
    pub fn worker_script(&self) -> PathBuf {
        self.config
            .read()
            .expect("supervisor config lock poisoned")
            .worker_script
            .clone()
    }

    /// Mark that the host supports `local_inference_observation.v1`, gating `PreemptOnInference`
    /// admission until the first snapshot arrives.
    pub async fn require_live_observation(&self) {
        let mut guard = self.inner.lock().await;
        if guard.freshness == ObservationFreshness::NotRequired {
            guard.freshness = ObservationFreshness::AwaitingSnapshot;
            guard.observation_state = "subscribing".to_string();
        }
    }

    /// Update the human-readable observation subscription state.
    pub async fn set_observation_state(&self, state: impl Into<String>) {
        let mut guard = self.inner.lock().await;
        guard.observation_state = state.into();
    }

    /// Invalidate stale inference IDs when the observation feed closes or fails resubscription,
    /// requiring a fresh snapshot before `PreemptOnInference` treats the GPU as idle again.
    pub async fn mark_observation_unavailable(&self, reason: impl Into<String>) {
        let should_preempt = {
            let mut guard = self.inner.lock().await;
            guard.observation_state = reason.into();
            guard.freshness = ObservationFreshness::AwaitingSnapshot;
            guard.active_inferences.clear();
            guard.saw_started_during_admit = true;
            guard.auto_resume_generation = guard.auto_resume_generation.wrapping_add(1);
            let has_auto_serve = guard.post_train_cancels.values().any(|c| c.auto_serve);
            guard.preempt_policy == PreemptPolicy::PreemptOnInference
                && (guard.running.is_some() || has_auto_serve)
        };
        self.snapshot_notify.notify_waiters();
        self.status_notify.notify_waiters();
        if should_preempt {
            let _ = self
                .preempt_active("observation stream closed; yielding GPU until fresh snapshot")
                .await;
        }
    }

    /// Apply initial `InferenceObservationSnapshot` and preempt if host is already busy.
    pub async fn apply_observation_snapshot(&self, snap: &proto::InferenceObservationSnapshot) {
        self.reap_finished_if_any().await;
        let (should_preempt, became_idle) = {
            let mut guard = self.inner.lock().await;
            guard.observation_state = "subscribed".to_string();
            guard.freshness = ObservationFreshness::Live;
            guard.active_inferences = snap.active.iter().map(|a| a.execution_id).collect();
            guard.auto_resume_generation = guard.auto_resume_generation.wrapping_add(1);
            if !guard.active_inferences.is_empty() {
                guard.saw_started_during_admit = true;
            }
            let has_auto_serve = guard.post_train_cancels.values().any(|c| c.auto_serve);
            let preempt = !guard.active_inferences.is_empty()
                && guard.preempt_policy == PreemptPolicy::PreemptOnInference
                && (guard.running.is_some() || has_auto_serve);
            (preempt, guard.active_inferences.is_empty())
        };
        self.snapshot_notify.notify_waiters();
        self.status_notify.notify_waiters();
        if should_preempt {
            let _ = self
                .preempt_active("host snapshot reported active local inference")
                .await;
        } else if became_idle {
            self.schedule_auto_resume_if_idle().await;
        }
    }

    /// Apply an incremental `InferenceObservationBatch` and preempt immediately on `Started`.
    pub async fn apply_observation_batch(&self, batch: proto::InferenceObservationBatch) {
        self.reap_finished_if_any().await;
        let has_resync = batch.resync.is_some();
        let (should_preempt, check_idle_resume) = {
            let mut guard = self.inner.lock().await;
            let was_busy = !guard.active_inferences.is_empty();
            guard.freshness = ObservationFreshness::Live;
            if let Some(resync) = &batch.resync {
                guard.active_inferences = resync.active.iter().map(|a| a.execution_id).collect();
            }
            let mut saw_started = false;
            for ev in batch.events {
                use proto::inference_observation_event::Kind;
                match ev.kind {
                    Some(Kind::Started(_)) => {
                        saw_started = true;
                        guard.active_inferences.insert(ev.execution_id);
                    }
                    Some(Kind::Ended(_)) => {
                        guard.active_inferences.remove(&ev.execution_id);
                    }
                    _ => {}
                }
            }
            if saw_started || !guard.active_inferences.is_empty() {
                guard.saw_started_during_admit = true;
                guard.auto_resume_generation = guard.auto_resume_generation.wrapping_add(1);
            }
            let has_auto_serve = guard.post_train_cancels.values().any(|c| c.auto_serve);
            let preempt = (saw_started || !guard.active_inferences.is_empty())
                && guard.preempt_policy == PreemptPolicy::PreemptOnInference
                && (guard.running.is_some() || has_auto_serve);
            let may_resume =
                (was_busy || saw_started || has_resync) && guard.active_inferences.is_empty();
            (preempt, may_resume)
        };
        self.status_notify.notify_waiters();
        if should_preempt {
            let _ = self
                .preempt_active("preempted immediately for incoming local inference")
                .await;
        }
        if check_idle_resume {
            self.schedule_auto_resume_if_idle().await;
        }
    }

    /// Inspect current idle-GPU and active-worker status, reaping exited workers cleanly.
    pub async fn status(&self) -> SupervisorStatus {
        self.reap_finished_if_any().await;
        self.reconcile_unreaped_if_exited().await;
        let mut guard = self.inner.lock().await;
        Self::refresh_unreaped_slot_locked(&mut guard);
        let observation_ready = guard.freshness != ObservationFreshness::AwaitingSnapshot
            || guard.preempt_policy == PreemptPolicy::AllowConcurrent;
        let active_job_id = guard
            .running
            .as_ref()
            .map(|w| w.job_id.clone())
            .or_else(|| guard.unreaped_worker.as_ref().map(|u| u.job_id.clone()))
            .or_else(|| guard.post_train_cancels.keys().next().cloned());
        let (active_job_phase, active_job_progress) = active_job_id
            .as_ref()
            .and_then(|jid| {
                self.active_progress
                    .read()
                    .ok()
                    .and_then(|slot| slot.clone())
                    .filter(|s| &s.job_id == jid)
                    .map(|s| (Some(s.phase), s.progress))
            })
            .unwrap_or_else(|| {
                let fallback_phase = guard.running.as_ref().map(|_| JobPhase::RunningSft);
                (fallback_phase, None)
            });
        SupervisorStatus {
            observation_state: guard.observation_state.clone(),
            active_inference_count: guard.active_inferences.len(),
            idle_gpu: observation_ready
                && guard.active_inferences.is_empty()
                && guard.running.is_none()
                && guard.unreaped_worker.is_none()
                && guard.admitting.is_none()
                && guard.finalizing.is_empty(),
            active_job_id,
            active_job_phase,
            active_job_progress,
            active_worker_pid: guard
                .running
                .as_ref()
                .and_then(|w| w.pid)
                .or_else(|| guard.unreaped_worker.as_ref().and_then(|u| u.pid)),
            preemptions_total: guard.preemptions_total,
            preempt_policy: guard.preempt_policy,
            auto_resume_idle_secs: guard
                .auto_resume_cooldown
                .map_or(0, |d| d.as_secs().max(u64::from(!d.is_zero()))),
            max_temp_celsius: guard.max_temp_celsius,
            min_free_disk_gib: guard.min_free_disk_gib,
            max_power_mw: guard.max_power_mw,
            max_wall_secs: guard.max_wall_secs,
            auto_distill_enabled: guard.auto_distill.enabled,
            auto_distill_last_status: guard.auto_distill.last_status.clone(),
        }
    }
}
