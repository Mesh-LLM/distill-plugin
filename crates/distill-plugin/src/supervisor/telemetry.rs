//! Per-job live thermal/power telemetry sampling and durable cross-attempt accumulation.

use std::path::Path;

use distill_core::JobId;
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Default, Serialize, Deserialize)]
pub(super) struct PersistedRunTelemetry {
    pub(super) job_id: String,
    pub(super) elapsed_secs: f64,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub(super) peak_temp_celsius: Option<u32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub(super) peak_power_mw: Option<u64>,
}

fn per_job_telemetry_path(output_dir: &Path, job_id: &JobId) -> std::path::PathBuf {
    output_dir.join(format!(".run-telemetry-{}.json", job_id.as_str()))
}

fn read_telemetry_file(path: &Path, job_id: &JobId) -> Option<PersistedRunTelemetry> {
    if !std::fs::symlink_metadata(path).is_ok_and(|m| m.file_type().is_file()) {
        return None;
    }
    let raw = std::fs::read_to_string(path).ok()?;
    let parsed: PersistedRunTelemetry = serde_json::from_str(&raw).ok()?;
    (parsed.job_id == job_id.as_str()).then_some(parsed)
}

pub(super) fn load_cumulative_telemetry(
    output_dir: &Path,
    job_id: &JobId,
) -> Option<PersistedRunTelemetry> {
    read_telemetry_file(&per_job_telemetry_path(output_dir, job_id), job_id)
        .or_else(|| read_telemetry_file(&output_dir.join(".run-telemetry.json"), job_id))
}

pub(super) fn merge_and_save_cumulative_telemetry(
    output_dir: &Path,
    job_id: &JobId,
    claim_elapsed_secs: f64,
    claim_peak_temp: Option<u32>,
    claim_peak_power: Option<u64>,
) -> Result<PersistedRunTelemetry, (PersistedRunTelemetry, std::io::Error)> {
    let prev = load_cumulative_telemetry(output_dir, job_id).unwrap_or(PersistedRunTelemetry {
        job_id: job_id.to_string(),
        elapsed_secs: 0.0,
        peak_temp_celsius: None,
        peak_power_mw: None,
    });
    let safe_elapsed = if claim_elapsed_secs.is_finite() && claim_elapsed_secs >= 0.0 {
        claim_elapsed_secs
    } else {
        0.0
    };
    let merged = PersistedRunTelemetry {
        job_id: job_id.to_string(),
        elapsed_secs: prev.elapsed_secs + safe_elapsed,
        peak_temp_celsius: match (prev.peak_temp_celsius, claim_peak_temp) {
            (Some(a), Some(b)) => Some(a.max(b)),
            (a, b) => a.or(b),
        },
        peak_power_mw: match (prev.peak_power_mw, claim_peak_power) {
            (Some(a), Some(b)) => Some(a.max(b)),
            (a, b) => a.or(b),
        },
    };
    let save_res = (|| -> std::io::Result<()> {
        std::fs::create_dir_all(output_dir)?;
        let bytes = serde_json::to_vec_pretty(&merged)
            .map_err(|e| std::io::Error::new(std::io::ErrorKind::InvalidData, e))?;
        let tmp = output_dir.join(format!(".run-telemetry.{}.tmp", uuid::Uuid::new_v4()));
        let mut opts = std::fs::OpenOptions::new();
        opts.create_new(true).write(true);
        #[cfg(unix)]
        {
            use std::os::unix::fs::OpenOptionsExt;
            opts.mode(0o600);
        }
        let write_sync = (|| -> std::io::Result<()> {
            use std::io::Write;
            let mut f = opts.open(&tmp)?;
            f.write_all(&bytes)?;
            f.sync_all()?;
            Ok(())
        })();
        if let Err(err) = write_sync {
            let _ = std::fs::remove_file(&tmp);
            return Err(err);
        }
        let dest = per_job_telemetry_path(output_dir, job_id);
        if let Err(err) = std::fs::rename(&tmp, &dest) {
            let _ = std::fs::remove_file(&tmp);
            return Err(err);
        }
        Ok(())
    })();
    match save_res {
        Ok(()) => Ok(merged),
        Err(err) => Err((merged, err)),
    }
}

fn is_non_empty_regular_file(path: &Path) -> bool {
    std::fs::symlink_metadata(path).is_ok_and(|m| m.file_type().is_file() && m.len() > 0)
}

fn is_valid_json_object_file(path: &Path) -> bool {
    if !is_non_empty_regular_file(path) {
        return false;
    }
    let mut opts = std::fs::OpenOptions::new();
    opts.read(true);
    #[cfg(unix)]
    {
        use std::os::unix::fs::OpenOptionsExt;
        opts.custom_flags(libc::O_NOFOLLOW | libc::O_NONBLOCK);
    }
    let Ok(mut file) = opts.open(path) else {
        return false;
    };
    if !file
        .metadata()
        .is_ok_and(|meta| meta.file_type().is_file() && meta.len() > 0)
    {
        return false;
    }
    let mut raw = String::new();
    std::io::Read::read_to_string(&mut file, &mut raw).is_ok()
        && matches!(
            serde_json::from_str::<serde_json::Value>(&raw),
            Ok(serde_json::Value::Object(_))
        )
}

fn is_valid_completed_cuda_adapter(adapter_dir: &Path) -> bool {
    is_valid_json_object_file(&adapter_dir.join("worker_stage.json"))
        && is_non_empty_regular_file(&adapter_dir.join("adapter_model.safetensors"))
        && is_non_empty_regular_file(&adapter_dir.join("adapter_config.json"))
        && is_non_empty_regular_file(&adapter_dir.join("tokenizer_config.json"))
}

fn is_valid_resumable_mlx_adapter(adapter_dir: &Path) -> bool {
    if !is_non_empty_regular_file(&adapter_dir.join("adapter_config.json")) {
        return false;
    }
    if is_non_empty_regular_file(&adapter_dir.join("adapters.safetensors"))
        || is_non_empty_regular_file(&adapter_dir.join("adapter_model.safetensors"))
    {
        return true;
    }
    std::fs::read_dir(adapter_dir).is_ok_and(|entries| {
        entries.flatten().any(|entry| {
            let name = entry.file_name();
            name.to_string_lossy().ends_with("_adapters.safetensors")
                && is_non_empty_regular_file(&entry.path())
        })
    })
}

fn is_valid_hf_checkpoint_dir(entry_path: &Path) -> bool {
    if !std::fs::symlink_metadata(entry_path).is_ok_and(|m| m.file_type().is_dir()) {
        return false;
    }
    is_valid_json_object_file(&entry_path.join("trainer_state.json"))
        && is_non_empty_regular_file(&entry_path.join("adapter_model.safetensors"))
        && is_non_empty_regular_file(&entry_path.join("adapter_config.json"))
        && is_non_empty_regular_file(&entry_path.join("optimizer.pt"))
}

pub(super) fn has_resumable_checkpoint(output_dir: &Path) -> bool {
    for stage in ["sft", "orpo"] {
        let stage_dir = output_dir.join(stage);
        let stage_adapter = stage_dir.join("adapter");
        if std::fs::symlink_metadata(&stage_adapter).is_ok_and(|m| m.file_type().is_dir())
            && (is_valid_completed_cuda_adapter(&stage_adapter)
                || is_valid_resumable_mlx_adapter(&stage_adapter))
        {
            return true;
        }
        if let Ok(entries) = std::fs::read_dir(&stage_dir) {
            for entry in entries.flatten() {
                let name = entry.file_name();
                let lossy = name.to_string_lossy();
                if let Some(step) = lossy.strip_prefix("checkpoint-")
                    && !step.is_empty()
                    && step.bytes().all(|b| b.is_ascii_digit())
                    && is_valid_hf_checkpoint_dir(&entry.path())
                {
                    return true;
                }
            }
        }
    }
    false
}

#[derive(Debug, Clone)]
pub(super) struct LiveRunTelemetry {
    pub(super) started_at: std::time::Instant,
    pub(super) peak_temp_celsius: Option<u32>,
    pub(super) peak_power_mw: Option<u64>,
}

impl LiveRunTelemetry {
    pub(super) fn new() -> Self {
        Self {
            started_at: std::time::Instant::now(),
            peak_temp_celsius: None,
            peak_power_mw: None,
        }
    }

    pub(super) fn record_sample(&mut self, temp_c: Option<u32>, power_mw: Option<u64>) {
        if let Some(c) = temp_c {
            self.peak_temp_celsius = Some(self.peak_temp_celsius.map_or(c, |p| p.max(c)));
        }
        if let Some(mw) = power_mw {
            self.peak_power_mw = Some(self.peak_power_mw.map_or(mw, |p| p.max(mw)));
        }
    }

    pub(super) fn snapshot(&self) -> (f64, Option<u32>, Option<u64>) {
        (
            self.started_at.elapsed().as_secs_f64(),
            self.peak_temp_celsius,
            self.peak_power_mw,
        )
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn has_resumable_checkpoint_requires_complete_cuda_or_mlx_artifacts() {
        let dir = tempfile::tempdir().expect("tempdir");
        let sft = dir.path().join("sft");
        let ckpt = sft.join("checkpoint-50");
        std::fs::create_dir_all(&ckpt).expect("mkdir ckpt");

        // trainer_state.json alone is incomplete and must not report resumable.
        std::fs::write(ckpt.join("trainer_state.json"), r#"{"global_step": 50}"#).expect("write");
        assert!(!has_resumable_checkpoint(dir.path()));

        // Empty required files must still be rejected.
        std::fs::write(ckpt.join("adapter_model.safetensors"), b"").expect("write");
        std::fs::write(ckpt.join("adapter_config.json"), b"{}").expect("write");
        std::fs::write(ckpt.join("optimizer.pt"), b"opt").expect("write");
        assert!(!has_resumable_checkpoint(dir.path()));

        // Invalid trainer_state.json must be rejected even when other files are non-empty.
        std::fs::write(ckpt.join("adapter_model.safetensors"), b"weights").expect("write");
        std::fs::write(ckpt.join("trainer_state.json"), b"{broken").expect("write");
        assert!(!has_resumable_checkpoint(dir.path()));

        // Complete valid checkpoint reports true.
        std::fs::write(ckpt.join("trainer_state.json"), r#"{"global_step": 50}"#).expect("write");
        assert!(has_resumable_checkpoint(dir.path()));

        // Adapter branch rejects stamp-only or weights-only directories.
        let dir2 = tempfile::tempdir().expect("tempdir2");
        let adapter = dir2.path().join("sft").join("adapter");
        std::fs::create_dir_all(&adapter).expect("mkdir adapter");
        std::fs::write(adapter.join("worker_stage.json"), r#"{"stage":"sft"}"#).expect("write");
        assert!(!has_resumable_checkpoint(dir2.path()));
        std::fs::write(adapter.join("adapters.safetensors"), b"mlx-weights").expect("write");
        assert!(!has_resumable_checkpoint(dir2.path()));

        // Adding adapter_config.json makes MLX adapter valid.
        std::fs::write(adapter.join("adapter_config.json"), b"{}").expect("write");
        assert!(has_resumable_checkpoint(dir2.path()));

        // Complete CUDA adapter with valid JSON stamp and non-empty files reports true.
        let dir3 = tempfile::tempdir().expect("tempdir3");
        let cuda_adapter = dir3.path().join("sft").join("adapter");
        std::fs::create_dir_all(&cuda_adapter).expect("mkdir cuda adapter");
        std::fs::write(cuda_adapter.join("worker_stage.json"), r#"{"stage":"sft"}"#)
            .expect("write");
        std::fs::write(cuda_adapter.join("adapter_model.safetensors"), b"weights").expect("write");
        std::fs::write(cuda_adapter.join("adapter_config.json"), b"{}").expect("write");
        std::fs::write(cuda_adapter.join("tokenizer_config.json"), b"{}").expect("write");
        assert!(has_resumable_checkpoint(dir3.path()));
    }
}
