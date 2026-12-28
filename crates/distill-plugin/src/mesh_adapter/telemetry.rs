//! Background `local_inference_observation.v1` preemptor and `plugin_status.v1` publisher tasks.

use std::fmt;
use std::sync::Arc;
use std::time::{Duration, Instant};

use distill_core::JobPhase;
use distill_export::inspect_promoted_slot;
use mesh_llm_plugin::PluginContext;
use mesh_llm_plugin::inference_observation::{InferenceObservationFeed, InferenceObservationItem};
use serde_json::{Value, json};
use tokio::sync::Mutex;
use tokio::task::JoinHandle;

use crate::hw_probe::probe_max_temp_celsius;
use crate::paths::default_promoted_slot_dir;
use crate::supervisor::TrainerSupervisor;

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

fn collect_status_telemetry(
    supervisor: &TrainerSupervisor,
    probe_temp: bool,
) -> (Value, Option<Value>, Option<u32>) {
    let mut counts = json!({
        "planned": 0_usize,
        "running": 0_usize,
        "preempted": 0_usize,
        "succeeded": 0_usize,
        "rejected": 0_usize,
        "failed": 0_usize,
        "cancelled": 0_usize,
    });
    if let Ok(store) = supervisor.open_store()
        && let Ok(jobs) = store.list()
    {
        let (
            mut planned,
            mut running,
            mut preempted,
            mut succeeded,
            mut rejected,
            mut failed,
            mut cancelled,
        ) = (
            0_usize, 0_usize, 0_usize, 0_usize, 0_usize, 0_usize, 0_usize,
        );
        for j in jobs {
            match j.phase {
                JobPhase::Planned => planned += 1,
                JobPhase::RunningSft
                | JobPhase::RunningDpo
                | JobPhase::ExportingGguf
                | JobPhase::EvaluatingGate => running += 1,
                JobPhase::Preempted => preempted += 1,
                JobPhase::Succeeded => succeeded += 1,
                JobPhase::RejectedByGate => rejected += 1,
                JobPhase::Failed => failed += 1,
                JobPhase::Cancelled => cancelled += 1,
            }
        }
        counts = json!({
            "planned": planned,
            "running": running,
            "preempted": preempted,
            "succeeded": succeeded,
            "rejected": rejected,
            "failed": failed,
            "cancelled": cancelled,
        });
    }
    let slot_summary = inspect_promoted_slot(default_promoted_slot_dir(), false)
        .ok()
        .filter(|s| s.has_active)
        .map(|s| {
            json!({
                "active_gguf": s.active_gguf,
                "active_sha256": s.active_sha256,
                "active_file_exists": s.active_file_exists,
                "rollback_available": s.rollback_available,
            })
        });
    let temp_c = probe_temp.then(probe_max_temp_celsius).flatten();
    (counts, slot_summary, temp_c)
}

pub(super) fn spawn_status_publisher(
    mut context: PluginContext<'static>,
    supervisor: TrainerSupervisor,
    mut stop_rx: tokio::sync::watch::Receiver<bool>,
) -> JoinHandle<()> {
    tokio::spawn(async move {
        let notify = supervisor.status_notifier();
        let mut last_publish: Option<Instant> = None;
        let mut cached_temp: Option<(Instant, Option<u32>)> = None;
        loop {
            if *stop_rx.borrow() {
                let _ = context.withdraw_status().await;
                return;
            }
            if let Some(prev) = last_publish {
                let wait = STATUS_MIN_PUBLISH_GAP.saturating_sub(prev.elapsed());
                if !wait.is_zero() {
                    tokio::select! {
                        biased;
                        () = wait_for_latched_stop(&mut stop_rx) => {
                            let _ = context.withdraw_status().await;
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
                    let _ = context.withdraw_status().await;
                    return;
                }
                res = telemetry_fut => res.unwrap_or_else(|_| (json!({}), None, None)),
            };
            let board_temp_celsius = if should_probe_temp {
                cached_temp = Some((Instant::now(), probed_temp));
                probed_temp
            } else {
                cached_temp.and_then(|(_, t)| t)
            };
            let payload = json!({
                "version": VERSION,
                "observation_state": st.observation_state,
                "idle_gpu": st.idle_gpu,
                "active_inference_count": st.active_inference_count,
                "active_job_id": st.active_job_id,
                "active_job_phase": st.active_job_phase,
                "active_job_progress": st.active_job_progress,
                "active_worker_pid": st.active_worker_pid,
                "preemptions_total": st.preemptions_total,
                "auto_resume_idle_secs": st.auto_resume_idle_secs,
                "max_temp_celsius": st.max_temp_celsius,
                "min_free_disk_gib": st.min_free_disk_gib,
                "max_power_mw": st.max_power_mw,
                "max_wall_secs": st.max_wall_secs,
                "board_temp_celsius": board_temp_celsius,
                "job_counts": job_counts,
                "promoted_slot": promoted_slot,
            });
            if let Err(err) = context.publish_status(&payload, STATUS_FRESH_FOR).await {
                tracing::debug!("plugin_status.v1 publish skipped: {err}");
            }
            last_publish = Some(Instant::now());

            tokio::select! {
                biased;
                () = wait_for_latched_stop(&mut stop_rx) => {
                    let _ = context.withdraw_status().await;
                    return;
                }
                () = &mut notified => {}
                () = tokio::time::sleep(STATUS_HEARTBEAT_INTERVAL) => {}
            }
        }
    })
}
