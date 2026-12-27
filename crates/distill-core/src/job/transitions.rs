//! Claim leases, phase transitions, promotion commits, progress updates, and crash reconciliation on [`JobStore`].

use std::path::{Component, Path, PathBuf};

use uuid::Uuid;

use super::spec::{JobProgress, JobRecord};
use super::store::{JobStore, now_unix_secs};
use super::types::{JobError, JobId, JobPhase};

fn lexical_clean(path: &Path) -> PathBuf {
    let mut cleaned = PathBuf::new();
    for comp in path.components() {
        match comp {
            Component::CurDir => {}
            Component::ParentDir => {
                if !cleaned.pop() {
                    cleaned.push(comp.as_os_str());
                }
            }
            other => cleaned.push(other.as_os_str()),
        }
    }
    cleaned
}

fn normalize_output_dir(path: &Path) -> PathBuf {
    let joined = if path.is_absolute() {
        path.to_path_buf()
    } else if let Ok(cwd) = std::env::current_dir() {
        cwd.join(path)
    } else {
        path.to_path_buf()
    };
    let mut cursor = lexical_clean(&joined);
    let mut suffix = Vec::new();
    while !cursor.exists() {
        let Some(name) = cursor.file_name().map(std::ffi::OsStr::to_os_string) else {
            break;
        };
        suffix.push(name);
        if !cursor.pop() {
            break;
        }
    }
    let mut base = std::fs::canonicalize(&cursor).unwrap_or(cursor);
    for comp in suffix.into_iter().rev() {
        base.push(comp);
    }
    lexical_clean(&base)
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
