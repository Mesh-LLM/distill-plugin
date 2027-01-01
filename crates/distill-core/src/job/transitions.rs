//! Claim leases, phase transitions, promotion commits, progress updates, and crash reconciliation on [`JobStore`].

use std::path::{Component, Path, PathBuf};

use uuid::Uuid;

use super::spec::{JobProgress, JobRecord};
use super::store::{JobStore, now_unix_secs};
use super::types::{JobError, JobId, JobPhase};

fn normalize_output_dir(path: &Path) -> PathBuf {
    let joined = if path.is_absolute() {
        path.to_path_buf()
    } else if let Ok(cwd) = std::env::current_dir() {
        cwd.join(path)
    } else {
        path.to_path_buf()
    };
    let mut resolved = PathBuf::new();
    for comp in joined.components() {
        match comp {
            Component::Prefix(prefix) => resolved.push(prefix.as_os_str()),
            Component::RootDir => resolved.push(comp.as_os_str()),
            Component::CurDir => {}
            Component::ParentDir => {
                if resolved.exists() {
                    resolved = std::fs::canonicalize(&resolved).unwrap_or(resolved);
                }
                if !resolved.pop() {
                    resolved.push(comp.as_os_str());
                }
            }
            Component::Normal(part) => {
                resolved.push(part);
                if resolved.exists() {
                    resolved = std::fs::canonicalize(&resolved).unwrap_or(resolved);
                }
            }
        }
    }
    resolved
}

impl JobStore {
    /// Transition `id` to `next` phase with an optional detail note, persisting atomically.
    ///
    /// # Errors
    ///
    /// Returns [`JobError::InvalidTransition`] if attempting to move out of a terminal state.
    ///
    /// # Panics
    ///
    /// Panics if the internal write mutex was poisoned by a panic in another thread.
    pub fn transition(
        &self,
        id: &JobId,
        next: JobPhase,
        detail: Option<String>,
    ) -> Result<JobRecord, JobError> {
        self.transition_for_claim(id, None, next, detail)
    }

    /// Transition `id` to `next` conditionally on `claim_token` matching when provided.
    ///
    /// If `cancel_requested` was set by a cross-process CLI cancellation, non-terminal or `Failed`
    /// worker exit transitions coerce to [`JobPhase::Cancelled`] so operator intent wins.
    ///
    /// # Errors
    ///
    /// Returns [`JobError::InvalidTransition`] if the record moved to a different claim or terminal state.
    ///
    /// # Panics
    ///
    /// Panics if the internal write mutex was poisoned by a panic in another thread.
    pub fn transition_for_claim(
        &self,
        id: &JobId,
        claim_token: Option<&str>,
        next: JobPhase,
        detail: Option<String>,
    ) -> Result<JobRecord, JobError> {
        let _locks = self.acquire_locks()?;
        let mut record = self.load(id)?;
        if let Some(expected_tok) = claim_token
            && record.claim_token.as_deref() != Some(expected_tok)
        {
            if record.phase.is_terminal() {
                return Ok(record);
            }
            return Err(JobError::InvalidTransition {
                id: id.clone(),
                from: record.phase,
                to: next,
            });
        }
        let (effective_next, effective_detail) =
            if record.cancel_requested && (next == JobPhase::Failed || !next.is_terminal()) {
                (JobPhase::Cancelled, Some("cancelled via CLI".to_string()))
            } else {
                (next, detail)
            };
        if record.phase.is_terminal() && record.phase != effective_next {
            return Err(JobError::InvalidTransition {
                id: id.clone(),
                from: record.phase,
                to: effective_next,
            });
        }
        if !effective_next.is_terminal() {
            record.spec.validate()?;
        }
        if effective_next == JobPhase::Preempted && record.phase != JobPhase::Preempted {
            record.preempt_count = record.preempt_count.saturating_add(1);
        }
        if !matches!(effective_next, JobPhase::RunningSft | JobPhase::RunningDpo) {
            record.worker_pgid = None;
            record.worker_start_marker = None;
        }
        if !effective_next.is_running() {
            record.owner_pid = None;
            record.owner_start_marker = None;
            record.claim_token = None;
            record.claim_previous_phase = None;
            record.cancel_requested = false;
        }
        record.phase = effective_next;
        record.updated_at_unix_secs = now_unix_secs();
        record.last_detail = effective_detail;
        self.write_record_atomic(&record)?;
        Ok(record)
    }

    /// Complete a job in [`JobPhase::Succeeded`] while recording its atomically promoted GGUF path.
    ///
    /// # Errors
    ///
    /// Returns [`JobError`] if `claim_token` was superseded, cancelled, or persistence fails.
    ///
    /// # Panics
    ///
    /// Panics if the internal write mutex was poisoned by a panic in another thread.
    pub fn complete_with_promoted_gguf(
        &self,
        id: &JobId,
        claim_token: Option<&str>,
        promoted_gguf: PathBuf,
        detail: String,
    ) -> Result<JobRecord, JobError> {
        let _locks = self.acquire_locks()?;
        let mut record = self.load(id)?;
        if let Some(expected_tok) = claim_token
            && record.claim_token.as_deref() != Some(expected_tok)
        {
            if record.phase == JobPhase::Succeeded
                && record.promoted_gguf_path.as_deref() == Some(promoted_gguf.as_path())
            {
                return Ok(record);
            }
            return Err(JobError::InvalidTransition {
                id: id.clone(),
                from: record.phase,
                to: JobPhase::Succeeded,
            });
        }
        if record.cancel_requested {
            if !record.phase.is_terminal() {
                record.worker_pgid = None;
                record.worker_start_marker = None;
                record.owner_pid = None;
                record.owner_start_marker = None;
                record.claim_token = None;
                record.claim_previous_phase = None;
                record.cancel_requested = false;
                record.phase = JobPhase::Cancelled;
                record.updated_at_unix_secs = now_unix_secs();
                record.last_detail = Some("cancelled before slot promotion".to_string());
                self.write_record_atomic(&record)?;
            }
            return Err(JobError::InvalidTransition {
                id: id.clone(),
                from: record.phase,
                to: JobPhase::Succeeded,
            });
        }
        if record.phase.is_terminal() && record.phase != JobPhase::Succeeded {
            return Err(JobError::InvalidTransition {
                id: id.clone(),
                from: record.phase,
                to: JobPhase::Succeeded,
            });
        }
        record.worker_pgid = None;
        record.worker_start_marker = None;
        record.owner_pid = None;
        record.owner_start_marker = None;
        record.claim_token = None;
        record.claim_previous_phase = None;
        record.cancel_requested = false;
        record.promoted_gguf_path = Some(promoted_gguf);
        record.phase = JobPhase::Succeeded;
        record.updated_at_unix_secs = now_unix_secs();
        record.last_detail = Some(detail);
        self.write_record_atomic(&record)?;
        Ok(record)
    }

    /// Execute `promote_fn` and persist [`JobPhase::Succeeded`] atomically under the [`JobStore`] lock
    /// so cross-process or IPC cancellation cannot interleave with `active.json` slot updates.
    ///
    /// # Errors
    ///
    /// Returns [`JobError::InvalidTransition`] without invoking `promote_fn` if `claim_token` was
    /// revoked or `cancel_requested` was recorded first.
    ///
    /// # Panics
    ///
    /// Panics if the internal write mutex was poisoned by a panic in another thread.
    pub fn commit_promotion_for_claim<F, E>(
        &self,
        id: &JobId,
        claim_token: &str,
        detail: String,
        promote_fn: F,
    ) -> Result<Result<JobRecord, E>, JobError>
    where
        F: FnOnce() -> Result<PathBuf, E>,
    {
        let _locks = self.acquire_locks()?;
        let mut record = self.load(id)?;
        if record.cancel_requested {
            if !record.phase.is_terminal() {
                record.worker_pgid = None;
                record.worker_start_marker = None;
                record.owner_pid = None;
                record.owner_start_marker = None;
                record.claim_token = None;
                record.claim_previous_phase = None;
                record.cancel_requested = false;
                record.phase = JobPhase::Cancelled;
                record.updated_at_unix_secs = now_unix_secs();
                record.last_detail = Some("cancelled before slot promotion".to_string());
                self.write_record_atomic(&record)?;
            }
            return Err(JobError::InvalidTransition {
                id: id.clone(),
                from: record.phase,
                to: JobPhase::Succeeded,
            });
        }
        if record.claim_token.as_deref() != Some(claim_token)
            || record.phase != JobPhase::EvaluatingGate
        {
            return Err(JobError::InvalidTransition {
                id: id.clone(),
                from: record.phase,
                to: JobPhase::Succeeded,
            });
        }
        let promoted_gguf = match promote_fn() {
            Ok(path) => path,
            Err(err) => return Ok(Err(err)),
        };
        record.worker_pgid = None;
        record.worker_start_marker = None;
        record.owner_pid = None;
        record.owner_start_marker = None;
        record.claim_token = None;
        record.claim_previous_phase = None;
        record.cancel_requested = false;
        record.promoted_gguf_path = Some(promoted_gguf);
        record.phase = JobPhase::Succeeded;
        record.updated_at_unix_secs = now_unix_secs();
        record.last_detail = Some(detail);
        self.write_record_atomic(&record)?;
        Ok(Ok(record))
    }

    /// Reconcile an abandoned [`JobPhase::ExportingGguf`] or [`JobPhase::EvaluatingGate`] record to
    /// [`JobPhase::Succeeded`] after restart when a claim-bound receipt or attributed slot pointer
    /// proves that `expected_claim_token` committed the promotion before the previous process exited.
    ///
    /// # Errors
    ///
    /// Returns [`JobError`] if loading or persisting fails.
    ///
    /// # Panics
    ///
    /// Panics if the internal write mutex was poisoned by a panic in another thread.
    pub fn reconcile_promoted_for_abandoned_gate(
        &self,
        id: &JobId,
        expected_claim_token: &str,
        promoted_gguf: PathBuf,
        detail: String,
    ) -> Result<Option<JobRecord>, JobError> {
        let _locks = self.acquire_locks()?;
        let mut record = self.load(id)?;
        if !matches!(
            record.phase,
            JobPhase::ExportingGguf | JobPhase::EvaluatingGate
        ) || record.cancel_requested
            || expected_claim_token.is_empty()
            || record.claim_token.as_deref() != Some(expected_claim_token)
        {
            return Ok(None);
        }
        record.worker_pgid = None;
        record.worker_start_marker = None;
        record.owner_pid = None;
        record.owner_start_marker = None;
        record.claim_token = None;
        record.claim_previous_phase = None;
        record.cancel_requested = false;
        record.promoted_gguf_path = Some(promoted_gguf);
        record.phase = JobPhase::Succeeded;
        record.updated_at_unix_secs = now_unix_secs();
        record.last_detail = Some(detail);
        self.write_record_atomic(&record)?;
        Ok(Some(record))
    }

    /// Finalize an abandoned running record whose cancellation was requested (`cancel_requested == true`)
    /// once both its recorded worker process group and owning supervisor process are dead.
    ///
    /// # Errors
    ///
    /// Returns [`JobError`] if loading or persisting fails.
    ///
    /// # Panics
    ///
    /// Panics if the internal write mutex was poisoned by a panic in another thread.
    pub fn reconcile_abandoned_cancel_with_liveness<F>(
        &self,
        id: &JobId,
        detail: String,
        mut is_process_live: F,
    ) -> Result<Option<JobRecord>, JobError>
    where
        F: FnMut(Option<u32>, Option<&str>) -> bool,
    {
        let _locks = self.acquire_locks()?;
        let mut record = self.load(id)?;
        if !record.phase.is_running()
            || !record.cancel_requested
            || is_process_live(record.worker_pgid, record.worker_start_marker.as_deref())
            || is_process_live(record.owner_pid, record.owner_start_marker.as_deref())
        {
            return Ok(None);
        }
        record.worker_pgid = None;
        record.worker_start_marker = None;
        record.owner_pid = None;
        record.owner_start_marker = None;
        record.claim_token = None;
        record.claim_previous_phase = None;
        record.cancel_requested = false;
        record.phase = JobPhase::Cancelled;
        record.updated_at_unix_secs = now_unix_secs();
        record.last_detail = Some(detail);
        self.write_record_atomic(&record)?;
        Ok(Some(record))
    }

    /// Exclusively claim a `Planned` or `Preempted` job across processes and persist `RunningSft`
    /// before launching its isolated worker. Returns `(updated_record, previous_phase)`.
    ///
    /// # Errors
    ///
    /// Returns [`JobError::NotStartable`] if the job is already running or terminal.
    ///
    /// # Panics
    ///
    /// Panics if the internal write mutex was poisoned by a panic in another thread.
    pub fn claim_for_run(
        &self,
        id: &JobId,
        detail: Option<String>,
    ) -> Result<(JobRecord, JobPhase), JobError> {
        self.claim_for_run_with_liveness(id, detail, |_, _| true)
    }

    /// Exclusively claim a startable job, or recover an abandoned `RunningSft` claim when
    /// `is_worker_live(worker_pgid, worker_start_marker)` reports no live worker process.
    ///
    /// # Errors
    ///
    /// Returns [`JobError::NotStartable`] if an active worker still owns the job or it is terminal.
    ///
    /// # Panics
    ///
    /// Panics if the internal write mutex was poisoned by a panic in another thread.
    pub fn claim_for_run_with_liveness<F>(
        &self,
        id: &JobId,
        detail: Option<String>,
        mut is_worker_live: F,
    ) -> Result<(JobRecord, JobPhase), JobError>
    where
        F: FnMut(Option<u32>, Option<&str>) -> bool,
    {
        let _locks = self.acquire_locks()?;
        let original = self.load(id)?;
        let prev = if matches!(original.phase, JobPhase::Planned | JobPhase::Preempted) {
            original.phase
        } else if original.phase.is_running()
            && !original.cancel_requested
            && !is_worker_live(
                original.worker_pgid,
                original.worker_start_marker.as_deref(),
            )
            && !is_worker_live(original.owner_pid, original.owner_start_marker.as_deref())
        {
            original.claim_previous_phase.unwrap_or(JobPhase::Planned)
        } else {
            return Err(JobError::NotStartable {
                id: id.clone(),
                phase: original.phase,
            });
        };
        original.spec.validate()?;
        let target_out = normalize_output_dir(&original.spec.output_dir);
        for other in self.list()? {
            if other.id != original.id
                && (other.phase == JobPhase::Preempted || other.phase.is_running())
                && normalize_output_dir(&other.spec.output_dir) == target_out
            {
                return Err(JobError::OutputDirBusy {
                    id: original.id,
                    other_id: other.id,
                    other_phase: other.phase,
                    path: original.spec.output_dir.display().to_string(),
                });
            }
        }
        let mut record = original.clone();
        record.phase = JobPhase::RunningSft;
        record.worker_pgid = None;
        record.worker_start_marker = None;
        record.owner_pid = None;
        record.owner_start_marker = None;
        record.claim_token = Some(Uuid::new_v4().to_string());
        record.claim_previous_phase = Some(prev);
        record.cancel_requested = false;
        record.progress = None;
        record.updated_at_unix_secs = now_unix_secs();
        record.last_detail = detail;
        if let Err(err) = self.write_record_atomic(&record) {
            if err.is_committed() {
                let _ = self.write_record_atomic(&original);
            }
            return Err(err);
        }
        Ok((record, prev))
    }

    /// Record the spawned worker process-group ID on an active `RunningSft` job.
    ///
    /// # Errors
    ///
    /// Returns [`JobError`] if loading or persisting fails.
    ///
    /// # Panics
    ///
    /// Panics if the internal write mutex was poisoned by a panic in another thread.
    pub fn set_worker_pgid(&self, id: &JobId, pgid: Option<u32>) -> Result<JobRecord, JobError> {
        let _locks = self.acquire_locks()?;
        let mut record = self.load(id)?;
        if matches!(record.phase, JobPhase::RunningSft | JobPhase::RunningDpo)
            && !record.cancel_requested
        {
            record.worker_pgid = pgid;
            record.updated_at_unix_secs = now_unix_secs();
            self.write_record_atomic(&record)?;
        }
        Ok(record)
    }

    /// Conditionally register a spawned worker `(pgid, start_marker)` only if `claim_token` is still
    /// authoritative and no cross-process cancellation has been requested.
    ///
    /// # Errors
    ///
    /// Returns [`JobError::NotStartable`] if the claim was cancelled or superseded.
    ///
    /// # Panics
    ///
    /// Panics if the internal write mutex was poisoned by a panic in another thread.
    pub fn register_worker_for_claim(
        &self,
        id: &JobId,
        claim_token: &str,
        pgid: Option<u32>,
        start_marker: Option<String>,
    ) -> Result<JobRecord, JobError> {
        let _locks = self.acquire_locks()?;
        let mut record = self.load(id)?;
        if !matches!(
            record.phase,
            JobPhase::RunningSft | JobPhase::EvaluatingGate
        ) || record.cancel_requested
            || record.claim_token.as_deref() != Some(claim_token)
        {
            let effective_phase = if record.cancel_requested {
                JobPhase::Cancelled
            } else {
                record.phase
            };
            return Err(JobError::NotStartable {
                id: id.clone(),
                phase: effective_phase,
            });
        }
        record.worker_pgid = pgid;
        record.worker_start_marker = start_marker;
        record.updated_at_unix_secs = now_unix_secs();
        self.write_record_atomic(&record)?;
        Ok(record)
    }

    /// Conditionally register the owning supervisor process `(owner_pid, owner_start_marker)`
    /// across any active running/post-training phase while `claim_token` remains authoritative.
    ///
    /// # Errors
    ///
    /// Returns [`JobError::NotStartable`] if the claim was cancelled, superseded, or left a running phase.
    ///
    /// # Panics
    ///
    /// Panics if the internal write mutex was poisoned by a panic in another thread.
    pub fn register_owner_for_claim(
        &self,
        id: &JobId,
        claim_token: &str,
        owner_pid: Option<u32>,
        owner_start_marker: Option<String>,
    ) -> Result<JobRecord, JobError> {
        let _locks = self.acquire_locks()?;
        let mut record = self.load(id)?;
        if !record.phase.is_running()
            || record.cancel_requested
            || record.claim_token.as_deref() != Some(claim_token)
        {
            let effective_phase = if record.cancel_requested {
                JobPhase::Cancelled
            } else {
                record.phase
            };
            return Err(JobError::NotStartable {
                id: id.clone(),
                phase: effective_phase,
            });
        }
        record.owner_pid = owner_pid;
        record.owner_start_marker = owner_start_marker;
        record.updated_at_unix_secs = now_unix_secs();
        self.write_record_atomic(&record)?;
        Ok(record)
    }

    /// Persist structured live substage progress for an active claim without overwriting terminal or
    /// cancelled state. Advances `RunningSft` to `RunningDpo` automatically when `progress.stage == "dpo"`.
    ///
    /// # Errors
    ///
    /// Returns [`JobError`] if loading or persisting fails.
    ///
    /// # Panics
    ///
    /// Panics if the internal write mutex was poisoned by a panic in another thread.
    pub fn update_progress_for_claim(
        &self,
        id: &JobId,
        claim_token: &str,
        progress: JobProgress,
    ) -> Result<Option<JobRecord>, JobError> {
        self.update_progress_for_claim_in_phases(
            id,
            claim_token,
            &[
                JobPhase::RunningSft,
                JobPhase::RunningDpo,
                JobPhase::ExportingGguf,
                JobPhase::EvaluatingGate,
            ],
            progress,
        )
    }

    /// Persist structured live substage progress only when the job is currently in one of
    /// `allowed_phases` under `claim_token`, preventing late worker stdout progress from
    /// overwriting post-training (`ExportingGguf`/`EvaluatingGate`) progress.
    ///
    /// # Errors
    ///
    /// Returns [`JobError`] if loading or persisting fails.
    ///
    /// # Panics
    ///
    /// Panics if the internal write mutex was poisoned by a panic in another thread.
    pub fn update_progress_for_claim_in_phases(
        &self,
        id: &JobId,
        claim_token: &str,
        allowed_phases: &[JobPhase],
        mut progress: JobProgress,
    ) -> Result<Option<JobRecord>, JobError> {
        let _locks = self.acquire_locks()?;
        let mut record = self.load(id)?;
        if !record.phase.is_running()
            || !allowed_phases.contains(&record.phase)
            || record.cancel_requested
            || record.claim_token.as_deref() != Some(claim_token)
        {
            return Ok(None);
        }
        let now = now_unix_secs();
        if progress.updated_at_unix_secs == 0 {
            progress.updated_at_unix_secs = now;
        }
        if record.phase == JobPhase::RunningSft && progress.stage.eq_ignore_ascii_case("dpo") {
            record.phase = JobPhase::RunningDpo;
        }
        record.progress = Some(progress);
        record.updated_at_unix_secs = now;
        self.write_record_atomic(&record)?;
        Ok(Some(record))
    }

    /// Record an explicit post-completion slot promotion for a `Succeeded` or `RejectedByGate` job.
    ///
    /// # Errors
    ///
    /// Returns [`JobError::InvalidTransition`] if the job is not in `Succeeded` or `RejectedByGate`,
    /// or [`JobError::Io`] if persisting fails.
    ///
    /// # Panics
    ///
    /// Panics if the internal write mutex was poisoned by a panic in another thread.
    pub fn record_promoted_gguf(
        &self,
        id: &JobId,
        gguf_path: PathBuf,
        detail: impl Into<String>,
    ) -> Result<JobRecord, JobError> {
        let _locks = self.acquire_locks()?;
        let mut record = self.load(id)?;
        if !matches!(record.phase, JobPhase::Succeeded | JobPhase::RejectedByGate) {
            return Err(JobError::InvalidTransition {
                id: id.clone(),
                from: record.phase,
                to: JobPhase::Succeeded,
            });
        }
        record.phase = JobPhase::Succeeded;
        record.promoted_gguf_path = Some(gguf_path);
        record.last_detail = Some(detail.into());
        record.updated_at_unix_secs = now_unix_secs();
        self.write_record_atomic(&record)?;
        Ok(record)
    }

    /// Record durable cross-process cancellation intent before signalling an active worker.
    ///
    /// If no worker PGID is registered yet (or the job is `Planned`/`Preempted`), transitions
    /// immediately to [`JobPhase::Cancelled`] and invalidates any in-flight `claim_token`.
    ///
    /// # Errors
    ///
    /// Returns [`JobError::InvalidTransition`] if the job is already in another terminal phase.
    ///
    /// # Panics
    ///
    /// Panics if the internal write mutex was poisoned by a panic in another thread.
    pub fn request_cancel(
        &self,
        id: &JobId,
        detail: Option<String>,
    ) -> Result<JobRecord, JobError> {
        let _locks = self.acquire_locks()?;
        let mut record = self.load(id)?;
        if record.phase == JobPhase::Cancelled {
            return Ok(record);
        }
        if record.phase.is_terminal() {
            return Err(JobError::InvalidTransition {
                id: id.clone(),
                from: record.phase,
                to: JobPhase::Cancelled,
            });
        }
        record.updated_at_unix_secs = now_unix_secs();
        if !record.phase.is_running()
            || (record.worker_pgid.is_none() && record.owner_pid.is_none())
        {
            record.phase = JobPhase::Cancelled;
            record.worker_pgid = None;
            record.worker_start_marker = None;
            record.owner_pid = None;
            record.owner_start_marker = None;
            record.claim_token = None;
            record.claim_previous_phase = None;
            record.cancel_requested = false;
            record.last_detail = detail;
        } else {
            record.cancel_requested = true;
            if detail.is_some() {
                record.last_detail = detail;
            }
        }
        self.write_record_atomic(&record)?;
        Ok(record)
    }

    /// Roll back an unclaimed/failed spawn from `RunningSft` to `restore_phase` without bumping `preempt_count`.
    ///
    /// # Errors
    ///
    /// Returns [`JobError`] if loading or persisting fails.
    ///
    /// # Panics
    ///
    /// Panics if the internal write mutex was poisoned by a panic in another thread.
    pub fn rollback_claim(
        &self,
        id: &JobId,
        restore_phase: JobPhase,
        detail: Option<String>,
    ) -> Result<JobRecord, JobError> {
        self.rollback_claim_for_token(id, None, restore_phase, detail)
    }

    /// Roll back a failed or aborted launch to `restore_phase` only if `claim_token` still owns it.
    ///
    /// # Errors
    ///
    /// Returns [`JobError`] if loading or persisting fails.
    ///
    /// # Panics
    ///
    /// Panics if the internal write mutex was poisoned by a panic in another thread.
    pub fn rollback_claim_for_token(
        &self,
        id: &JobId,
        claim_token: Option<&str>,
        restore_phase: JobPhase,
        detail: Option<String>,
    ) -> Result<JobRecord, JobError> {
        let _locks = self.acquire_locks()?;
        let mut record = self.load(id)?;
        let token_matches =
            claim_token.is_none_or(|expected| record.claim_token.as_deref() == Some(expected));
        if !token_matches {
            return Ok(record);
        }
        if record.cancel_requested && !record.phase.is_terminal() {
            record.phase = JobPhase::Cancelled;
            record.worker_pgid = None;
            record.worker_start_marker = None;
            record.owner_pid = None;
            record.owner_start_marker = None;
            record.claim_token = None;
            record.claim_previous_phase = None;
            record.cancel_requested = false;
            record.updated_at_unix_secs = now_unix_secs();
            record.last_detail = Some("cancelled during worker launch".to_string());
            self.write_record_atomic(&record)?;
            return Ok(record);
        }
        if record.phase == JobPhase::RunningSft {
            record.phase = restore_phase;
            record.worker_pgid = None;
            record.worker_start_marker = None;
            record.owner_pid = None;
            record.owner_start_marker = None;
            record.claim_token = None;
            record.claim_previous_phase = None;
            record.updated_at_unix_secs = now_unix_secs();
            record.last_detail = detail;
            self.write_record_atomic(&record)?;
        }
        Ok(record)
    }
}

#[cfg(test)]
mod tests {
    use tempfile::tempdir;

    use super::*;
    use crate::job::spec::JobSpec;

    fn sample_spec(root: &Path, name: &str) -> JobSpec {
        JobSpec::new(
            "Qwen/Qwen3-4B".to_string(),
            root.join("train_sft.jsonl"),
            root.join(name),
        )
    }

    #[test]
    fn transition_for_claim_enforces_token_cancel_and_preempt_count_invariants() {
        let dir = tempdir().expect("tempdir");
        let store = JobStore::open(dir.path()).expect("open store");
        let planned = store
            .plan(sample_spec(dir.path(), "out-1"))
            .expect("plan job");
        let (claimed, prev) = store
            .claim_for_run(&planned.id, Some("start".to_string()))
            .expect("claim");
        assert_eq!(prev, JobPhase::Planned);
        let tok = claimed.claim_token.expect("claim token");

        // Wrong claim token on non-terminal job must fail.
        assert!(matches!(
            store.transition_for_claim(&planned.id, Some("wrong"), JobPhase::Preempted, None),
            Err(JobError::InvalidTransition { .. })
        ));

        // First transition to Preempted bumps preempt_count to 1 and clears lease fields.
        let p1 = store
            .transition_for_claim(
                &planned.id,
                Some(&tok),
                JobPhase::Preempted,
                Some("idle".to_string()),
            )
            .expect("preempt");
        assert_eq!(p1.preempt_count, 1);
        assert!(p1.claim_token.is_none());
        assert!(p1.worker_pgid.is_none());

        // Re-transitioning Preempted -> Preempted must NOT double-increment preempt_count.
        let p2 = store
            .transition(&planned.id, JobPhase::Preempted, None)
            .expect("preempt idempotent");
        assert_eq!(p2.preempt_count, 1);

        // Claim again, register worker, request cross-process cancel, then worker exits Failed -> coerced to Cancelled.
        let (claimed2, prev2) = store
            .claim_for_run(&planned.id, None)
            .expect("reclaim preempted");
        assert_eq!(prev2, JobPhase::Preempted);
        let tok2 = claimed2.claim_token.expect("claim token 2");
        store
            .register_worker_for_claim(&planned.id, &tok2, Some(4242), Some("m1".to_string()))
            .expect("register worker");
        let pending_cancel = store
            .request_cancel(&planned.id, Some("stop".to_string()))
            .expect("request cancel");
        assert!(pending_cancel.cancel_requested);
        assert_eq!(pending_cancel.phase, JobPhase::RunningSft);

        let coerced = store
            .transition_for_claim(
                &planned.id,
                Some(&tok2),
                JobPhase::Failed,
                Some("exit 1".to_string()),
            )
            .expect("coerce failed to cancelled");
        assert_eq!(coerced.phase, JobPhase::Cancelled);
        assert!(!coerced.cancel_requested);

        // Terminal record with mismatched token returns Ok(record) without mutating;
        // moving out of terminal state to another phase fails.
        let unchanged = store
            .transition_for_claim(&planned.id, Some("stale"), JobPhase::Succeeded, None)
            .expect("terminal wrong token returns existing record");
        assert_eq!(unchanged.phase, JobPhase::Cancelled);
        assert!(matches!(
            store.transition(&planned.id, JobPhase::Succeeded, None),
            Err(JobError::InvalidTransition { .. })
        ));
    }

    #[test]
    fn commit_promotion_and_complete_guard_claim_phase_and_cancel() {
        let dir = tempdir().expect("tempdir");
        let store = JobStore::open(dir.path()).expect("open store");
        let job = store.plan(sample_spec(dir.path(), "out-2")).expect("plan");
        let (claimed, _) = store.claim_for_run(&job.id, None).expect("claim");
        let tok = claimed.claim_token.expect("token");

        // Wrong phase (RunningSft instead of EvaluatingGate) must reject without calling promote_fn.
        let mut called = false;
        let wrong_phase = store.commit_promotion_for_claim(
            &job.id,
            &tok,
            "promote".to_string(),
            || -> Result<PathBuf, &'static str> {
                called = true;
                Ok(dir.path().join("model.gguf"))
            },
        );
        assert!(matches!(
            wrong_phase,
            Err(JobError::InvalidTransition { .. })
        ));
        assert!(!called);

        // Move to EvaluatingGate; inner promote_fn error leaves phase intact.
        store
            .transition_for_claim(&job.id, Some(&tok), JobPhase::EvaluatingGate, None)
            .expect("eval gate");
        let inner_err = store
            .commit_promotion_for_claim(&job.id, &tok, "promote".to_string(), || {
                Err::<PathBuf, &str>("disk full")
            })
            .expect("outer ok");
        assert_eq!(inner_err.unwrap_err(), "disk full");
        assert_eq!(
            store.load(&job.id).expect("load").phase,
            JobPhase::EvaluatingGate
        );

        // Valid commit promotes and clears claim.
        let gguf = dir.path().join("promoted.gguf");
        let promoted = store
            .commit_promotion_for_claim(&job.id, &tok, "promoted ok".to_string(), || {
                Ok::<PathBuf, &str>(gguf.clone())
            })
            .expect("outer ok")
            .expect("inner ok");
        assert_eq!(promoted.phase, JobPhase::Succeeded);
        assert_eq!(promoted.promoted_gguf_path.as_deref(), Some(gguf.as_path()));
        assert!(promoted.claim_token.is_none());

        // complete_with_promoted_gguf with stale token is idempotent for same path, errors for different path.
        let idem = store
            .complete_with_promoted_gguf(&job.id, Some("stale"), gguf, "dup".to_string())
            .expect("idempotent complete");
        assert_eq!(idem.phase, JobPhase::Succeeded);
        assert!(matches!(
            store.complete_with_promoted_gguf(
                &job.id,
                Some("stale"),
                dir.path().join("other.gguf"),
                "mismatch".to_string(),
            ),
            Err(JobError::InvalidTransition { .. })
        ));
    }

    #[test]
    fn output_dir_busy_progress_and_abandoned_gate_reconciliation() {
        let dir = tempdir().expect("tempdir");
        let store = JobStore::open(dir.path()).expect("open store");
        let j1 = store
            .plan(sample_spec(dir.path(), "shared-out"))
            .expect("plan j1");
        let j2 = store
            .plan(sample_spec(dir.path(), "shared-out"))
            .expect("plan j2");
        let (c1, _) = store.claim_for_run(&j1.id, None).expect("claim j1");
        let tok1 = c1.claim_token.expect("tok1");

        // Second job sharing the same output_dir while j1 is running must hit OutputDirBusy.
        assert!(matches!(
            store.claim_for_run(&j2.id, None),
            Err(JobError::OutputDirBusy { .. })
        ));

        // register_owner_for_claim + update_progress_for_claim auto-advances RunningSft -> RunningDpo on "DPO".
        store
            .register_owner_for_claim(&j1.id, &tok1, Some(9001), Some("own".to_string()))
            .expect("register owner");
        let dpo_rec = store
            .update_progress_for_claim(
                &j1.id,
                &tok1,
                JobProgress {
                    stage: "DPO".to_string(),
                    completed: Some(5),
                    total: Some(20),
                    loss: Some(0.4),
                    message: None,
                    updated_at_unix_secs: 0,
                },
            )
            .expect("progress")
            .expect("updated");
        assert_eq!(dpo_rec.phase, JobPhase::RunningDpo);
        assert!(
            dpo_rec
                .progress
                .as_ref()
                .is_some_and(|p| p.updated_at_unix_secs > 0)
        );

        // Wrong allowed phase returns Ok(None).
        let ignored = store
            .update_progress_for_claim_in_phases(
                &j1.id,
                &tok1,
                &[JobPhase::EvaluatingGate],
                dpo_rec.progress.expect("progress"),
            )
            .expect("ok");
        assert!(ignored.is_none());

        // Move to ExportingGguf and verify reconcile_promoted_for_abandoned_gate guards.
        store
            .transition_for_claim(&j1.id, Some(&tok1), JobPhase::ExportingGguf, None)
            .expect("exporting");
        assert!(
            store
                .reconcile_promoted_for_abandoned_gate(
                    &j1.id,
                    "",
                    dir.path().join("x.gguf"),
                    "empty tok".to_string(),
                )
                .expect("ok")
                .is_none()
        );
        assert!(
            store
                .reconcile_promoted_for_abandoned_gate(
                    &j1.id,
                    "wrong-tok",
                    dir.path().join("x.gguf"),
                    "wrong tok".to_string(),
                )
                .expect("ok")
                .is_none()
        );
        let reconciled = store
            .reconcile_promoted_for_abandoned_gate(
                &j1.id,
                &tok1,
                dir.path().join("final.gguf"),
                "receipt matched".to_string(),
            )
            .expect("ok")
            .expect("reconciled");
        assert_eq!(reconciled.phase, JobPhase::Succeeded);
    }

    #[test]
    fn reconcile_abandoned_cancel_requires_both_worker_and_owner_dead() {
        let dir = tempdir().expect("tempdir");
        let store = JobStore::open(dir.path()).expect("open store");
        let j2 = store
            .plan(sample_spec(dir.path(), "cancel-out"))
            .expect("plan j2");
        let (c2, _) = store.claim_for_run(&j2.id, None).expect("claim j2");
        let tok2 = c2.claim_token.expect("tok2");
        store
            .register_worker_for_claim(&j2.id, &tok2, Some(111), Some("w".to_string()))
            .expect("worker");
        store
            .register_owner_for_claim(&j2.id, &tok2, Some(222), Some("o".to_string()))
            .expect("owner");
        store.request_cancel(&j2.id, None).expect("cancel req");
        // Worker still live -> None.
        assert!(
            store
                .reconcile_abandoned_cancel_with_liveness(&j2.id, "dead".to_string(), |pid, _| {
                    pid == Some(111)
                })
                .expect("ok")
                .is_none()
        );
        // Owner still live -> None.
        assert!(
            store
                .reconcile_abandoned_cancel_with_liveness(&j2.id, "dead".to_string(), |pid, _| {
                    pid == Some(222)
                })
                .expect("ok")
                .is_none()
        );
        // Both dead -> Cancelled.
        let cancelled = store
            .reconcile_abandoned_cancel_with_liveness(&j2.id, "both dead".to_string(), |_, _| false)
            .expect("ok")
            .expect("finalized");
        assert_eq!(cancelled.phase, JobPhase::Cancelled);
        // record_promoted_gguf rejects Cancelled jobs.
        assert!(matches!(
            store.record_promoted_gguf(&j2.id, dir.path().join("nope.gguf"), "bad"),
            Err(JobError::InvalidTransition { .. })
        ));
    }

    #[test]
    fn rollback_claim_for_token_respects_token_and_cancel_flag() {
        let dir = tempdir().expect("tempdir");
        let store = JobStore::open(dir.path()).expect("open store");
        let job = store.plan(sample_spec(dir.path(), "out-3")).expect("plan");
        let (c, _) = store.claim_for_run(&job.id, None).expect("claim");
        let tok = c.claim_token.expect("tok");

        // Mismatched token leaves job RunningSft.
        let kept = store
            .rollback_claim_for_token(&job.id, Some("other"), JobPhase::Planned, None)
            .expect("ok");
        assert_eq!(kept.phase, JobPhase::RunningSft);

        // Matching token restores Planned without bumping preempt_count.
        let restored = store
            .rollback_claim_for_token(&job.id, Some(&tok), JobPhase::Planned, Some("err".into()))
            .expect("ok");
        assert_eq!(restored.phase, JobPhase::Planned);
        assert_eq!(restored.preempt_count, 0);

        // When cancel_requested is set on RunningSft, rollback transitions to Cancelled instead of Planned.
        let (c2, _) = store.claim_for_run(&job.id, None).expect("claim 2");
        let tok2 = c2.claim_token.expect("tok2");
        store
            .register_owner_for_claim(&job.id, &tok2, Some(77), None)
            .expect("owner");
        store.request_cancel(&job.id, None).expect("cancel");
        let cancelled = store
            .rollback_claim_for_token(&job.id, Some(&tok2), JobPhase::Planned, None)
            .expect("ok");
        assert_eq!(cancelled.phase, JobPhase::Cancelled);
    }
}
