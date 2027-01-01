//! Background `local_inference_observation.v1` preemptor and `plugin_status.v1` publisher tasks.

use std::fmt::{self, Write as _};
use std::net::SocketAddr;
use std::path::{Path, PathBuf};
use std::sync::{Arc, RwLock};
use std::time::{Duration, Instant};

use distill_core::JobPhase;
use distill_export::inspect_promoted_slot;
use mesh_llm_plugin::PluginContext;
use mesh_llm_plugin::inference_observation::{InferenceObservationFeed, InferenceObservationItem};
use serde::Serialize;
use serde_json::{Value, json};
use tokio::io::{AsyncReadExt, AsyncWriteExt};
use tokio::net::TcpListener;
use tokio::sync::{Mutex, Semaphore};
use tokio::task::{JoinHandle, JoinSet};

use crate::hw_probe::probe_max_temp_celsius;
use crate::paths::default_promoted_slot_dir;
use crate::supervisor::{SupervisorStatus, TrainerSupervisor};

use super::VERSION;

struct ObservationTask {
    stop_tx: tokio::sync::watch::Sender<bool>,
    handles: Vec<JoinHandle<()>>,
}

impl Drop for ObservationTask {
    fn drop(&mut self) {
        let _ = self.stop_tx.send(true);
        for handle in self.handles.drain(..) {
            handle.abort();
        }
    }
}

/// Handle owning the background `local_inference_observation.v1` and `plugin_status.v1` tasks.
#[derive(Clone, Default)]
pub struct ObservationHandle(Arc<Mutex<Option<ObservationTask>>>);

const _: () = {
    const fn assert_send_sync<T: Send + Sync>() {}
    assert_send_sync::<ObservationHandle>();
};

impl fmt::Debug for ObservationHandle {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.debug_struct("ObservationHandle").finish_non_exhaustive()
    }
}

impl ObservationHandle {
    /// Stop reading new observation items, wait for in-flight preemption and status withdrawal
    /// to finish, and clear all task handles.
    pub async fn shutdown(&self) {
        let task = self.0.lock().await.take();
        if let Some(mut obs) = task {
            let _ = obs.stop_tx.send(true);
            for mut handle in obs.handles.drain(..) {
                if tokio::time::timeout(Duration::from_secs(5), &mut handle)
                    .await
                    .is_err()
                {
                    handle.abort();
                }
            }
        }
    }

    /// Immediately abort and clear any active background observation/status tasks.
    pub async fn abort(&self) {
        let _ = self.0.lock().await.take();
    }

    pub(super) async fn install(
        &self,
        stop_tx: tokio::sync::watch::Sender<bool>,
        handles: Vec<JoinHandle<()>>,
    ) {
        *self.0.lock().await = Some(ObservationTask { stop_tx, handles });
    }
}

async fn wait_for_latched_stop(stop_rx: &mut tokio::sync::watch::Receiver<bool>) {
    if *stop_rx.borrow() {
        return;
    }
    while stop_rx.changed().await.is_ok() {
        if *stop_rx.borrow() {
            return;
        }
    }
}

pub(super) fn spawn_observation_preemptor(
    mut context: PluginContext<'static>,
    supervisor: TrainerSupervisor,
    mut stop_rx: tokio::sync::watch::Receiver<bool>,
) -> JoinHandle<()> {
    tokio::spawn(async move {
        if *stop_rx.borrow() {
            return;
        }
        let mut feed = match context.subscribe_inference_observation().await {
            Ok(feed) => {
                supervisor.apply_observation_snapshot(feed.snapshot()).await;
                feed
            }
            Err(err) => {
                tracing::info!("local inference observation not granted: {err}");
                supervisor
                    .mark_observation_unavailable(format!("not_granted: {err}"))
                    .await;
                return;
            }
        };

        loop {
            if *stop_rx.borrow() {
                return;
            }
            let item = tokio::select! {
                biased;
                () = wait_for_latched_stop(&mut stop_rx) => return,
                next_item = feed.next() => next_item,
            };
            match item {
                Some(InferenceObservationItem::Batch(batch)) => {
                    supervisor.apply_observation_batch(batch).await;
                }
                Some(InferenceObservationItem::Overflowed) => {
                    supervisor
                        .mark_observation_unavailable("overflowed; resubscribing")
                        .await;
                    match resubscribe_observation(&mut context, &supervisor, &mut stop_rx).await {
                        Some(next) => feed = next,
                        None => return,
                    }
                }
                None => {
                    supervisor.mark_observation_unavailable("closed").await;
                    return;
                }
            }
        }
    })
}

async fn resubscribe_observation(
    context: &mut PluginContext<'static>,
    supervisor: &TrainerSupervisor,
    stop_rx: &mut tokio::sync::watch::Receiver<bool>,
) -> Option<InferenceObservationFeed> {
    if *stop_rx.borrow() {
        return None;
    }
    match context.subscribe_inference_observation().await {
        Ok(next) => {
            supervisor.apply_observation_snapshot(next.snapshot()).await;
            return Some(next);
        }
        Err(err) => {
            supervisor
                .mark_observation_unavailable(format!("closed: {err}"))
                .await;
        }
    }
    loop {
        if *stop_rx.borrow() {
            return None;
        }
        tokio::select! {
            biased;
            () = wait_for_latched_stop(stop_rx) => return None,
            () = tokio::time::sleep(Duration::from_millis(500)) => {}
        }
        if *stop_rx.borrow() {
            return None;
        }
        if let Ok(next) = context.subscribe_inference_observation().await {
            supervisor.apply_observation_snapshot(next.snapshot()).await;
            return Some(next);
        }
    }
}

const STATUS_FRESH_FOR: Duration = Duration::from_secs(60);
const STATUS_HEARTBEAT_INTERVAL: Duration = Duration::from_secs(30);
const STATUS_MIN_PUBLISH_GAP: Duration = Duration::from_millis(1_200);
const TEMP_PROBE_TTL: Duration = Duration::from_secs(15);

#[derive(Debug, Clone, Copy, Default, PartialEq, Eq, Serialize)]
pub(super) struct JobPhaseCounts {
    planned: usize,
    running: usize,
    preempted: usize,
    succeeded: usize,
    rejected: usize,
    failed: usize,
    cancelled: usize,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub(super) struct PromotedSlotSummary {
    active_gguf: Option<PathBuf>,
    active_sha256: Option<String>,
    active_file_exists: bool,
    rollback_available: bool,
}

/// Unified telemetry snapshot shared between `plugin_status.v1` JSON and Prometheus `/metrics`.
#[derive(Debug, Clone)]
pub(super) struct DistillTelemetrySnapshot {
    version: &'static str,
    supervisor: SupervisorStatus,
    board_temp_celsius: Option<u32>,
    job_counts: JobPhaseCounts,
    promoted_slot: Option<PromotedSlotSummary>,
}

impl DistillTelemetrySnapshot {
    pub(super) fn to_plugin_status_json(&self) -> Value {
        json!({
            "version": self.version,
            "observation_state": self.supervisor.observation_state,
            "idle_gpu": self.supervisor.idle_gpu,
            "active_inference_count": self.supervisor.active_inference_count,
            "active_job_id": self.supervisor.active_job_id,
            "active_job_phase": self.supervisor.active_job_phase,
            "active_job_progress": self.supervisor.active_job_progress,
            "active_worker_pid": self.supervisor.active_worker_pid,
            "preemptions_total": self.supervisor.preemptions_total,
            "auto_resume_idle_secs": self.supervisor.auto_resume_idle_secs,
            "max_temp_celsius": self.supervisor.max_temp_celsius,
            "min_free_disk_gib": self.supervisor.min_free_disk_gib,
            "max_power_mw": self.supervisor.max_power_mw,
            "max_wall_secs": self.supervisor.max_wall_secs,
            "board_temp_celsius": self.board_temp_celsius,
            "job_counts": self.job_counts,
            "promoted_slot": self.promoted_slot,
        })
    }

    pub(super) fn to_prometheus_text(&self) -> String {
        let mut out = String::with_capacity(1024);
        let st = &self.supervisor;
        let _ = writeln!(
            out,
            "# HELP mesh_distill_up Whether the mesh-distill plugin telemetry loop is active.\n\
             # TYPE mesh_distill_up gauge\n\
             mesh_distill_up 1\n\
             # HELP mesh_distill_idle_gpu 1 when zero local inferences and zero training workers are active.\n\
             # TYPE mesh_distill_idle_gpu gauge\n\
             mesh_distill_idle_gpu {}\n\
             # HELP mesh_distill_active_inferences Current in-flight local inferences reported by host.\n\
             # TYPE mesh_distill_active_inferences gauge\n\
             mesh_distill_active_inferences {}\n\
             # HELP mesh_distill_active_job_running 1 when a training or post-training job is currently active.\n\
             # TYPE mesh_distill_active_job_running gauge\n\
             mesh_distill_active_job_running {}\n\
             # HELP mesh_distill_preemptions_total Cumulative worker preemptions triggered since startup.\n\
             # TYPE mesh_distill_preemptions_total counter\n\
             mesh_distill_preemptions_total {}",
            u8::from(st.idle_gpu),
            st.active_inference_count,
            u8::from(st.active_job_id.is_some()),
            st.preemptions_total,
        );
        if let Some(temp_c) = self.board_temp_celsius {
            let _ = writeln!(
                out,
                "# HELP mesh_distill_board_temp_celsius Current GPU/SoC temperature in degrees Celsius.\n\
                 # TYPE mesh_distill_board_temp_celsius gauge\n\
                 mesh_distill_board_temp_celsius {temp_c}"
            );
        }
        let _ = writeln!(
            out,
            "# HELP mesh_distill_jobs Number of distillation jobs by lifecycle phase.\n\
             # TYPE mesh_distill_jobs gauge\n\
             mesh_distill_jobs{{phase=\"planned\"}} {}\n\
             mesh_distill_jobs{{phase=\"running\"}} {}\n\
             mesh_distill_jobs{{phase=\"preempted\"}} {}\n\
             mesh_distill_jobs{{phase=\"succeeded\"}} {}\n\
             mesh_distill_jobs{{phase=\"rejected\"}} {}\n\
             mesh_distill_jobs{{phase=\"failed\"}} {}\n\
             mesh_distill_jobs{{phase=\"cancelled\"}} {}",
            self.job_counts.planned,
            self.job_counts.running,
            self.job_counts.preempted,
            self.job_counts.succeeded,
            self.job_counts.rejected,
            self.job_counts.failed,
            self.job_counts.cancelled,
        );
        let (slot_active, slot_exists, slot_rollback) = match &self.promoted_slot {
            Some(s) => (
                1_u8,
                u8::from(s.active_file_exists),
                u8::from(s.rollback_available),
            ),
            None => (0, 0, 0),
        };
        let _ = writeln!(
            out,
            "# HELP mesh_distill_promoted_slot_active 1 when a promoted GGUF slot is active.\n\
             # TYPE mesh_distill_promoted_slot_active gauge\n\
             mesh_distill_promoted_slot_active {slot_active}\n\
             # HELP mesh_distill_promoted_slot_file_exists 1 when the active promoted GGUF file exists on disk.\n\
             # TYPE mesh_distill_promoted_slot_file_exists gauge\n\
             mesh_distill_promoted_slot_file_exists {slot_exists}\n\
             # HELP mesh_distill_promoted_slot_rollback_available 1 when a rollback GGUF exists.\n\
             # TYPE mesh_distill_promoted_slot_rollback_available gauge\n\
             mesh_distill_promoted_slot_rollback_available {slot_rollback}\n\
             # HELP mesh_distill_guardrail_max_temp_celsius Configured thermal ceiling in Celsius (0 disables).\n\
             # TYPE mesh_distill_guardrail_max_temp_celsius gauge\n\
             mesh_distill_guardrail_max_temp_celsius {}\n\
             # HELP mesh_distill_guardrail_min_free_disk_gib Configured minimum free disk headroom in GiB (0 disables).\n\
             # TYPE mesh_distill_guardrail_min_free_disk_gib gauge\n\
             mesh_distill_guardrail_min_free_disk_gib {}\n\
             # HELP mesh_distill_guardrail_max_power_mw Configured board power ceiling in mW (0 disables).\n\
             # TYPE mesh_distill_guardrail_max_power_mw gauge\n\
             mesh_distill_guardrail_max_power_mw {}\n\
             # HELP mesh_distill_guardrail_max_wall_secs Configured per-job wall-time ceiling in seconds (0 disables).\n\
             # TYPE mesh_distill_guardrail_max_wall_secs gauge\n\
             mesh_distill_guardrail_max_wall_secs {}",
            st.max_temp_celsius.unwrap_or(0),
            st.min_free_disk_gib.unwrap_or(0),
            st.max_power_mw.unwrap_or(0),
            st.max_wall_secs.unwrap_or(0),
        );
        out
    }
}

fn collect_status_telemetry(
    supervisor: &TrainerSupervisor,
    probe_temp: bool,
) -> (JobPhaseCounts, Option<PromotedSlotSummary>, Option<u32>) {
    let mut counts = JobPhaseCounts::default();
    if let Ok(store) = supervisor.open_store()
        && let Ok(jobs) = store.list()
    {
        for j in jobs {
            match j.phase {
                JobPhase::Planned => counts.planned += 1,
                JobPhase::RunningSft
                | JobPhase::RunningDpo
                | JobPhase::ExportingGguf
                | JobPhase::EvaluatingGate => counts.running += 1,
                JobPhase::Preempted => counts.preempted += 1,
                JobPhase::Succeeded => counts.succeeded += 1,
                JobPhase::RejectedByGate => counts.rejected += 1,
                JobPhase::Failed => counts.failed += 1,
                JobPhase::Cancelled => counts.cancelled += 1,
            }
        }
    }
    let slot_summary = inspect_promoted_slot(default_promoted_slot_dir(), false)
        .ok()
        .filter(|s| s.has_active)
        .map(|s| PromotedSlotSummary {
            active_gguf: s.active_gguf,
            active_sha256: s.active_sha256,
            active_file_exists: s.active_file_exists,
            rollback_available: s.rollback_available,
        });
    let temp_c = probe_temp.then(probe_max_temp_celsius).flatten();
    (counts, slot_summary, temp_c)
}

fn write_metrics_textfile_atomic(path: &Path, body: &str) -> std::io::Result<()> {
    if let Some(parent) = path.parent().filter(|p| !p.as_os_str().is_empty()) {
        std::fs::create_dir_all(parent)?;
    }
    let file_name = path
        .file_name()
        .and_then(|n| n.to_str())
        .unwrap_or("mesh_distill.prom");
    let tmp = path.with_file_name(format!(".{file_name}.tmp.{}", std::process::id()));
    std::fs::write(&tmp, body.as_bytes())?;
    std::fs::rename(&tmp, path)
}

const METRICS_MAX_HEADER_BYTES: usize = 8192;
const METRICS_READ_TIMEOUT: Duration = Duration::from_secs(5);
const METRICS_MAX_CONCURRENT_CONNS: usize = 16;

async fn withdraw_and_cleanup(
    context: &mut PluginContext<'static>,
    publish_ipc: bool,
    metrics_textfile: Option<&Path>,
) {
    if publish_ipc {
        let _ = context.withdraw_status().await;
    }
    if let Some(path) = metrics_textfile {
        let owned = path.to_path_buf();
        let _ = tokio::task::spawn_blocking(move || match std::fs::remove_file(&owned) {
            Ok(()) => {}
            Err(err) if err.kind() == std::io::ErrorKind::NotFound => {}
            Err(err) => {
                tracing::warn!(
                    path = %owned.display(),
                    "failed to remove prometheus textfile on shutdown: {err}"
                );
            }
        })
        .await;
    }
}

async fn write_textfile_with_transition_log(
    textfile_path: &Path,
    prom_text: String,
    textfile_failing: &mut bool,
) {
    let path_clone = textfile_path.to_path_buf();
    let write_res =
        tokio::task::spawn_blocking(move || write_metrics_textfile_atomic(&path_clone, &prom_text))
            .await;
    match write_res {
        Ok(Ok(())) => {
            if *textfile_failing {
                *textfile_failing = false;
                tracing::info!(
                    path = %textfile_path.display(),
                    "prometheus textfile write recovered"
                );
            }
        }
        Ok(Err(err)) => {
            if !*textfile_failing {
                *textfile_failing = true;
                tracing::warn!(
                    path = %textfile_path.display(),
                    "prometheus textfile write failed: {err}"
                );
            }
        }
        Err(err) => {
            if !*textfile_failing {
                *textfile_failing = true;
                tracing::warn!(
                    path = %textfile_path.display(),
                    "prometheus textfile write task failed: {err}"
                );
            }
        }
    }
}

pub(super) fn spawn_status_publisher(
    mut context: PluginContext<'static>,
    supervisor: TrainerSupervisor,
    publish_ipc: bool,
    metrics_textfile: Option<PathBuf>,
    latest_prom: Arc<RwLock<String>>,
    mut stop_rx: tokio::sync::watch::Receiver<bool>,
) -> JoinHandle<()> {
    tokio::spawn(async move {
        let notify = supervisor.status_notifier();
        let mut last_publish: Option<Instant> = None;
        let mut cached_temp: Option<(Instant, Option<u32>)> = None;
        let mut textfile_failing = false;
        loop {
            if *stop_rx.borrow() {
                withdraw_and_cleanup(&mut context, publish_ipc, metrics_textfile.as_deref()).await;
                return;
            }
            if let Some(prev) = last_publish {
                let wait = STATUS_MIN_PUBLISH_GAP.saturating_sub(prev.elapsed());
                if !wait.is_zero() {
                    tokio::select! {
                        biased;
                        () = wait_for_latched_stop(&mut stop_rx) => {
                            withdraw_and_cleanup(&mut context, publish_ipc, metrics_textfile.as_deref()).await;
                            return;
                        }
                        () = tokio::time::sleep(wait) => {}
                    }
                }
            }
            // Register the waiter before reading/publishing so transitions arriving mid-publish
            // wake the next select immediately instead of waiting for the heartbeat interval.
            let notified = notify.notified();
            tokio::pin!(notified);
            notified.as_mut().enable();

            let st = supervisor.status().await;
            let should_probe_temp =
                cached_temp.is_none_or(|(at, _)| at.elapsed() >= TEMP_PROBE_TTL);
            let sup_for_snap = supervisor.clone();
            let telemetry_fut = tokio::task::spawn_blocking(move || {
                collect_status_telemetry(&sup_for_snap, should_probe_temp)
            });
            let (job_counts, promoted_slot, probed_temp) = tokio::select! {
                biased;
                () = wait_for_latched_stop(&mut stop_rx) => {
                    withdraw_and_cleanup(&mut context, publish_ipc, metrics_textfile.as_deref()).await;
                    return;
                }
                res = telemetry_fut => res.unwrap_or_else(|_| (JobPhaseCounts::default(), None, None)),
            };
            let board_temp_celsius = if should_probe_temp {
                cached_temp = Some((Instant::now(), probed_temp));
                probed_temp
            } else {
                cached_temp.and_then(|(_, t)| t)
            };
            let snapshot = DistillTelemetrySnapshot {
                version: VERSION,
                supervisor: st,
                board_temp_celsius,
                job_counts,
                promoted_slot,
            };
            let prom_text = snapshot.to_prometheus_text();
            if let Ok(mut guard) = latest_prom.write() {
                (*guard).clone_from(&prom_text);
            }
            if let Some(ref textfile_path) = metrics_textfile {
                write_textfile_with_transition_log(textfile_path, prom_text, &mut textfile_failing)
                    .await;
            }
            if publish_ipc {
                let payload = snapshot.to_plugin_status_json();
                if let Err(err) = context.publish_status(&payload, STATUS_FRESH_FOR).await {
                    tracing::debug!("plugin_status.v1 publish skipped: {err}");
                }
            }
            last_publish = Some(Instant::now());

            tokio::select! {
                biased;
                () = wait_for_latched_stop(&mut stop_rx) => {
                    withdraw_and_cleanup(&mut context, publish_ipc, metrics_textfile.as_deref()).await;
                    return;
                }
                () = &mut notified => {}
                () = tokio::time::sleep(STATUS_HEARTBEAT_INTERVAL) => {}
            }
        }
    })
}

enum ReadRequestResult {
    Complete(Vec<u8>),
    TooLarge,
    ClosedOrInvalid,
}

async fn read_http_headers(stream: &mut tokio::net::TcpStream) -> ReadRequestResult {
    let mut buf = Vec::with_capacity(512);
    let mut chunk = [0_u8; 1024];
    loop {
        if buf.windows(4).any(|w| w == b"\r\n\r\n") {
            return ReadRequestResult::Complete(buf);
        }
        if buf.len() >= METRICS_MAX_HEADER_BYTES {
            return ReadRequestResult::TooLarge;
        }
        let Ok(n) = stream.read(&mut chunk).await else {
            return ReadRequestResult::ClosedOrInvalid;
        };
        if n == 0 {
            return ReadRequestResult::ClosedOrInvalid;
        }
        let take = n.min(METRICS_MAX_HEADER_BYTES - buf.len());
        buf.extend_from_slice(&chunk[..take]);
        if buf.windows(4).any(|w| w == b"\r\n\r\n") {
            return ReadRequestResult::Complete(buf);
        }
        if n > take || buf.len() >= METRICS_MAX_HEADER_BYTES {
            return ReadRequestResult::TooLarge;
        }
    }
}

async fn handle_metrics_conn(mut stream: tokio::net::TcpStream, latest_prom: Arc<RwLock<String>>) {
    let (status, content_type, body) = match tokio::time::timeout(
        METRICS_READ_TIMEOUT,
        read_http_headers(&mut stream),
    )
    .await
    {
        Err(_) => (
            "408 Request Timeout",
            "text/plain; charset=utf-8",
            "request timeout\n".to_string(),
        ),
        Ok(ReadRequestResult::ClosedOrInvalid) => return,
        Ok(ReadRequestResult::TooLarge) => (
            "431 Request Header Fields Too Large",
            "text/plain; charset=utf-8",
            "headers too large\n".to_string(),
        ),
        Ok(ReadRequestResult::Complete(buf)) => {
            let Ok(header_str) = std::str::from_utf8(&buf) else {
                let resp = "HTTP/1.1 400 Bad Request\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Length: 12\r\nConnection: close\r\n\r\nbad request\n";
                let _ = stream.write_all(resp.as_bytes()).await;
                return;
            };
            let req_line = header_str.lines().next().unwrap_or_default();
            let mut parts = req_line.split_whitespace();
            let method = parts.next().unwrap_or_default();
            let path = parts.next().unwrap_or_default();
            let version = parts.next().unwrap_or_default();
            if method.is_empty() || path.is_empty() || !version.starts_with("HTTP/") {
                (
                    "400 Bad Request",
                    "text/plain; charset=utf-8",
                    "bad request\n".to_string(),
                )
            } else {
                match (method, path) {
                    ("GET", "/metrics") => {
                        let text = latest_prom.read().map_or_default(|g| g.clone());
                        ("200 OK", "text/plain; version=0.0.4; charset=utf-8", text)
                    }
                    ("GET", "/health") => {
                        ("200 OK", "text/plain; charset=utf-8", "ok\n".to_string())
                    }
                    _ => (
                        "404 Not Found",
                        "text/plain; charset=utf-8",
                        "not found\n".to_string(),
                    ),
                }
            }
        }
    };
    let resp = format!(
        "HTTP/1.1 {status}\r\nContent-Type: {content_type}\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{body}",
        body.len()
    );
    let _ = stream.write_all(resp.as_bytes()).await;
}

pub(super) async fn spawn_metrics_http_server(
    addr: SocketAddr,
    latest_prom: Arc<RwLock<String>>,
    mut stop_rx: tokio::sync::watch::Receiver<bool>,
) -> std::io::Result<JoinHandle<()>> {
    let listener = TcpListener::bind(addr).await?;
    let semaphore = Arc::new(Semaphore::new(METRICS_MAX_CONCURRENT_CONNS));
    Ok(tokio::spawn(async move {
        let mut active_conns = JoinSet::new();
        loop {
            while active_conns.try_join_next().is_some() {}
            tokio::select! {
                biased;
                () = wait_for_latched_stop(&mut stop_rx) => {
                    active_conns.abort_all();
                    return;
                }
                accepted = listener.accept() => {
                    if let Ok((stream, _)) = accepted {
                        let Ok(permit) = semaphore.clone().try_acquire_owned() else {
                            drop(stream);
                            continue;
                        };
                        let prom = latest_prom.clone();
                        active_conns.spawn(async move {
                            let _permit = permit;
                            handle_metrics_conn(stream, prom).await;
                        });
                    }
                }
            }
        }
    }))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn unified_telemetry_snapshot_renders_matching_json_and_prometheus() {
        let snap = DistillTelemetrySnapshot {
            version: "0.11.0",
            supervisor: SupervisorStatus {
                observation_state: "live".to_string(),
                active_inference_count: 1,
                idle_gpu: false,
                active_job_id: None,
                active_job_phase: None,
                active_job_progress: None,
                active_worker_pid: None,
                preemptions_total: 3,
                preempt_policy: crate::supervisor::PreemptPolicy::PreemptOnInference,
                auto_resume_idle_secs: 90,
                max_temp_celsius: Some(82),
                min_free_disk_gib: Some(8),
                max_power_mw: Some(15_000),
                max_wall_secs: Some(7200),
                auto_distill_enabled: false,
                auto_distill_last_status: None,
            },
            board_temp_celsius: Some(47),
            job_counts: JobPhaseCounts {
                planned: 1,
                running: 0,
                preempted: 2,
                succeeded: 4,
                rejected: 1,
                failed: 0,
                cancelled: 0,
            },
            promoted_slot: Some(PromotedSlotSummary {
                active_gguf: Some(PathBuf::from("/mnt/data/model.gguf")),
                active_sha256: Some("abc".to_string()),
                active_file_exists: true,
                rollback_available: true,
            }),
        };

        let json_val = snap.to_plugin_status_json();
        assert_eq!(json_val["preemptions_total"], 3);
        assert_eq!(json_val["board_temp_celsius"], 47);
        assert_eq!(json_val["job_counts"]["succeeded"], 4);
        assert_eq!(json_val["promoted_slot"]["rollback_available"], true);

        let prom = snap.to_prometheus_text();
        assert!(prom.contains("mesh_distill_up 1"));
        assert!(prom.contains("mesh_distill_idle_gpu 0"));
        assert!(prom.contains("mesh_distill_active_inferences 1"));
        assert!(prom.contains("mesh_distill_preemptions_total 3"));
        assert!(prom.contains("mesh_distill_board_temp_celsius 47"));
        assert!(prom.contains("mesh_distill_jobs{phase=\"succeeded\"} 4"));
        assert!(prom.contains("mesh_distill_jobs{phase=\"preempted\"} 2"));
        assert!(prom.contains("mesh_distill_promoted_slot_active 1"));
        assert!(prom.contains("mesh_distill_promoted_slot_rollback_available 1"));
        assert!(prom.contains("mesh_distill_guardrail_max_power_mw 15000"));
    }

    #[test]
    fn write_metrics_textfile_atomic_creates_parent_and_overwrites() {
        let dir = tempfile::tempdir().expect("tempdir");
        let target = dir.path().join("nested").join("mesh_distill.prom");
        write_metrics_textfile_atomic(&target, "mesh_distill_up 1\n").expect("write 1");
        assert_eq!(
            std::fs::read_to_string(&target).expect("read 1"),
            "mesh_distill_up 1\n"
        );
        write_metrics_textfile_atomic(&target, "mesh_distill_up 0\n").expect("write 2");
        assert_eq!(
            std::fs::read_to_string(&target).expect("read 2"),
            "mesh_distill_up 0\n"
        );
    }
}
