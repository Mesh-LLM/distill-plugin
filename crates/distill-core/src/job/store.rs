//! Atomic file-backed [`JobStore`] CRUD, locking, and crash-safe persistence.

use std::fs::{self, File};
use std::io::Write;
use std::path::{Path, PathBuf};
use std::sync::{Arc, Mutex};
use std::time::{SystemTime, UNIX_EPOCH};

use uuid::Uuid;

use super::spec::{JobRecord, JobSpec};
use super::types::{JobError, JobId, JobPhase};

pub(super) fn now_unix_secs() -> u64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map_or(0, |d| d.as_secs())
}

/// Atomic file-backed store for durable restart-safe job records.
#[derive(Debug, Clone)]
pub struct JobStore {
    root: PathBuf,
    write_lock: Arc<Mutex<()>>,
}

impl JobStore {
    /// Open or create a [`JobStore`] directory at `root`.
    ///
    /// # Errors
    ///
    /// Returns [`JobError::Io`] if `root` cannot be created.
    pub fn open(root: impl Into<PathBuf>) -> Result<Self, JobError> {
        let root = root.into();
        create_dir_all_and_sync(&root)?;
        Ok(Self {
            root,
            write_lock: Arc::new(Mutex::new(())),
        })
    }

    /// Directory backing this store.
    #[must_use]
    pub fn root(&self) -> &Path {
        &self.root
    }

    fn record_path(&self, id: &JobId) -> PathBuf {
        self.root.join(format!("{}.json", id.as_str()))
    }

    pub(super) fn acquire_locks(&self) -> Result<(std::sync::MutexGuard<'_, ()>, File), JobError> {
        let mem_guard = self
            .write_lock
            .lock()
            .expect("job store write lock poisoned");
        let lock_path = self.root.join(".store.lock");
        let lock_file = File::options()
            .read(true)
            .write(true)
            .create(true)
            .truncate(false)
            .open(&lock_path)
            .map_err(|source| JobError::Io {
                path: lock_path.display().to_string(),
                source,
            })?;
        lock_file.lock().map_err(|source| JobError::Io {
            path: lock_path.display().to_string(),
            source,
        })?;
        Ok((mem_guard, lock_file))
    }

    /// Create and persist a new job in [`JobPhase::Planned`].
    ///
    /// # Errors
    ///
    /// Returns [`JobError`] if persistence fails.
    ///
    /// # Panics
    ///
    /// Panics if the internal write mutex was poisoned by a panic in another thread.
    pub fn plan(&self, spec: JobSpec) -> Result<JobRecord, JobError> {
        self.plan_with_id(JobId::generate(), spec)
    }

    /// Create or idempotently persist a planned job with an explicit [`JobId`].
    ///
    /// # Errors
    ///
    /// Returns [`JobError`] if validation or persistence fails.
    ///
    /// # Panics
    ///
    /// Panics if the internal write mutex was poisoned by a panic in another thread.
    pub fn plan_with_id(&self, id: JobId, spec: JobSpec) -> Result<JobRecord, JobError> {
        spec.validate()?;
        let _locks = self.acquire_locks()?;
        match self.load(&id) {
            Ok(existing) => {
                if existing.spec == spec {
                    return Ok(existing);
                }
                return Err(JobError::InvalidSpec(format!(
                    "job {id} already exists with a different specification"
                )));
            }
            Err(JobError::NotFound(_)) => {}
            Err(other) => return Err(other),
        }
        let now = now_unix_secs();
        let record = JobRecord {
            id,
            phase: JobPhase::Planned,
            created_at_unix_secs: now,
            updated_at_unix_secs: now,
            preempt_count: 0,
            last_detail: None,
            progress: None,
            promoted_gguf_path: None,
            worker_pgid: None,
            worker_start_marker: None,
            owner_pid: None,
            owner_start_marker: None,
            claim_token: None,
            claim_previous_phase: None,
            cancel_requested: false,
            spec,
        };
        self.write_record_atomic(&record)?;
        Ok(record)
    }

    /// Read a job record by ID.
    ///
    /// # Errors
    ///
    /// Returns [`JobError::NotFound`] if absent, or [`JobError`] on I/O or parse errors.
    pub fn load(&self, id: &JobId) -> Result<JobRecord, JobError> {
        let path = self.record_path(id);
        match fs::read_to_string(&path) {
            Ok(raw) => {
                let rec: JobRecord =
                    serde_json::from_str(&raw).map_err(|source| JobError::RecordJson {
                        path: path.display().to_string(),
                        source,
                    })?;
                if &rec.id != id {
                    return Err(JobError::MismatchedId {
                        path: path.display().to_string(),
                        expected: id.clone(),
                        found: rec.id,
                    });
                }
                Ok(rec)
            }
            Err(err) if err.kind() == std::io::ErrorKind::NotFound => {
                Err(JobError::NotFound(id.clone()))
            }
            Err(source) => Err(JobError::Io {
                path: path.display().to_string(),
                source,
            }),
        }
    }

    /// List all stored jobs sorted by `created_at_unix_secs` then `id`.
    ///
    /// # Errors
    ///
    /// Returns [`JobError`] if reading the directory or any job file fails.
    pub fn list(&self) -> Result<Vec<JobRecord>, JobError> {
        let mut records = Vec::new();
        for entry in fs::read_dir(&self.root).map_err(|source| JobError::Io {
            path: self.root.display().to_string(),
            source,
        })? {
            let entry = entry.map_err(|source| JobError::Io {
                path: self.root.display().to_string(),
                source,
            })?;
            let path = entry.path();
            if path.extension().and_then(|e| e.to_str()) != Some("json") {
                continue;
            }
            let stem = path
                .file_stem()
                .and_then(|s| s.to_str())
                .unwrap_or_default();
            let expected_id = JobId::try_new(stem)?;
            let raw = fs::read_to_string(&path).map_err(|source| JobError::Io {
                path: path.display().to_string(),
                source,
            })?;
            let rec: JobRecord =
                serde_json::from_str(&raw).map_err(|source| JobError::RecordJson {
                    path: path.display().to_string(),
                    source,
                })?;
            if rec.id != expected_id {
                return Err(JobError::MismatchedId {
                    path: path.display().to_string(),
                    expected: expected_id,
                    found: rec.id,
                });
            }
            records.push(rec);
        }
        records.sort_by(|a, b| {
            a.created_at_unix_secs
                .cmp(&b.created_at_unix_secs)
                .then_with(|| a.id.cmp(&b.id))
        });
        Ok(records)
    }

    /// Delete a non-running durable job record JSON from `root` without removing `output_dir`
    /// artifacts on disk.
    ///
    /// # Errors
    ///
    /// Returns [`JobError::NotFound`] if the record does not exist,
    /// [`JobError::ActiveJobCannotBeDeleted`] if the job is actively running or holds an active
    /// claim lease, or [`JobError::Io`] if unlinking or syncing fails.
    ///
    /// # Panics
    ///
    /// Panics if the internal write mutex was poisoned by a panic in another thread.
    pub fn delete(&self, id: &JobId) -> Result<JobRecord, JobError> {
        let _locks = self.acquire_locks()?;
        let rec = self.load(id)?;
        if rec.phase.is_running() || rec.claim_token.is_some() {
            return Err(JobError::ActiveJobCannotBeDeleted {
                id: id.clone(),
                phase: rec.phase,
            });
        }
        let path = self.record_path(id);
        let meta = fs::symlink_metadata(&path).map_err(|source| JobError::Io {
            path: path.display().to_string(),
            source,
        })?;
        if !meta.file_type().is_file() {
            return Err(JobError::Io {
                path: path.display().to_string(),
                source: std::io::Error::new(
                    std::io::ErrorKind::InvalidInput,
                    "refusing to delete non-regular job record",
                ),
            });
        }
        #[cfg(unix)]
        let dir_handle = File::open(&self.root).map_err(|source| JobError::Io {
            path: self.root.display().to_string(),
            source,
        })?;
        fs::remove_file(&path).map_err(|source| JobError::Io {
            path: path.display().to_string(),
            source,
        })?;
        #[cfg(unix)]
        dir_handle
            .sync_all()
            .map_err(|source| JobError::SyncAfterCommit {
                path: self.root.display().to_string(),
                source,
            })?;
        Ok(rec)
    }

    /// Persist `record` atomically via temporary sibling file, `sync_all`, rename, and directory sync.
    ///
    /// # Errors
    ///
    /// Returns [`JobError`] if validation, serialization, sync, or rename fails.
    ///
    /// # Panics
    ///
    /// Panics if the internal write mutex was poisoned by a panic in another thread.
    pub fn save_atomic(&self, record: &JobRecord) -> Result<(), JobError> {
        record.spec.validate()?;
        let _locks = self.acquire_locks()?;
        self.write_record_atomic(record)
    }

    pub(super) fn write_record_atomic(&self, record: &JobRecord) -> Result<(), JobError> {
        let dest = self.record_path(&record.id);
        let tmp = self
            .root
            .join(format!(".{}.{}.tmp", record.id.as_str(), Uuid::new_v4()));
        let mut payload = serde_json::to_vec_pretty(record)?;
        payload.push(b'\n');

        #[cfg(unix)]
        let dir_handle = File::open(&self.root).map_err(|source| JobError::Io {
            path: self.root.display().to_string(),
            source,
        })?;

        let write_and_sync = || -> Result<(), std::io::Error> {
            let mut file = File::create(&tmp)?;
            file.write_all(&payload)?;
            file.sync_all()?;
            Ok(())
        };
        if let Err(source) = write_and_sync() {
            let _ = fs::remove_file(&tmp);
            return Err(JobError::Io {
                path: tmp.display().to_string(),
                source,
            });
        }

        fs::rename(&tmp, &dest).map_err(|source| {
            let _ = fs::remove_file(&tmp);
            JobError::Io {
                path: dest.display().to_string(),
                source,
            }
        })?;
        #[cfg(unix)]
        dir_handle
            .sync_all()
            .map_err(|source| JobError::SyncAfterCommit {
                path: self.root.display().to_string(),
                source,
            })?;
        Ok(())
    }
}

fn create_dir_all_and_sync(root: &Path) -> Result<(), JobError> {
    let mut missing = Vec::new();
    let mut cursor: Option<&Path> = Some(root);
    while let Some(p) = cursor {
        if p.as_os_str().is_empty() || p.exists() {
            break;
        }
        missing.push(p.to_path_buf());
        cursor = p.parent();
    }
    fs::create_dir_all(root).map_err(|source| JobError::Io {
        path: root.display().to_string(),
        source,
    })?;
    #[cfg(unix)]
    {
        let sync_dir = |dir_path: &Path| -> Result<(), JobError> {
            let dir = File::open(dir_path).map_err(|source| JobError::Io {
                path: dir_path.display().to_string(),
                source,
            })?;
            dir.sync_all().map_err(|source| JobError::Io {
                path: dir_path.display().to_string(),
                source,
            })
        };
        let parent_to_sync = missing
            .last()
            .and_then(|top| top.parent())
            .or_else(|| root.parent())
            .filter(|p| !p.as_os_str().is_empty())
            .unwrap_or_else(|| Path::new("."));
        sync_dir(parent_to_sync)?;
        if missing.is_empty() {
            sync_dir(root)?;
        } else {
            for dir_path in missing.iter().rev() {
                sync_dir(dir_path)?;
            }
        }
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn delete_removes_non_running_record_and_rejects_running_job() {
        let dir = tempfile::tempdir().expect("tempdir");
        let store = JobStore::open(dir.path()).expect("open store");
        let out_dir = dir.path().join("artifacts");
        fs::create_dir_all(&out_dir).expect("mkdir artifacts");
        let marker = out_dir.join("keep.txt");
        fs::write(&marker, b"keep").expect("write marker");

        let spec = JobSpec::new(
            "Qwen/Qwen3-4B".to_string(),
            PathBuf::from("train.jsonl"),
            out_dir,
        );
        let planned = store.plan(spec.clone()).expect("plan");
        let deleted = store.delete(&planned.id).expect("delete planned");
        assert_eq!(deleted.id, planned.id);
        assert!(matches!(
            store.load(&planned.id),
            Err(JobError::NotFound(_))
        ));
        assert!(marker.is_file(), "output_dir artifacts must remain on disk");

        // Running job cannot be deleted until cancelled.
        let running = store.plan(spec).expect("plan running");
        let mut running_rec = store.load(&running.id).expect("load");
        running_rec.phase = JobPhase::RunningSft;
        store.save_atomic(&running_rec).expect("save running");
        let err = store
            .delete(&running.id)
            .expect_err("running job must refuse delete");
        assert!(matches!(
            err,
            JobError::ActiveJobCannotBeDeleted {
                phase: JobPhase::RunningSft,
                ..
            }
        ));
        assert!(store.load(&running.id).is_ok());
    }
}
