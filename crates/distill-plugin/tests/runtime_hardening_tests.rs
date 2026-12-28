//! Integration tests for CLI config precedence, deferred job-store init, and admission shutdown.

use std::fs;
use std::path::PathBuf;
use std::process::{Command, Output};
use std::time::Duration;

use anyhow::Result;
use distill_core::{JobSpec, JobStore};
use mesh_distill::supervisor::{PreemptPolicy, TrainerSupervisor};
use tempfile::tempdir;

fn run_cli(args: &[&str], envs: &[(&str, &str)]) -> Output {
    let mut cmd = Command::new(env!("CARGO_BIN_EXE_mesh-distill"));
    cmd.env_remove("MESH_DISTILL_AUTO_RESUME_IDLE_SECS")
        .args(args);
    for (k, v) in envs {
        cmd.env(k, v);
    }
    cmd.output().expect("execute mesh-distill")
}

fn python_bin() -> PathBuf {
    if cfg!(windows) {
        PathBuf::from("python")
    } else {
        PathBuf::from("python3")
    }
}

#[test]
fn cli_init_config_honours_default_both_flag_positions_and_env() {
    let parse_auto_resume = |args: &[&str], envs: &[(&str, &str)]| -> i64 {
        let out = run_cli(args, envs);
        assert!(
            out.status.success(),
            "init-config failed: {}",
            String::from_utf8_lossy(&out.stderr)
        );
        let parsed: toml::Value =
            toml::from_str(&String::from_utf8_lossy(&out.stdout)).expect("parse init-config toml");
        parsed["plugin"][0]["settings"]["auto_resume_idle_secs"]
            .as_integer()
            .expect("auto_resume_idle_secs integer")
    };

    assert_eq!(parse_auto_resume(&["init-config"], &[]), 90);
    assert_eq!(
        parse_auto_resume(&["--auto-resume-idle-secs", "45", "init-config"], &[]),
        45
    );
    assert_eq!(
        parse_auto_resume(&["init-config", "--auto-resume-idle-secs", "45"], &[]),
        45
    );
    assert_eq!(
        parse_auto_resume(
            &["init-config"],
            &[("MESH_DISTILL_AUTO_RESUME_IDLE_SECS", "45")],
        ),
        45
    );
    assert_eq!(
        parse_auto_resume(&["--auto-resume-idle-secs", "0", "init-config"], &[]),
        0
    );
}

#[test]
fn cli_distill_insufficient_yield_with_jobs_dir_inside_work_dir_leaves_work_dir_untouched() {
    let dir = tempdir().expect("tempdir");
    let tasks = dir.path().join("tasks.jsonl");
    let cap = dir.path().join("turns.jsonl");
    fs::write(
        &tasks,
        r#"{"id":"t-1","split":"train","task_type":"exec","exec_kind":"sql","schema_mode":"plan_first","prompt":"Return 1","public_cases":[{"setup_sql":"SELECT 1;","expected":[[1]]}],"hidden_cases":[]}"#,
    )
    .expect("write tasks");
    fs::write(&cap, "").expect("write empty capture");

    let work_dir = dir.path().join("fresh-work");
    let jobs_dir = work_dir.join("jobs");
    let out = run_cli(
        &[
            "--jobs-dir",
            jobs_dir.to_str().expect("jobs_dir"),
            "distill",
            "--capture",
            cap.to_str().expect("cap"),
            "--tasks",
            tasks.to_str().expect("tasks"),
            "--work-dir",
            work_dir.to_str().expect("work_dir"),
            "--min-examples",
            "1",
            "--json",
        ],
        &[],
    );
    assert!(!out.status.success());
    assert!(
        !work_dir.exists(),
        "insufficient-yield distill must not create work_dir or nested jobs_dir"
    );
}

#[tokio::test]
async fn dropping_start_job_future_mid_admission_does_not_hang_shutdown_or_orphan_worker()
-> Result<()> {
    let dir = tempdir()?;
    let store = JobStore::open(dir.path().join("jobs"))?;
    let sleep_worker = dir.path().join("sleep_worker.py");
    fs::write(
        &sleep_worker,
        "import sys, time\nsys.stdin.readline()\ntime.sleep(30)\n",
    )?;
    let sup = TrainerSupervisor::new(
        store.clone(),
        python_bin(),
        sleep_worker,
        PreemptPolicy::AllowConcurrent,
    );
    let planned = store.plan(JobSpec::new(
        "Qwen/Qwen3-4B".into(),
        dir.path().join("sft.jsonl"),
        dir.path().join("out"),
    ))?;

    // Drop start_job mid-flight (simulating Ctrl-C cancelling a select! branch).
    {
        let start_fut = sup.start_job(&planned.id);
        tokio::pin!(start_fut);
        let _ = tokio::time::timeout(Duration::from_millis(5), &mut start_fut).await;
    }

    // Shutdown must settle promptly without deadlocking on a leaked `admitting` reservation.
    tokio::time::timeout(Duration::from_secs(10), sup.shutdown())
        .await
        .expect("shutdown must not hang after dropped start_job future");
    let st = sup.status().await;
    assert!(st.active_job_id.is_none());
    assert!(st.active_worker_pid.is_none());
    Ok(())
}
