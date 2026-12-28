//! Worker finalization, post-train orchestration, preemption, cancellation, and shutdown.

use std::path::PathBuf;
use std::sync::Arc;
use std::sync::atomic::{AtomicBool, Ordering};
use std::time::Duration;

use distill_core::{JobError, JobId, JobPhase, JobRecord, JobSpec, JobStore};
use tokio::process::Child;

use crate::worker_proc::{WorkerJobObject, reap_process_group, reap_process_group_graceful};

use super::TrainerSupervisor;
use super::telemetry::{has_resumable_checkpoint, merge_and_save_cumulative_telemetry};
use super::types::{
    DeferredPostExit, ExitedWorker, PendingTransition, PostTrainControl, RunningWorker,
    SupervisorError, SupervisorInner,
};

impl TrainerSupervisor {
    pub(super) fn take_finished_locked(guard: &mut SupervisorInner) -> Option<ExitedWorker> {
        let finished_status = guard
            .running
            .as_mut()
            .and_then(|w| w.child.try_wait().ok().flatten())?;
        let done = guard.running.take()?;
        drop(done.watchdog);
        guard.finalizing.insert(done.job_id.clone());
        let post_train_ctrl = if finished_status.success() && done.spec.post_train.is_some() {
            let auto_serve = done
                .spec
                .post_train
                .as_ref()
                .and_then(|pt| pt.promote.as_ref())
                .is_some_and(|p| p.auto_serve);
            let ctrl = PostTrainControl {
                cancel_flag: Arc::new(AtomicBool::new(guard.shutting_down)),
                preempt_flag: Arc::new(AtomicBool::new(false)),
                auto_serve,
            };
            guard
                .post_train_cancels
                .insert(done.job_id.clone(), ctrl.clone());
            Some(ctrl)
        } else {
            None
        };
        Some(ExitedWorker {
            job_id: done.job_id,
            claim_token: done.claim_token,
            pid: done.pid,
            start_marker: done.start_marker,
            job_object: done.job_object,
            spec: done.spec,
            exit_status: finished_status,
            worker_log: done.worker_log,
            telemetry: done.telemetry,
            post_train_ctrl,
        })
    }

    pub(super) async fn spawn_post_train_finalization(
        &self,
        store: JobStore,
        job_id: JobId,
        claim_token: Option<String>,
        spec: JobSpec,
        pipeline: distill_core::PostTrainPipeline,
        ctrl: PostTrainControl,
    ) {
        let (entered_tx, entered_rx) = tokio::sync::oneshot::channel();
        let mesh_llm_bin = self
            .config
            .read()
            .expect("supervisor config lock poisoned")
            .mesh_llm_bin
            .clone();
        let sup = self.clone();
        tokio::spawn(async move {
            let id_for_block = job_id.clone();
            let id_for_progress = job_id.clone();
            let sup_for_progress = sup.clone();
            let tok_for_block = claim_token.clone();
            let mut tx_opt = Some(entered_tx);
            let outcome = tokio::task::spawn_blocking(move || {
                crate::post_train::execute_post_train(
                    &store,
                    &id_for_block,
                    tok_for_block.as_deref(),
                    &spec,
                    &pipeline,
                    &mesh_llm_bin,
                    &ctrl.cancel_flag,
                    &ctrl.preempt_flag,
                    move || {
                        if let Some(tx) = tx_opt.take() {
                            let _ = tx.send(());
                        }
                    },
                    move |phase, progress| {
                        sup_for_progress.set_active_progress(
                            &id_for_progress,
                            phase,
                            Some(progress),
                        );
                    },
                )
            })
            .await;
            let pending_opt = Self::post_train_outcome_to_pending(claim_token, outcome);
            if let Some(pending) = pending_opt {
                sup.persist_pending(job_id.clone(), pending).await;
            }
            sup.clear_finalizing(&job_id).await;
        });
        let _ = entered_rx.await;
        self.status_notify.notify_waiters();
    }

    fn post_train_outcome_to_pending(
        claim_token: Option<String>,
        outcome: Result<crate::post_train::PostTrainOutcome, tokio::task::JoinError>,
    ) -> Option<PendingTransition> {
        match outcome {
            Ok(
                crate::post_train::PostTrainOutcome::AlreadyPersisted
                | crate::post_train::PostTrainOutcome::Superseded,
            ) => None,
            Ok(crate::post_train::PostTrainOutcome::Preempted { detail }) => {
                Some(PendingTransition {
                    claim_token,
                    phase: JobPhase::Preempted,
                    detail,
                    promoted_gguf: None,
                    is_rollback: false,
                })
            }
            Ok(crate::post_train::PostTrainOutcome::PromotedPending { gguf_path, detail }) => {
                Some(PendingTransition {
                    claim_token,
                    phase: JobPhase::Succeeded,
                    detail,
                    promoted_gguf: Some(gguf_path),
                    is_rollback: false,
                })
            }
            Ok(crate::post_train::PostTrainOutcome::Completed { detail }) => {
                Some(PendingTransition {
                    claim_token,
                    phase: JobPhase::Succeeded,
                    detail,
                    promoted_gguf: None,
                    is_rollback: false,
                })
            }
            Ok(crate::post_train::PostTrainOutcome::RejectedByGate { detail }) => {
                Some(PendingTransition {
                    claim_token,
                    phase: JobPhase::RejectedByGate,
                    detail,
                    promoted_gguf: None,
                    is_rollback: false,
                })
            }
            Ok(crate::post_train::PostTrainOutcome::Failed { detail }) => Some(PendingTransition {
                claim_token,
                phase: JobPhase::Failed,
                detail,
                promoted_gguf: None,
                is_rollback: false,
            }),
            Err(join_err) => Some(PendingTransition {
                claim_token,
                phase: JobPhase::Failed,
                detail: format!("post-train task panicked: {join_err}"),
                promoted_gguf: None,
                is_rollback: false,
            }),
        }
    }

    async fn wait_for_admitting_clear(&self, id: &JobId) {
        loop {
            let notified = self.finalizing_notify.notified();
            {
                let guard = self.inner.lock().await;
                if guard.admitting.as_ref() != Some(id) {
                    return;
                }
            }
            notified.await;
        }
    }

    pub(super) async fn wait_for_finalizing(&self, id: &JobId) {
        loop {
            let notified = self.finalizing_notify.notified();
            let (waiting_on_self, other_ids): (bool, Vec<JobId>) = {
                let guard = self.inner.lock().await;
                if guard.finalizing.is_empty() {
                    return;
                }
                if guard.finalizing.contains(id) {
                    (true, Vec::new())
                } else {
                    (false, guard.finalizing.iter().cloned().collect())
                }
            };
            if waiting_on_self {
                notified.await;
                continue;
            }
            let Ok(store) = self.open_store() else {
                return;
            };
            let all_settled_on_disk = tokio::task::spawn_blocking(move || {
                other_ids.into_iter().all(|fid| {
                    store.load(&fid).is_ok_and(|rec| {
                        rec.phase.is_terminal() || rec.phase == JobPhase::Preempted
                    })
                })
            })
            .await
            .unwrap_or(false);
            if !all_settled_on_disk {
                return;
            }
            notified.await;
        }
    }

    pub(super) async fn clear_finalizing(&self, id: &JobId) {
        {
            let mut guard = self.inner.lock().await;
            guard.finalizing.remove(id);
            guard.post_train_cancels.remove(id);
        }
        self.clear_active_progress(id);
        self.finalizing_notify.notify_waiters();
        self.status_notify.notify_waiters();
        self.schedule_auto_resume_if_idle().await;
    }

    pub(super) async fn clear_admitting(&self) {
        {
            let mut guard = self.inner.lock().await;
            guard.admitting = None;
            guard.cancel_admitting = false;
            guard.saw_started_during_admit = false;
        }
        self.finalizing_notify.notify_waiters();
        self.status_notify.notify_waiters();
        self.schedule_auto_resume_if_idle().await;
    }

    pub(super) async fn reap_finished_if_any(&self) {
        let finished = {
            let mut guard = self.inner.lock().await;
            Self::take_finished_locked(&mut guard)
        };
        if let Some(exited) = finished {
            self.finalize_exited_worker(exited).await;
        }
    }

    /// Wait until an active job exits and its final [`JobRecord`] transition is durably persisted.
    ///
    /// # Errors
    ///
    /// Returns [`SupervisorError`] if persisting or loading the completed job record fails.
    pub async fn wait_until_settled(&self, id: &JobId) -> Result<JobRecord, SupervisorError> {
        loop {
            self.reap_finished_if_any().await;
            self.reconcile_unreaped_if_exited().await;
            self.wait_for_finalizing(id).await;
            let (still_unreaped, pending) = {
                let guard = self.inner.lock().await;
                let unreaped_self = guard
                    .unreaped_worker
                    .as_ref()
                    .is_some_and(|u| &u.job_id == id);
                let still_active = guard.running.as_ref().is_some_and(|w| &w.job_id == id)
                    || guard.admitting.as_ref() == Some(id)
                    || guard.finalizing.contains(id);
                if unreaped_self {
                    (true, None)
                } else if still_active {
                    (false, None)
                } else {
                    (false, Some(guard.pending_completions.get(id).cloned()))
                }
            };
            if still_unreaped {
                return Err(SupervisorError::Busy {
                    detail: format!("{id} (worker termination unconfirmed; GPU slot held)"),
                });
            }
            match pending {
                None => tokio::time::sleep(Duration::from_millis(100)).await,
                Some(Some(pending_tx)) => {
                    match self.try_persist_pending(id.clone(), pending_tx).await {
                        Ok(rec) => {
                            let mut guard = self.inner.lock().await;
                            guard.pending_completions.remove(id);
                            return Ok(rec);
                        }
                        Err(JobError::InvalidTransition { .. }) => {
                            let mut guard = self.inner.lock().await;
                            guard.pending_completions.remove(id);
                            drop(guard);
                            let store = self.open_store()?;
                            return Ok(store.load(id)?);
                        }
                        Err(err) => return Err(SupervisorError::Job(err)),
                    }
                }
                Some(None) => {
                    let store = self.open_store()?;
                    return Ok(store.load(id)?);
                }
            }
        }
    }

    /// Preempt any running GPU trainer worker (or ephemeral `auto_serve` GGUF evaluator),
    /// reclaiming 100% of VRAM and CUDA context.
    pub async fn preempt_active(&self, reason: &str) -> Option<JobId> {
        self.preempt_active_filtered(None, reason, None).await
    }

    pub(super) async fn preempt_active_filtered(
        &self,
        expected_claim: Option<(&JobId, Option<&str>)>,
        reason: &str,
        wall_limit_secs: Option<u64>,
    ) -> Option<JobId> {
        self.reap_finished_if_any().await;
        let (worker_opt, auto_serve_preempted) = loop {
            let mut guard = self.inner.lock().await;
            if let Some(exited) = Self::take_finished_locked(&mut guard) {
                drop(guard);
                self.finalize_exited_worker(exited).await;
                if expected_claim.is_some() {
                    // The watched claim already exited; do not disturb post-train or another job.
                    return None;
                }
                // Re-check immediately so a newly-started `auto_serve` post-train pipeline is
                // also preempted instead of holding VRAM during incoming host inference.
                continue;
            }
            let running_matches = match (&guard.running, expected_claim) {
                (Some(w), Some((jid, tok))) => &w.job_id == jid && w.claim_token.as_deref() == tok,
                (Some(_), None) => true,
                (None, _) => false,
            };
            if running_matches && let Some(w) = guard.running.take() {
                guard.preemptions_total += 1;
                guard.auto_resume_deferred.remove(&w.job_id);
                guard.finalizing.insert(w.job_id.clone());
                break (Some(w), None);
            } else if expected_claim.is_none()
                && let Some((jid, ctrl)) = guard
                    .post_train_cancels
                    .iter()
                    .find(|(_, c)| c.auto_serve && !c.preempt_flag.load(Ordering::Relaxed))
                    .map(|(k, v)| (k.clone(), v.clone()))
            {
                guard.preemptions_total += 1;
                guard.auto_resume_deferred.remove(&jid);
                ctrl.preempt_flag.store(true, Ordering::SeqCst);
                ctrl.cancel_flag.store(true, Ordering::SeqCst);
                break (None, Some(jid));
            }
            break (None, None);
        };
        if let Some(jid) = auto_serve_preempted {
            self.wait_for_finalizing(&jid).await;
            self.status_notify.notify_waiters();
            return Some(jid);
        }
        let worker = worker_opt?;
        drop(worker.watchdog);
        let job_id = worker.job_id;
        let claim_token = worker.claim_token;
        let pid = worker.pid;
        let start_marker = worker.start_marker;
        let job_object = worker.job_object;
        let child = worker.child;
        let output_dir = worker.spec.output_dir;
        let (claim_elapsed, claim_peak_temp, claim_peak_power) = worker
            .telemetry
            .lock()
            .map_or((0.0, None, None), |t| t.snapshot());
        let reason_owned = reason.to_string();
        let sup = self.clone();
        let handle = tokio::spawn(async move {
            Self::reap_and_record_preempt(
                sup,
                job_id,
                claim_token,
                pid,
                start_marker,
                job_object,
                child,
                output_dir,
                (claim_elapsed, claim_peak_temp, claim_peak_power),
                reason_owned,
                wall_limit_secs,
            )
            .await
        });
        handle.await.ok()
    }

    #[expect(
        clippy::too_many_arguments,
        reason = "internal preemption finalizer owns worker process, telemetry snapshot, claim token, and wall-time context"
    )]
    async fn reap_and_record_preempt(
        sup: Self,
        job_id: JobId,
        claim_token: Option<String>,
        pid: Option<u32>,
        start_marker: Option<String>,
        job_object: Option<Arc<WorkerJobObject>>,
        child: Child,
        output_dir: PathBuf,
        telemetry: (f64, Option<u32>, Option<u64>),
        reason_owned: String,
        wall_limit_secs: Option<u64>,
    ) -> JobId {
        let reaped = if wall_limit_secs.is_some() {
            reap_process_group_graceful(pid, child, job_object.as_deref(), Duration::from_secs(5))
                .await
        } else {
            reap_process_group(pid, child, job_object.as_deref()).await
        };
        let jid_tel = job_id.clone();
        let (claim_elapsed, claim_peak_temp, claim_peak_power) = telemetry;
        let (has_ckpt, tel_err) = tokio::task::spawn_blocking(move || {
            let save_err = merge_and_save_cumulative_telemetry(
                &output_dir,
                &jid_tel,
                claim_elapsed,
                claim_peak_temp,
                claim_peak_power,
            )
            .err()
            .map(|(_, err)| err.to_string());
            (has_resumable_checkpoint(&output_dir), save_err)
        })
        .await
        .unwrap_or((false, Some("telemetry task join failed".to_string())));
        if let Some(ref err) = tel_err {
            tracing::error!(
                "failed persisting cumulative telemetry during preemption for {job_id}: {err}"
            );
        }
        let mut final_detail = if let Some(limit) = wall_limit_secs {
            if has_ckpt {
                format!("wall-time budget ({limit}s) reached; checkpoint available for resume")
            } else {
                format!(
                    "wall-time budget ({limit}s) reached (no checkpoint saved yet; next run will restart current stage)"
                )
            }
        } else {
            reason_owned
        };
        if let Some(ref err) = tel_err {
            use std::fmt::Write as _;
            let _ = write!(final_detail, " (telemetry persistence failed: {err})");
        }
        let preempt_tx = PendingTransition {
            claim_token,
            phase: JobPhase::Preempted,
            detail: final_detail,
            promoted_gguf: None,
            is_rollback: false,
        };
        if !reaped {
            tracing::error!(
                "worker process group for {} (pid={pid:?}) did not confirm exit during preemption; holding GPU slot",
                job_id
            );
            sup.record_unreaped_worker(
                job_id.clone(),
                pid,
                start_marker,
                job_object,
                Some(DeferredPostExit::Transition(preempt_tx)),
            )
            .await;
            sup.clear_finalizing(&job_id).await;
            return job_id;
        }
        sup.persist_pending(job_id.clone(), preempt_tx).await;
        sup.clear_finalizing(&job_id).await;
        job_id
    }

    async fn reap_worker_for_cancel(
        &self,
        id: &JobId,
        worker: RunningWorker,
    ) -> Result<(), SupervisorError> {
        drop(worker.watchdog);
        if reap_process_group(worker.pid, worker.child, worker.job_object.as_deref()).await {
            return Ok(());
        }
        self.record_unreaped_worker(
            worker.job_id,
            worker.pid,
            worker.start_marker,
            worker.job_object,
            None,
        )
        .await;
        Err(SupervisorError::Busy {
            detail: format!("{id} (worker termination unconfirmed; GPU slot held)"),
        })
    }

    async fn release_cancelling(&self, id: &JobId) {
        {
            let mut guard = self.inner.lock().await;
            if let Some(count) = guard.cancelling.get_mut(id) {
                if *count <= 1 {
                    guard.cancelling.remove(id);
                } else {
                    *count -= 1;
                }
            }
        }
        self.finalizing_notify.notify_waiters();
    }

    /// Cancel a planned or actively running job (`tasks/cancel` / `mesh-distill job cancel`).
    ///
    /// # Errors
    ///
    /// Returns [`SupervisorError`] if the job does not exist or is already terminal.
    pub async fn cancel(&self, id: &JobId) -> Result<JobRecord, SupervisorError> {
        self.reap_finished_if_any().await;
        let post_cancel_ctrl = {
            let mut guard = self.inner.lock().await;
            guard.auto_resume_deferred.remove(id);
            guard.post_train_cancels.get(id).cloned()
        };
        if let Some(ctrl) = post_cancel_ctrl {
            ctrl.cancel_flag.store(true, Ordering::SeqCst);
            if let Ok(store) = self.open_store() {
                let id_req = id.clone();
                let _ = tokio::task::spawn_blocking(move || {
                    store.request_cancel(
                        &id_req,
                        Some("cancellation requested by operator".to_string()),
                    )
                })
                .await;
            }
        }
        self.wait_for_finalizing(id).await;
        let (active_match, was_admitting) = loop {
            let mut guard = self.inner.lock().await;
            if let Some(exited) = Self::take_finished_locked(&mut guard) {
                if exited.job_id == *id
                    && let Some(ctrl) = &exited.post_train_ctrl
                {
                    ctrl.cancel_flag.store(true, Ordering::SeqCst);
                }
                let matched_id = exited.job_id == *id;
                drop(guard);
                if matched_id && let Ok(store) = self.open_store() {
                    let id_req = id.clone();
                    let _ = tokio::task::spawn_blocking(move || {
                        store.request_cancel(
                            &id_req,
                            Some("cancellation requested by operator".to_string()),
                        )
                    })
                    .await;
                }
                self.finalize_exited_worker(exited).await;
                self.wait_for_finalizing(id).await;
                continue;
            }
            *guard.cancelling.entry(id.clone()).or_insert(0) += 1;
            let admitting_self = guard.admitting.as_ref() == Some(id);
            if admitting_self {
                guard.cancel_admitting = true;
            }
            let active = if guard.running.as_ref().is_some_and(|w| &w.job_id == id) {
                guard.finalizing.insert(id.clone());
                guard.running.take()
            } else {
                None
            };
            drop(guard);
            if admitting_self {
                self.admit_interrupt_notify.notify_waiters();
            }
            break (active, admitting_self);
        };
        let had_active = active_match.is_some();
        let res = async {
            if was_admitting {
                self.wait_for_admitting_clear(id).await;
            }
            if let Some(worker) = active_match {
                self.reap_worker_for_cancel(id, worker).await?;
            }
            self.ensure_recorded_worker_terminated_for_cancel(id)
                .await?;
            let store = self.open_store()?;
            let id_cloned = id.clone();
            let rec = tokio::task::spawn_blocking(move || {
                store.transition(
                    &id_cloned,
                    JobPhase::Cancelled,
                    Some("cancelled by operator".to_string()),
                )
            })
            .await
            .map_err(|err| {
                SupervisorError::Job(JobError::Io {
                    path: id.to_string(),
                    source: std::io::Error::other(err.to_string()),
                })
            })??;
            Ok(rec)
        }
        .await;
        if had_active {
            self.clear_finalizing(id).await;
        }
        self.release_cancelling(id).await;
        res
    }

    /// Reap any active worker and wait for all in-flight admissions and finalizations to settle.
    pub async fn shutdown(&self) {
        {
            let mut guard = self.inner.lock().await;
            guard.shutting_down = true;
            guard.auto_resume_generation = guard.auto_resume_generation.wrapping_add(1);
            for ctrl in guard.post_train_cancels.values() {
                ctrl.cancel_flag.store(true, Ordering::SeqCst);
            }
        }
        self.admit_interrupt_notify.notify_waiters();
        let _ = self.preempt_active("plugin shutting down").await;
        loop {
            let notified = self.finalizing_notify.notified();
            {
                let guard = self.inner.lock().await;
                if guard.finalizing.is_empty()
                    && guard.running.is_none()
                    && guard.admitting.is_none()
                {
                    break;
                }
            }
            notified.await;
        }
        self.drain_unreaped_for_shutdown().await;
        // Re-wait for any deferred post-training continuation started while draining unreaped workers.
        loop {
            let notified = self.finalizing_notify.notified();
            {
                let guard = self.inner.lock().await;
                if guard.finalizing.is_empty() && guard.running.is_none() {
                    break;
                }
            }
            notified.await;
        }
    }
}
