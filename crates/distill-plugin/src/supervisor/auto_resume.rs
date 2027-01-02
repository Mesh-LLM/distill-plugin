//! Idle-GPU auto-resume scheduler, worker stdout progress reader, and exit watcher tasks.

use std::collections::BTreeMap;
use std::path::PathBuf;
use std::time::{Duration, Instant, SystemTime, UNIX_EPOCH};

use distill_core::{
    DraftRecovery, JobError, JobId, JobPhase, JobProgress, JobRecord, JobStore, PrepareOptions,
    VerificationMode, builtin_profile_config,
};
use tokio::io::{AsyncBufReadExt, AsyncReadExt, BufReader};
use tokio::process::ChildStdout;

use crate::distill_flow::{
    DistillExecMode, DistillOptions, DistillRunMode, DistillSource, DistillStatus,
    run_distill_async,
};
use crate::hw_probe::resolve_profile_config_with_python;
use crate::post_train::PostTrainOptions;
use crate::worker_log::parse_worker_progress_line;
use crate::worker_proc::is_recorded_worker_live;

use super::TrainerSupervisor;
use super::types::{ActiveProgressState, ObservationFreshness, PreemptPolicy, SupervisorError};

const DEFAULT_AUTO_DISTILL_IDLE_WAIT: Duration = Duration::from_secs(60);

impl TrainerSupervisor {
    pub(super) async fn schedule_auto_resume_if_idle(&self) {
        let scheduled = {
            let mut guard = self.inner.lock().await;
            let observation_ready = guard.freshness != ObservationFreshness::AwaitingSnapshot
                || guard.preempt_policy == PreemptPolicy::AllowConcurrent;
            let effective_delay = guard.auto_resume_cooldown.or_else(|| {
                guard
                    .auto_distill
                    .enabled
                    .then_some(DEFAULT_AUTO_DISTILL_IDLE_WAIT)
            });
            match effective_delay {
                Some(delay)
                    if !guard.shutting_down
                        && observation_ready
                        && guard.active_inferences.is_empty()
                        && guard.running.is_none()
                        && guard.admitting.is_none()
                        && guard.finalizing.is_empty() =>
                {
                    let next_gen = guard.auto_resume_generation.wrapping_add(1);
                    guard.auto_resume_generation = next_gen;
                    Some((delay, next_gen))
                }
                _ => None,
            }
        };
        if let Some((delay, expected_gen)) = scheduled {
            Self::spawn_auto_resume_timer(self.clone(), delay, expected_gen);
        }
    }

    fn spawn_auto_resume_timer(sup: Self, delay: Duration, expected_gen: u64) {
        tokio::spawn(async move {
            tokio::time::sleep(delay).await;
            sup.try_auto_resume_generation(expected_gen).await;
        });
    }

    pub(super) fn set_active_progress(
        &self,
        job_id: &JobId,
        phase: JobPhase,
        progress: Option<JobProgress>,
    ) {
        if let Ok(mut slot) = self.active_progress.write() {
            *slot = Some(ActiveProgressState {
                job_id: job_id.clone(),
                phase,
                progress,
            });
        }
        self.status_notify.notify_waiters();
    }

    pub(super) fn clear_active_progress(&self, job_id: &JobId) {
        if let Ok(mut slot) = self.active_progress.write()
            && slot.as_ref().is_some_and(|s| &s.job_id == job_id)
        {
            *slot = None;
        }
    }

    pub(super) fn spawn_worker_progress_reader(
        sup: Self,
        job_id: JobId,
        claim_token: Option<String>,
        stdout: ChildStdout,
    ) {
        tokio::spawn(async move {
            let mut reader = BufReader::new(stdout);
            let mut buf = Vec::with_capacity(512);
            let mut last_stage = String::new();
            let mut last_persisted = Instant::now()
                .checked_sub(Duration::from_secs(2))
                .unwrap_or_else(Instant::now);
            loop {
                buf.clear();
                let read_res = (&mut reader).take(8192).read_until(b'\n', &mut buf).await;
                let Ok(n) = read_res else {
                    break;
                };
                if n == 0 {
                    break;
                }
                // If a line exceeded 8 KiB without newline, drain in constant memory until newline or EOF.
                if !buf.ends_with(b"\n") {
                    loop {
                        let Ok(chunk) = reader.fill_buf().await else {
                            return;
                        };
                        if chunk.is_empty() {
                            return;
                        }
                        if let Some(pos) = chunk.iter().position(|&b| b == b'\n') {
                            reader.consume(pos + 1);
                            break;
                        }
                        let len = chunk.len();
                        reader.consume(len);
                    }
                }
                let line = String::from_utf8_lossy(&buf);
                let Some(progress) = parse_worker_progress_line(&line) else {
                    continue;
                };
                {
                    let guard = sup.inner.lock().await;
                    let still_same_claim = guard
                        .running
                        .as_ref()
                        .is_some_and(|w| w.job_id == job_id && w.claim_token == claim_token);
                    if still_same_claim {
                        let was_dpo = sup.active_progress.read().ok().and_then(|slot| {
                            slot.as_ref()
                                .filter(|s| s.job_id == job_id)
                                .map(|s| s.phase)
                        }) == Some(JobPhase::RunningDpo);
                        let phase = if was_dpo || progress.stage.eq_ignore_ascii_case("dpo") {
                            JobPhase::RunningDpo
                        } else {
                            JobPhase::RunningSft
                        };
                        sup.set_active_progress(&job_id, phase, Some(progress.clone()));
                    }
                }
                let stage_changed = progress.stage != last_stage;
                if stage_changed || last_persisted.elapsed() >= Duration::from_secs(1) {
                    last_stage.clone_from(&progress.stage);
                    last_persisted = Instant::now();
                    if let (Some(tok), Ok(store)) = (claim_token.clone(), sup.open_store()) {
                        let id_copy = job_id.clone();
                        let prog_copy = progress;
                        let _ = tokio::task::spawn_blocking(move || {
                            store.update_progress_for_claim_in_phases(
                                &id_copy,
                                &tok,
                                &[JobPhase::RunningSft, JobPhase::RunningDpo],
                                prog_copy,
                            )
                        })
                        .await;
                    }
                }
            }
        });
    }

    pub(super) fn spawn_worker_exit_watcher(sup: Self, job_id: JobId) {
        tokio::spawn(async move {
            loop {
                tokio::time::sleep(Duration::from_millis(75)).await;
                sup.reap_finished_if_any().await;
                let still_running = {
                    let guard = sup.inner.lock().await;
                    !guard.shutting_down
                        && guard.running.as_ref().is_some_and(|w| w.job_id == job_id)
                };
                if !still_running {
                    return;
                }
            }
        });
    }

    async fn load_auto_resume_candidates(
        store: &JobStore,
        deferred_snapshot: &BTreeMap<JobId, u64>,
        supervisor_max_wall: Option<u64>,
    ) -> Option<Vec<JobRecord>> {
        let store_for_list = store.clone();
        let mut records = tokio::task::spawn_blocking(move || store_for_list.list())
            .await
            .ok()?
            .ok()?;
        Self::reconcile_abandoned_cancels(store, &records).await;
        records.retain(|r| {
            if deferred_snapshot.get(&r.id) == Some(&r.updated_at_unix_secs) {
                return false;
            }
            if r.phase == JobPhase::Preempted
                && Self::wall_budget_exhausted_elapsed(r, supervisor_max_wall).is_some()
            {
                return false;
            }
            r.phase == JobPhase::Preempted
                || (matches!(r.phase, JobPhase::ExportingGguf | JobPhase::EvaluatingGate)
                    && !r.cancel_requested
                    && !is_recorded_worker_live(r.worker_pgid, r.worker_start_marker.as_deref())
                    && !is_recorded_worker_live(r.owner_pid, r.owner_start_marker.as_deref()))
        });
        records.sort_by(|a, b| {
            a.created_at_unix_secs
                .cmp(&b.created_at_unix_secs)
                .then_with(|| a.id.cmp(&b.id))
        });
        Some(records)
    }

    async fn try_auto_resume_generation(&self, expected_gen: u64) {
        self.reconcile_unreaped_if_exited().await;
        let (deferred_snapshot, supervisor_max_wall, should_resume, should_auto_distill) = {
            let guard = self.inner.lock().await;
            let observation_ready = guard.freshness != ObservationFreshness::AwaitingSnapshot
                || guard.preempt_policy == PreemptPolicy::AllowConcurrent;
            let idle_eligible = !guard.shutting_down
                && guard.auto_resume_generation == expected_gen
                && (guard.auto_resume_cooldown.is_some() || guard.auto_distill.enabled)
                && observation_ready
                && guard.active_inferences.is_empty()
                && guard.running.is_none()
                && guard.unreaped_worker.is_none()
                && guard.admitting.is_none()
                && guard.finalizing.is_empty();
            if !idle_eligible {
                return;
            }
            (
                guard.auto_resume_deferred.clone(),
                guard.max_wall_secs,
                guard.auto_resume_cooldown.is_some(),
                guard.auto_distill.enabled,
            )
        };
        let Ok(store) = self.open_store() else {
            return;
        };
        if should_resume
            && let Some(records) =
                Self::load_auto_resume_candidates(&store, &deferred_snapshot, supervisor_max_wall)
                    .await
        {
            let mut active_gen = expected_gen;
            for rec in records {
                match self.start_job_internal(&rec.id, Some(active_gen)).await {
                    Ok(_) => return,
                    Err(
                        SupervisorError::ThermalThrottled { .. }
                        | SupervisorError::PowerBudgetExceeded { .. },
                    ) => {
                        tracing::info!(
                            "deferring auto-resume of {} due to host-wide resource guardrail",
                            rec.id
                        );
                        // `enforce_resource_guardrails` already released admission and rescheduled auto-resume.
                        return;
                    }
                    Err(
                        SupervisorError::InsufficientDisk { .. }
                        | SupervisorError::WallTimeExhausted { .. }
                        | SupervisorError::Job(JobError::OutputDirBusy { .. }),
                    ) => {
                        tracing::info!(
                            "skipping auto-resume of {} due to per-job guardrail/output-dir conflict; trying remaining candidates",
                            rec.id
                        );
                        let Some(next_gen) = self.current_auto_resume_gen().await else {
                            return;
                        };
                        active_gen = next_gen;
                    }
                    Err(
                        SupervisorError::InvalidStartPhase { .. }
                        | SupervisorError::Job(JobError::NotFound(_)),
                    ) => {}
                    Err(
                        SupervisorError::WorkerSpawn { .. }
                        | SupervisorError::Json(_)
                        | SupervisorError::Job(
                            JobError::InvalidSpec(_)
                            | JobError::MismatchedId { .. }
                            | JobError::RecordJson { .. },
                        ),
                    ) => {
                        tracing::warn!("deferring failed auto-resume candidate {}", rec.id);
                        let Some(next_gen) = self.defer_auto_resume_candidate(&store, &rec).await
                        else {
                            return;
                        };
                        active_gen = next_gen;
                    }
                    Err(err) => {
                        tracing::debug!("auto-resume stopped on {}: {err}", rec.id);
                        return;
                    }
                }
            }
        }
        if should_auto_distill {
            self.try_auto_distill_once().await;
        }
    }

    fn build_auto_distill_options(
        &self,
        capture_path: PathBuf,
        profile_id: &str,
        min_examples: usize,
    ) -> DistillOptions {
        let jobs_dir = self.jobs_dir();
        let worker_py = self.worker_python();
        let profile = resolve_profile_config_with_python(&jobs_dir, Some(&worker_py), profile_id)
            .ok()
            .unwrap_or_else(|| builtin_profile_config(distill_core::DistillProfile::Edge));
        let work_dir = jobs_dir
            .parent()
            .filter(|p| !p.as_os_str().is_empty())
            .map_or_else(|| jobs_dir.join("auto-distill"), |p| p.join("auto-distill"));
        DistillOptions {
            captures: vec![capture_path],
            source: DistillSource::OpenTraffic {
                holdout_tasks: None,
            },
            prepare: PrepareOptions {
                min_drafts: 2,
                verification: VerificationMode::RequireScore { min_score: 100 },
                draft_recovery: if profile.recover_verified_drafts {
                    DraftRecovery::RecoverVerified
                } else {
                    DraftRecovery::Disabled
                },
                secret_policy: profile.secret_policy,
                redact_emails: false,
            },
            work_dir,
            base_model: profile.base_model,
            base_model_revision: None,
            recipe: Some(profile.recipe),
            min_examples,
            max_seq_len: profile.max_seq_len,
            lora_r: profile.lora_r,
            lora_alpha: profile.lora_alpha,
            checkpoint_interval_steps: Some(profile.checkpoint_interval_steps),
            max_wall_secs: Some(profile.max_wall_secs),
            quant_type: Some(profile.quant_type),
            license: None,
            packing: profile.packing,
            use_liger_kernel: profile.use_liger_kernel,
            allow_cpu_fallback: profile.allow_cpu_fallback,
            post_train: PostTrainOptions {
                export_gguf: profile.export_gguf,
                ..PostTrainOptions::default()
            },
            run_mode: DistillRunMode::Execute,
        }
    }

    async fn try_auto_distill_once(&self) {
        let now_secs = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .map_or(0, |d| d.as_secs());
        let (capture_path, min_examples, profile_id, last_stamp) = {
            let mut guard = self.inner.lock().await;
            if !guard.auto_distill.enabled
                || guard.auto_distill.in_flight
                || guard.shutting_down
                || !guard.active_inferences.is_empty()
                || guard.running.is_some()
                || guard.admitting.is_some()
                || !guard.finalizing.is_empty()
            {
                return;
            }
            if let Some(last) = guard.auto_distill.last_attempt_unix_secs
                && now_secs.saturating_sub(last) < guard.auto_distill.cooldown_secs
            {
                return;
            }
            let cap = guard.auto_distill.capture_path.clone().or_else(|| {
                std::env::var("MESH_MOA_CAPTURE_PATH")
                    .ok()
                    .map(|s| s.trim().to_string())
                    .filter(|s| !s.is_empty())
                    .map(PathBuf::from)
            });
            let Some(capture_path) = cap else {
                guard.auto_distill.last_status =
                    Some("skipped: no capture path configured".to_string());
                return;
            };
            guard.auto_distill.in_flight = true;
            (
                capture_path,
                guard.auto_distill.min_examples,
                guard.auto_distill.profile.clone(),
                guard.auto_distill.last_capture_stamp,
            )
        };

        let stamp = match std::fs::metadata(&capture_path) {
            Ok(meta) if meta.is_file() => {
                let mtime = meta
                    .modified()
                    .ok()
                    .and_then(|t| t.duration_since(UNIX_EPOCH).ok())
                    .map_or(0, |d| d.as_secs());
                (meta.len(), mtime)
            }
            _ => {
                let mut guard = self.inner.lock().await;
                guard.auto_distill.in_flight = false;
                guard.auto_distill.last_attempt_unix_secs = Some(now_secs);
                guard.auto_distill.last_status = Some(format!(
                    "waiting: capture file not found ({})",
                    capture_path.display()
                ));
                return;
            }
        };
        if last_stamp == Some(stamp) {
            let mut guard = self.inner.lock().await;
            guard.auto_distill.in_flight = false;
            guard.auto_distill.last_status = Some("idle: no new capture turns".to_string());
            return;
        }

        let opts = self.build_auto_distill_options(capture_path, &profile_id, min_examples);
        let outcome = run_distill_async(opts, self.clone(), DistillExecMode::StartDetached).await;
        let mut guard = self.inner.lock().await;
        guard.auto_distill.in_flight = false;
        guard.auto_distill.last_attempt_unix_secs = Some(now_secs);
        guard.auto_distill.last_capture_stamp = Some(stamp);
        guard.auto_distill.last_status = Some(match outcome {
            Ok(report) if report.status == DistillStatus::Started => {
                let jid = report
                    .job
                    .as_ref()
                    .map_or_else(|| "job".to_string(), |j| j.id.to_string());
                format!("started {jid}")
            }
            Ok(report) => format!(
                "{:?} ({}/{} verified)",
                report.status, report.prepare_stats.kept_examples, report.min_examples
            ),
            Err(err) => format!("error: {err}"),
        });
        drop(guard);
        self.status_notify.notify_waiters();
    }

    async fn defer_auto_resume_candidate(&self, store: &JobStore, rec: &JobRecord) -> Option<u64> {
        let id_reload = rec.id.clone();
        let st_reload = store.clone();
        let stamp = tokio::task::spawn_blocking(move || {
            st_reload.load(&id_reload).map(|r| r.updated_at_unix_secs)
        })
        .await
        .ok()
        .and_then(Result::ok)
        .unwrap_or(rec.updated_at_unix_secs);
        let mut guard = self.inner.lock().await;
        guard.auto_resume_deferred.insert(rec.id.clone(), stamp);
        drop(guard);
        self.current_auto_resume_gen().await
    }

    async fn current_auto_resume_gen(&self) -> Option<u64> {
        let guard = self.inner.lock().await;
        let obs_ok = guard.freshness != ObservationFreshness::AwaitingSnapshot
            || guard.preempt_policy == PreemptPolicy::AllowConcurrent;
        (!guard.shutting_down
            && guard.auto_resume_cooldown.is_some()
            && obs_ok
            && guard.active_inferences.is_empty()
            && guard.running.is_none()
            && guard.admitting.is_none()
            && guard.finalizing.is_empty())
        .then_some(guard.auto_resume_generation)
    }
}
