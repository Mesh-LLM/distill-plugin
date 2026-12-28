//! Unreaped-worker recovery, automatic pending-completion retries, wall-time budget checks,
//! and cancellation/shutdown confirmation helpers for [`TrainerSupervisor`].

use std::path::PathBuf;
use std::sync::Arc;
use std::sync::atomic::AtomicBool;
use std::time::{Duration, Instant};

use distill_core::{JobError, JobId, JobPhase, JobRecord};

use crate::worker_log::read_worker_error_tail;
use crate::worker_proc::{
    TerminationOutcome, WorkerJobObject, reap_exited_process_group, terminate_recorded_worker_group,
};

use super::{
    DeferredPostExit, DeferredSuccessFinalization, ExitedWorker, LiveRunTelemetry,
    PendingTransition, PersistedRunTelemetry, PostTrainControl, SupervisorError, SupervisorInner,
    TrainerSupervisor, UnreapedWorker, load_cumulative_telemetry,
    merge_and_save_cumulative_telemetry,
};

const UNREAPED_REAP_POLL: Duration = Duration::from_secs(1);
const SHUTDOWN_UNREAPED_TIMEOUT: Duration = Duration::from_secs(3);
const PENDING_RETRY_INTERVAL: Duration = Duration::from_secs(2);

impl TrainerSupervisor {
    pub(super) fn refresh_unreaped_slot_locked(guard: &mut SupervisorInner) -> bool {
        let Some(ref unreaped) = guard.unreaped_worker else {
            return false;
        };
        if unreaped.deferred.is_none() && unreaped.pid.is_none() && unreaped.job_object.is_none() {
            guard.unreaped_worker = None;
            return false;
        }
        true
    }

    pub(super) async fn record_unreaped_worker(
        &self,
        job_id: JobId,
        pid: Option<u32>,
        start_marker: Option<String>,
        job_object: Option<Arc<WorkerJobObject>>,
        deferred: Option<DeferredPostExit>,
    ) {
        let spawn_reaper = {
            let mut guard = self.inner.lock().await;
            guard.unreaped_worker = Some(UnreapedWorker {
                job_id,
                pid,
                start_marker,
                job_object,
                deferred,
            });
            if guard.recovery_loops.unreaped_reaper {
                false
            } else {
                guard.recovery_loops.unreaped_reaper = true;
                true
            }
        };
        self.status_notify.notify_waiters();
        if spawn_reaper {
            let sup = self.clone();
            tokio::spawn(async move {
                sup.run_unreaped_reaper_loop().await;
            });
        }
    }

    async fn run_unreaped_reaper_loop(&self) {
        loop {
            self.reconcile_unreaped_if_exited().await;
            let should_continue = {
                let mut guard = self.inner.lock().await;
                if guard.unreaped_worker.is_none() || guard.shutting_down {
                    guard.recovery_loops.unreaped_reaper = false;
                    false
                } else {
                    true
                }
            };
            if !should_continue {
                return;
            }
            tokio::time::sleep(UNREAPED_REAP_POLL).await;
        }
    }

    /// Check whether a recorded `unreaped_worker` has exited (actively retrying group kill if
    /// still live), persist its deferred transition before releasing capacity, and clear the slot.
    pub(super) async fn reconcile_unreaped_if_exited(&self) {
        let snapshot = {
            let guard = self.inner.lock().await;
            guard.unreaped_worker.clone()
        };
        let Some(unreaped) = snapshot else {
            return;
        };
        let exited = if unreaped.job_object.is_some() {
            reap_exited_process_group(unreaped.pid, unreaped.job_object.as_deref()).await
        } else {
            match unreaped.pid {
                None => true,
                Some(pid) => {
                    let marker = unreaped.start_marker.clone();
                    tokio::task::spawn_blocking(move || {
                        matches!(
                            terminate_recorded_worker_group(pid, marker.as_deref()),
                            Ok(TerminationOutcome::Terminated | TerminationOutcome::AlreadyExited)
                        )
                    })
                    .await
                    .unwrap_or(false)
                }
            }
        };
        if !exited {
            return;
        }
        match unreaped.deferred.clone() {
            Some(DeferredPostExit::Transition(pending)) => {
                match self
                    .try_persist_pending(unreaped.job_id.clone(), pending.clone())
                    .await
                {
                    Ok(_) | Err(JobError::InvalidTransition { .. } | JobError::NotFound(_)) => {
                        let mut guard = self.inner.lock().await;
                        guard.pending_completions.remove(&unreaped.job_id);
                    }
                    Err(err) => {
                        tracing::error!(
                            "failed persisting deferred transition for exited unreaped worker {}: {err}",
                            unreaped.job_id
                        );
                        // Keep the unreaped slot held until persistence succeeds or retry resolves it.
                        let mut guard = self.inner.lock().await;
                        guard
                            .pending_completions
                            .insert(unreaped.job_id.clone(), pending);
                        drop(guard);
                        self.ensure_pending_retry_loop().await;
                        return;
                    }
                }
            }
            Some(DeferredPostExit::ContinueSuccess(cont)) => {
                self.resume_deferred_success(unreaped.job_id, unreaped.pid, *cont)
                    .await;
                return;
            }
            None => {}
        }
        let cleared = {
            let mut guard = self.inner.lock().await;
            let same = guard
                .unreaped_worker
                .as_ref()
                .is_some_and(|u| u.job_id == unreaped.job_id && u.pid == unreaped.pid);
            if same {
                guard.unreaped_worker = None;
                true
            } else {
                false
            }
        };
        if cleared {
            self.finalizing_notify.notify_waiters();
            self.status_notify.notify_waiters();
            self.schedule_auto_resume_if_idle().await;
        }
    }

    async fn resume_deferred_success(
        &self,
        job_id: JobId,
        pid: Option<u32>,
        cont: DeferredSuccessFinalization,
    ) {
        let claimed = {
            let mut guard = self.inner.lock().await;
            let same = guard
                .unreaped_worker
                .as_ref()
                .is_some_and(|u| u.job_id == job_id && u.pid == pid);
            if same {
                guard.unreaped_worker = None;
                guard.finalizing.insert(job_id.clone());
                if let Some(ref ctrl) = cont.post_train_ctrl {
                    if guard.shutting_down {
                        ctrl.cancel_flag
                            .store(true, std::sync::atomic::Ordering::SeqCst);
                    }
                    guard
                        .post_train_cancels
                        .insert(job_id.clone(), ctrl.clone());
                }
                true
            } else {
                false
            }
        };
        if claimed {
            let sup = self.clone();
            let handle = tokio::spawn(async move {
                sup.continue_successful_finalization(job_id, cont).await;
            });
            let _ = handle.await;
        }
    }

    pub(super) async fn ensure_pending_retry_loop(&self) {
        let spawn = {
            let mut guard = self.inner.lock().await;
            if guard.recovery_loops.pending_retry || guard.shutting_down {
                false
            } else {
                guard.recovery_loops.pending_retry = true;
                true
            }
        };
        if !spawn {
            return;
        }
        let sup = self.clone();
        tokio::spawn(async move {
            loop {
                tokio::time::sleep(PENDING_RETRY_INTERVAL).await;
                let entries: Vec<(JobId, PendingTransition)> = {
                    let mut guard = sup.inner.lock().await;
                    if guard.shutting_down || guard.pending_completions.is_empty() {
                        guard.recovery_loops.pending_retry = false;
                        return;
                    }
                    guard
                        .pending_completions
                        .iter()
                        .map(|(k, v)| (k.clone(), v.clone()))
                        .collect()
                };
                for (id, pending) in entries {
                    match sup.try_persist_pending(id.clone(), pending).await {
                        Ok(_) | Err(JobError::InvalidTransition { .. } | JobError::NotFound(_)) => {
                            let mut guard = sup.inner.lock().await;
                            guard.pending_completions.remove(&id);
                            drop(guard);
                            sup.finalizing_notify.notify_waiters();
                            sup.status_notify.notify_waiters();
                            sup.schedule_auto_resume_if_idle().await;
                        }
                        Err(err) => {
                            tracing::warn!(
                                "retrying failed job transition persistence for {id} later: {err}"
                            );
                        }
                    }
                }
            }
        });
    }

    pub(super) async fn try_persist_pending(
        &self,
        id: JobId,
        pending: PendingTransition,
    ) -> Result<JobRecord, JobError> {
        let store = self.open_store()?;
        let id_for_err = id.to_string();
        let PendingTransition {
            claim_token,
            phase,
            detail,
            promoted_gguf,
            is_rollback,
        } = pending;
        tokio::task::spawn_blocking(move || {
            if is_rollback {
                store.rollback_claim_for_token(&id, claim_token.as_deref(), phase, Some(detail))
            } else if let Some(gguf_path) = promoted_gguf {
                store.complete_with_promoted_gguf(&id, claim_token.as_deref(), gguf_path, detail)
            } else {
                store.transition_for_claim(&id, claim_token.as_deref(), phase, Some(detail))
            }
        })
        .await
        .map_err(|err| JobError::Io {
            path: id_for_err,
            source: std::io::Error::other(err.to_string()),
        })?
    }

    pub(super) async fn persist_pending(&self, id: JobId, pending: PendingTransition) {
        let backoffs = [
            Duration::from_millis(100),
            Duration::from_millis(250),
            Duration::from_millis(500),
        ];
        let mut last_err = None;
        for attempt in 0..=backoffs.len() {
            match self.try_persist_pending(id.clone(), pending.clone()).await {
                Ok(_) | Err(JobError::InvalidTransition { .. } | JobError::NotFound(_)) => {
                    let mut guard = self.inner.lock().await;
                    guard.pending_completions.remove(&id);
                    return;
                }
                Err(err) => {
                    last_err = Some(err);
                    if let Some(delay) = backoffs.get(attempt) {
                        tokio::time::sleep(*delay).await;
                    }
                }
            }
        }
        if let Some(err) = last_err {
            tracing::error!(
                "failed persisting job transition to {} after retries: {err}",
                pending.phase
            );
            let mut guard = self.inner.lock().await;
            guard.pending_completions.insert(id, pending);
            drop(guard);
            self.ensure_pending_retry_loop().await;
        }
    }

    pub(super) async fn run_detached_finalization(
        &self,
        job_id: JobId,
        claim_token: Option<String>,
        phase: JobPhase,
        detail: String,
    ) {
        let sup = self.clone();
        let handle = tokio::spawn(async move {
            sup.persist_pending(
                job_id.clone(),
                PendingTransition {
                    claim_token,
                    phase,
                    detail,
                    promoted_gguf: None,
                    is_rollback: false,
                },
            )
            .await;
            sup.clear_finalizing(&job_id).await;
        });
        let _ = handle.await;
    }

    async fn write_post_worker_bundle_manifest(
        job_id: JobId,
        spec: distill_core::JobSpec,
        elapsed_secs: f64,
        peak_temp_celsius: Option<u32>,
        peak_power_mw: Option<u64>,
    ) {
        let _ = tokio::task::spawn_blocking(move || {
            let adapter_dir = crate::post_train::resolve_trained_adapter_dir_pub(&job_id, &spec);
            if let Err(err) = distill_export::assemble_and_write_bundle_manifest(
                &distill_export::BundleAssemblyInput {
                    job_id: &job_id,
                    spec: &spec,
                    adapter_dir: &adapter_dir,
                    quant_gguf_path: None,
                    quant_gguf_sha256: None,
                    gate_decision: None,
                    promoted_slot_active: None,
                    supervisor_elapsed_secs: Some(elapsed_secs),
                    peak_temp_celsius,
                    peak_power_mw,
                },
            ) {
                tracing::warn!("failed writing bundle-manifest.json for {job_id}: {err}");
            }
        })
        .await;
    }

    async fn persist_claim_telemetry(
        output_dir: PathBuf,
        job_id: JobId,
        telemetry: &std::sync::Mutex<LiveRunTelemetry>,
    ) -> PersistedRunTelemetry {
        let (claim_elapsed, claim_peak_temp, claim_peak_power) =
            telemetry.lock().map_or((0.0, None, None), |t| t.snapshot());
        let jid_for_log = job_id.clone();
        let jid_fallback = job_id.to_string();
        tokio::task::spawn_blocking(move || {
            match merge_and_save_cumulative_telemetry(
                &output_dir,
                &job_id,
                claim_elapsed,
                claim_peak_temp,
                claim_peak_power,
            ) {
                Ok(merged) => merged,
                Err((merged, err)) => {
                    tracing::error!(
                        "failed persisting cumulative telemetry for {jid_for_log}: {err}"
                    );
                    merged
                }
            }
        })
        .await
        .unwrap_or(PersistedRunTelemetry {
            job_id: jid_fallback,
            elapsed_secs: claim_elapsed,
            peak_temp_celsius: claim_peak_temp,
            peak_power_mw: claim_peak_power,
        })
    }

    pub(super) async fn finalize_exited_worker(&self, exited: ExitedWorker) {
        let sup = self.clone();
        // Detach the entire finalization flow (process-group reap, telemetry, manifest, and
        // transition) so dropping/aborting a caller like status() can never strand `finalizing`.
        let handle = tokio::spawn(async move {
            sup.finalize_exited_worker_detached(exited).await;
        });
        let _ = handle.await;
    }

    async fn finalize_exited_worker_detached(&self, exited: ExitedWorker) {
        let ExitedWorker {
            job_id,
            claim_token,
            pid,
            start_marker,
            job_object,
            spec,
            exit_status,
            worker_log,
            telemetry,
            post_train_ctrl,
        } = exited;
        let group_exited = reap_exited_process_group(pid, job_object.as_deref()).await;
        let cumulative =
            Self::persist_claim_telemetry(spec.output_dir.clone(), job_id.clone(), &telemetry)
                .await;
        if !group_exited {
            tracing::error!(
                "worker process group for {job_id} (pid={pid:?}) still has live descendants after coordinator exit; holding GPU slot"
            );
            let deferred = if exit_status.success() {
                DeferredPostExit::ContinueSuccess(Box::new(DeferredSuccessFinalization {
                    claim_token,
                    spec,
                    cumulative,
                    post_train_ctrl,
                }))
            } else {
                let (phase, detail) = Self::worker_exit_outcome(exit_status, worker_log.as_ref());
                DeferredPostExit::Transition(PendingTransition {
                    claim_token,
                    phase,
                    detail,
                    promoted_gguf: None,
                    is_rollback: false,
                })
            };
            self.record_unreaped_worker(
                job_id.clone(),
                pid,
                start_marker,
                job_object,
                Some(deferred),
            )
            .await;
            self.clear_finalizing(&job_id).await;
            return;
        }
        if exit_status.success() {
            self.continue_successful_finalization(
                job_id,
                DeferredSuccessFinalization {
                    claim_token,
                    spec,
                    cumulative,
                    post_train_ctrl,
                },
            )
            .await;
            return;
        }
        let (phase, detail) = Self::worker_exit_outcome(exit_status, worker_log.as_ref());
        self.run_detached_finalization(job_id, claim_token, phase, detail)
            .await;
    }

    async fn continue_successful_finalization(
        &self,
        job_id: JobId,
        cont: DeferredSuccessFinalization,
    ) {
        let DeferredSuccessFinalization {
            claim_token,
            spec,
            cumulative,
            post_train_ctrl,
        } = cont;
        Self::write_post_worker_bundle_manifest(
            job_id.clone(),
            spec.clone(),
            cumulative.elapsed_secs,
            cumulative.peak_temp_celsius,
            cumulative.peak_power_mw,
        )
        .await;
        if let Some(pipeline) = spec.post_train.clone() {
            match self.open_store() {
                Ok(store) => {
                    let ctrl = post_train_ctrl.unwrap_or_else(|| PostTrainControl {
                        cancel_flag: Arc::new(AtomicBool::new(false)),
                        preempt_flag: Arc::new(AtomicBool::new(false)),
                        auto_serve: pipeline.promote.as_ref().is_some_and(|p| p.auto_serve),
                    });
                    self.spawn_post_train_finalization(
                        store,
                        job_id,
                        claim_token,
                        spec,
                        pipeline,
                        ctrl,
                    )
                    .await;
                    return;
                }
                Err(err) => {
                    self.run_detached_finalization(
                        job_id,
                        claim_token,
                        JobPhase::Failed,
                        format!("failed opening job store for post-train pipeline: {err}"),
                    )
                    .await;
                    return;
                }
            }
        }
        self.run_detached_finalization(
            job_id,
            claim_token,
            JobPhase::Succeeded,
            "isolated trainer worker completed".to_string(),
        )
        .await;
    }

    fn worker_exit_outcome(
        exit_status: std::process::ExitStatus,
        worker_log: Option<&(PathBuf, u64)>,
    ) -> (JobPhase, String) {
        if exit_status.success() {
            return (
                JobPhase::Succeeded,
                "isolated trainer worker completed".to_string(),
            );
        }
        let tail = worker_log.and_then(|(path, offset)| read_worker_error_tail(path, *offset));
        let detail = match (tail, worker_log) {
            (Some(msg), Some((path, _))) => format!(
                "trainer worker exited with {exit_status}: {msg} (log: {})",
                path.display()
            ),
            (None, Some((path, _))) => {
                format!(
                    "trainer worker exited with {exit_status} (log: {})",
                    path.display()
                )
            }
            _ => format!("trainer worker exited with {exit_status}"),
        };
        (JobPhase::Failed, detail)
    }

    /// Ensure any unreaped in-memory worker or durable recorded worker for `id` has confirmed exit
    /// before `cancel` persists `JobPhase::Cancelled` and erases the recorded worker identity.
    pub(super) async fn ensure_recorded_worker_terminated_for_cancel(
        &self,
        id: &JobId,
    ) -> Result<(), SupervisorError> {
        self.reconcile_unreaped_if_exited().await;
        let unreaped_match = {
            let guard = self.inner.lock().await;
            guard
                .unreaped_worker
                .as_ref()
                .filter(|u| &u.job_id == id)
                .cloned()
        };
        if let Some(unreaped) = unreaped_match {
            if let Some(pid) = unreaped.pid {
                let marker = unreaped.start_marker.clone();
                let res = tokio::task::spawn_blocking(move || {
                    terminate_recorded_worker_group(pid, marker.as_deref())
                })
                .await;
                match res {
                    Ok(Ok(TerminationOutcome::Terminated | TerminationOutcome::AlreadyExited)) => {
                        self.reconcile_unreaped_if_exited().await;
                    }
                    _ => {
                        return Err(SupervisorError::Busy {
                            detail: format!("{id} (worker termination unconfirmed; GPU slot held)"),
                        });
                    }
                }
            }
            let still_unreaped = {
                let guard = self.inner.lock().await;
                guard
                    .unreaped_worker
                    .as_ref()
                    .is_some_and(|u| &u.job_id == id)
            };
            if still_unreaped {
                return Err(SupervisorError::Busy {
                    detail: format!("{id} (worker termination unconfirmed; GPU slot held)"),
                });
            }
        }

        let store = self.open_store()?;
        let id_load = id.clone();
        let rec_opt = tokio::task::spawn_blocking(move || store.load(&id_load))
            .await
            .ok()
            .and_then(Result::ok);
        if let Some(rec) = rec_opt
            && rec.phase.is_running()
            && let Some(pgid) = rec.worker_pgid
        {
            let marker = rec.worker_start_marker.clone();
            let term = tokio::task::spawn_blocking(move || {
                terminate_recorded_worker_group(pgid, marker.as_deref())
            })
            .await;
            match term {
                Ok(Ok(TerminationOutcome::Terminated | TerminationOutcome::AlreadyExited)) => {}
                Ok(Err(err)) => {
                    return Err(SupervisorError::Busy {
                        detail: format!(
                            "{id} (recorded worker group {pgid} termination unconfirmed: {err})"
                        ),
                    });
                }
                Err(join_err) => {
                    return Err(SupervisorError::Busy {
                        detail: format!(
                            "{id} (recorded worker group {pgid} termination join failed: {join_err})"
                        ),
                    });
                }
            }
        }
        Ok(())
    }

    /// Retry termination of any `unreaped_worker` under a bounded deadline during shutdown,
    /// explicitly logging failure if exit still cannot be confirmed.
    pub(super) async fn drain_unreaped_for_shutdown(&self) {
        let deadline = Instant::now() + SHUTDOWN_UNREAPED_TIMEOUT;
        loop {
            self.reconcile_unreaped_if_exited().await;
            let remaining = {
                let guard = self.inner.lock().await;
                guard.unreaped_worker.clone()
            };
            let Some(unreaped) = remaining else {
                return;
            };
            if Instant::now() >= deadline {
                tracing::error!(
                    "shutdown completed with unconfirmed worker termination for {} (pid={:?}); GPU process group may still be running",
                    unreaped.job_id,
                    unreaped.pid
                );
                return;
            }
            tokio::time::sleep(Duration::from_millis(50)).await;
        }
    }

    pub(super) fn wall_budget_exhausted_elapsed(
        rec: &JobRecord,
        supervisor_max_wall: Option<u64>,
    ) -> Option<(f64, u64)> {
        let limit = rec.spec.max_wall_secs.or(supervisor_max_wall)?;
        let elapsed = load_cumulative_telemetry(&rec.spec.output_dir, &rec.id)
            .map_or(0.0, |t| t.elapsed_secs);
        #[expect(
            clippy::cast_precision_loss,
            reason = "wall-time ceilings are bounded <= 604800 seconds (exact in f64)"
        )]
        let limit_f = limit as f64;
        (elapsed.is_finite() && elapsed >= limit_f).then_some((elapsed, limit))
    }
}
