//! Host `[plugin.settings]` parsing, validation, and runtime guardrail setters.

use std::path::PathBuf;
use std::time::Duration;

use distill_core::JobStore;

use super::TrainerSupervisor;
use super::types::{HostPluginSettings, PreemptPolicy};

enum SettingUpdate<T> {
    Unchanged,
    Disable,
    Set(T),
}

impl<T> SettingUpdate<T> {
    fn apply(self, slot: &mut Option<T>) {
        match self {
            Self::Unchanged => {}
            Self::Disable => *slot = None,
            Self::Set(v) => *slot = Some(v),
        }
    }
}

fn validate_bounded_u32_setting(
    raw: Option<u32>,
    key: &str,
    min: u32,
    max: u32,
) -> Result<SettingUpdate<u32>, String> {
    match raw {
        Some(0) => Ok(SettingUpdate::Disable),
        Some(v) if (min..=max).contains(&v) => Ok(SettingUpdate::Set(v)),
        Some(bad) => Err(format!(
            "plugin setting `{key}` must be 0 (disabled) or in {min}..={max} (got {bad})"
        )),
        None => Ok(SettingUpdate::Unchanged),
    }
}

fn validate_bounded_u64_setting(
    raw: Option<u64>,
    key: &str,
    min: u64,
    max: u64,
) -> Result<SettingUpdate<u64>, String> {
    match raw {
        Some(0) => Ok(SettingUpdate::Disable),
        Some(v) if (min..=max).contains(&v) => Ok(SettingUpdate::Set(v)),
        Some(bad) => Err(format!(
            "plugin setting `{key}` must be 0 (disabled) or in {min}..={max} (got {bad})"
        )),
        None => Ok(SettingUpdate::Unchanged),
    }
}

fn parse_nonempty_path(raw: Option<String>, key: &str) -> Result<Option<PathBuf>, String> {
    match raw {
        Some(val) => {
            if val.trim().is_empty() {
                return Err(format!("plugin setting `{key}` cannot be empty"));
            }
            Ok(Some(PathBuf::from(val)))
        }
        None => Ok(None),
    }
}

impl TrainerSupervisor {
    /// Apply `[plugin.settings]` JSON delivered by `mesh-llm` during `Initialize`, opening the
    /// effective `jobs_dir` once host settings are known.
    ///
    /// # Errors
    ///
    /// Returns a human-readable reason suitable for `PluginError::startup_disabled` if
    /// `settings_json` contains unknown fields, blank paths, or an unopenable `jobs_dir`.
    ///
    /// # Panics
    ///
    /// Panics if the internal configuration lock was poisoned.
    pub async fn apply_settings_json(&self, settings_json: &str) -> Result<(), String> {
        let trimmed = settings_json.trim();
        let parsed = if trimmed.is_empty() {
            HostPluginSettings::default()
        } else {
            serde_json::from_str::<HostPluginSettings>(trimmed)
                .map_err(|e| format!("invalid plugin settings JSON: {e}"))?
        };

        let dir_to_open = if let Some(raw_dir) = parsed.jobs_dir {
            if raw_dir.trim().is_empty() {
                return Err("plugin setting `jobs_dir` cannot be empty".to_string());
            }
            Some(PathBuf::from(raw_dir))
        } else {
            let cfg = self.config.read().expect("supervisor config lock poisoned");
            if cfg.store.is_none() {
                Some(cfg.jobs_dir.clone())
            } else {
                None
            }
        };

        let new_max_temp =
            validate_bounded_u32_setting(parsed.max_temp_celsius, "max_temp_celsius", 40, 110)?;
        let new_min_disk =
            validate_bounded_u32_setting(parsed.min_free_disk_gib, "min_free_disk_gib", 1, 10_000)?;
        let new_max_power =
            validate_bounded_u64_setting(parsed.max_power_mw, "max_power_mw", 1_000, 1_000_000)?;
        let new_max_wall =
            validate_bounded_u64_setting(parsed.max_wall_secs, "max_wall_secs", 60, 604_800)?;
        let new_python = parse_nonempty_path(parsed.worker_python, "worker_python")?;
        let new_script = parse_nonempty_path(parsed.worker_script, "worker_script")?;

        let new_store = if let Some(dir) = dir_to_open {
            let opened = tokio::task::spawn_blocking(move || JobStore::open(&dir))
                .await
                .map_err(|e| format!("open jobs_dir join failed: {e}"))?
                .map_err(|e| format!("failed opening plugin `jobs_dir`: {e}"))?;
            Some(opened)
        } else {
            None
        };

        {
            let mut cfg = self
                .config
                .write()
                .expect("supervisor config lock poisoned");
            if let Some(st) = new_store {
                cfg.jobs_dir = st.root().to_path_buf();
                cfg.store = Some(st);
            }
            if let Some(py) = new_python {
                cfg.worker_python = py;
            }
            if let Some(sc) = new_script {
                cfg.worker_script = sc;
            }
        }
        {
            let mut guard = self.inner.lock().await;
            if let Some(preempt) = parsed.preempt_on_inference {
                guard.preempt_policy = if preempt {
                    PreemptPolicy::PreemptOnInference
                } else {
                    PreemptPolicy::AllowConcurrent
                };
            }
            new_max_temp.apply(&mut guard.max_temp_celsius);
            new_min_disk.apply(&mut guard.min_free_disk_gib);
            new_max_power.apply(&mut guard.max_power_mw);
            new_max_wall.apply(&mut guard.max_wall_secs);
        }
        if let Some(secs) = parsed.auto_resume_idle_secs {
            self.set_auto_resume_cooldown((secs > 0).then(|| Duration::from_secs(secs)))
                .await;
        } else {
            self.schedule_auto_resume_if_idle().await;
        }
        self.status_notify.notify_waiters();
        Ok(())
    }

    /// Configure maximum host temperature (in degrees Celsius) allowed before deferring job admission.
    pub async fn set_max_temp_celsius(&self, max_celsius: Option<u32>) {
        let mut guard = self.inner.lock().await;
        guard.max_temp_celsius = max_celsius;
    }

    /// Configure minimum free disk space (in GiB) required on `output_dir` before admitting a job.
    pub async fn set_min_free_disk_gib(&self, min_gib: Option<u32>) {
        let mut guard = self.inner.lock().await;
        guard.min_free_disk_gib = min_gib;
    }

    /// Configure maximum Jetson INA3221 board power (in milliwatts) before deferring job admission.
    pub async fn set_max_power_mw(&self, max_mw: Option<u64>) {
        let mut guard = self.inner.lock().await;
        guard.max_power_mw = max_mw;
    }

    /// Configure default per-job wall-time ceiling (in seconds) before clean checkpoint preemption.
    pub async fn set_max_wall_secs(&self, max_secs: Option<u64>) {
        {
            let mut guard = self.inner.lock().await;
            guard.max_wall_secs = max_secs;
        }
        self.schedule_auto_resume_if_idle().await;
    }

    /// Seed the CLI/env default auto-resume cooldown without scheduling a timer yet
    /// (used inside plugin `Initialize` before host settings are applied).
    pub(crate) async fn set_default_auto_resume_cooldown(&self, cooldown: Option<Duration>) {
        let effective = cooldown.filter(|d| !d.is_zero());
        let mut guard = self.inner.lock().await;
        guard.auto_resume_cooldown = effective;
        guard.auto_resume_generation = guard.auto_resume_generation.wrapping_add(1);
    }

    /// Configure automatic idle-GPU resumption of `Preempted` jobs (`None` or zero disables).
    pub async fn set_auto_resume_cooldown(&self, cooldown: Option<Duration>) {
        let effective = cooldown.filter(|d| !d.is_zero());
        {
            let mut guard = self.inner.lock().await;
            guard.auto_resume_cooldown = effective;
            guard.auto_resume_generation = guard.auto_resume_generation.wrapping_add(1);
        }
        if effective.is_some() {
            self.schedule_auto_resume_if_idle().await;
        }
    }
}
