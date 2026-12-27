//! OS-level worker script path resolution, PID start-marker fingerprinting, and process-group reaping.

use std::path::{Path, PathBuf};
#[cfg(not(target_os = "linux"))]
use std::process::Stdio;
use std::time::{Duration, Instant};

use tokio::process::Child;
#[cfg(windows)]
use tokio::process::Command;

const REAP_TIMEOUT: Duration = Duration::from_secs(3);

/// Resolve a configured worker script path, preferring the packaged archive layout adjacent to the
/// running `mesh-distill` executable when `configured` is relative and present there.
#[must_use]
pub fn resolve_worker_script_path(configured: &Path) -> PathBuf {
    let exe = std::env::current_exe().ok();
    resolve_worker_script_path_from(configured, exe.as_deref().and_then(Path::parent))
}

/// Resolve a configured worker script path relative to an explicit executable directory first,
/// falling back to the current working directory.
#[must_use]
pub fn resolve_worker_script_path_from(configured: &Path, exe_dir: Option<&Path>) -> PathBuf {
    if configured.is_absolute() {
        return configured.to_path_buf();
    }
    if let Some(dir) = exe_dir {
        let beside_exe = dir.join(configured);
        if beside_exe.is_file() {
            return beside_exe;
        }
    }
    if configured.is_file()
        && let Ok(abs) = std::path::absolute(configured)
    {
        return abs;
    }
    configured.to_path_buf()
}

/// Confirmed outcome of cross-process worker-group termination.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum TerminationOutcome {
    /// Verified worker process group was signalled and exited.
    Terminated,
    /// Original worker had already exited (or its PID was recycled to an unrelated process).
    AlreadyExited,
}

#[cfg(target_os = "linux")]
fn parse_linux_proc_stat_bytes(raw: &[u8]) -> Option<(u8, i32, String)> {
    let pos = raw.windows(2).rposition(|w| w == b") ")?;
    let after = &raw[pos + 2..];
    let mut fields = after
        .split(u8::is_ascii_whitespace)
        .filter(|s| !s.is_empty());
    let state = *fields.next()?.first()?;
    let _ppid = fields.next()?;
    let pgrp_bytes = fields.next()?;
    let pgrp = std::str::from_utf8(pgrp_bytes).ok()?.parse::<i32>().ok()?;
    // Field 22 (`starttime`) is index 19 after `(comm) `; we already consumed indices 0, 1, 2.
    let start_bytes = fields.nth(16)?;
    let start = std::str::from_utf8(start_bytes).ok()?.to_string();
    (!start.is_empty()).then_some((state, pgrp, start))
}

#[cfg(target_os = "linux")]
fn linux_pgid_has_non_zombie(pgid: i32) -> Option<bool> {
    let entries = std::fs::read_dir("/proc").ok()?;
    let mut inconclusive = false;
    for entry_res in entries {
        let Ok(entry) = entry_res else {
            inconclusive = true;
            continue;
        };
        let name = entry.file_name();
        let Some(name_str) = name.to_str() else {
            continue;
        };
        if !name_str.bytes().all(|b| b.is_ascii_digit()) {
            continue;
        }
        let raw = match std::fs::read(entry.path().join("stat")) {
            Ok(raw) => raw,
            Err(err) if err.kind() == std::io::ErrorKind::NotFound => continue,
            Err(_) => {
                inconclusive = true;
                continue;
            }
        };
        let Some((state, proc_pgrp, _)) = parse_linux_proc_stat_bytes(&raw) else {
            inconclusive = true;
            continue;
        };
        if proc_pgrp == pgid && state != b'Z' && state != b'X' {
            return Some(true);
        }
    }
    if inconclusive { None } else { Some(false) }
}

#[cfg(unix)]
fn unix_pid_exists(pid: i32) -> bool {
    if pid <= 1 {
        return false;
    }
    // SAFETY: signal 0 probes existence of `pid` without delivering a signal.
    let rc = unsafe { libc::kill(pid, 0) };
    if rc != 0 {
        return std::io::Error::last_os_error().raw_os_error() == Some(libc::EPERM);
    }
    #[cfg(target_os = "linux")]
    if let Ok(raw) = std::fs::read(format!("/proc/{pid}/stat"))
        && let Some((state, _, _)) = parse_linux_proc_stat_bytes(&raw)
        && (state == b'Z' || state == b'X')
    {
        return false;
    }
    true
}

#[cfg(unix)]
fn unix_pgid_has_live_members(pgid: i32) -> bool {
    if pgid <= 1 {
        return false;
    }
    // SAFETY: signal 0 probes whether any process remains in process group `pgid`.
    let rc = unsafe { libc::kill(-pgid, 0) };
    if rc != 0 {
        return std::io::Error::last_os_error().raw_os_error() != Some(libc::ESRCH);
    }
    #[cfg(target_os = "linux")]
    {
        linux_pgid_has_non_zombie(pgid).unwrap_or(true)
    }
    #[cfg(not(target_os = "linux"))]
    {
        true
    }
}

/// Probe an OS-specific process-start fingerprint for `pid` to prevent PID-reuse mis-targeting.
#[must_use]
pub fn probe_worker_start_marker(pid: u32) -> Option<String> {
    #[cfg(target_os = "linux")]
    {
        let raw = std::fs::read(format!("/proc/{pid}/stat")).ok()?;
        let (state, _, start) = parse_linux_proc_stat_bytes(&raw)?;
        if state == b'Z' || state == b'X' {
            return None;
        }
        Some(start)
    }
    #[cfg(all(unix, not(target_os = "linux")))]
    {
        let out = std::process::Command::new("ps")
            .args(["-o", "lstart=", "-p", &pid.to_string()])
            .stdin(Stdio::null())
            .stderr(Stdio::null())
            .output()
            .ok()?;
        if !out.status.success() {
            return None;
        }
        let s = String::from_utf8_lossy(&out.stdout).trim().to_string();
        (!s.is_empty()).then_some(s)
    }
    #[cfg(windows)]
    {
        match windows_process_status(pid) {
            WindowsPidStatus::Alive(t) => Some(t.to_string()),
            WindowsPidStatus::Exited | WindowsPidStatus::AccessDenied => None,
        }
    }
    #[cfg(all(not(unix), not(windows)))]
    {
        let _ = pid;
        None
    }
}

#[cfg(windows)]
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum WindowsPidStatus {
    Alive(u64),
    Exited,
    AccessDenied,
}

#[cfg(windows)]
fn windows_process_status(pid: u32) -> WindowsPidStatus {
    #[repr(C)]
    #[derive(Default)]
    struct FileTime {
        low: u32,
        high: u32,
    }
    #[link(name = "kernel32")]
    unsafe extern "system" {
        fn OpenProcess(desired_access: u32, inherit_handle: i32, process_id: u32) -> usize;
        fn GetLastError() -> u32;
        fn GetExitCodeProcess(process: usize, exit_code: *mut u32) -> i32;
        fn GetProcessTimes(
            process: usize,
            creation: *mut FileTime,
            exit: *mut FileTime,
            kernel: *mut FileTime,
            user: *mut FileTime,
        ) -> i32;
        fn CloseHandle(object: usize) -> i32;
    }
    const PROCESS_QUERY_LIMITED_INFORMATION: u32 = 0x1000;
    const STILL_ACTIVE: u32 = 259;
    const ERROR_ACCESS_DENIED: u32 = 5;
    // SAFETY: `OpenProcess` with `PROCESS_QUERY_LIMITED_INFORMATION` reads kernel metadata only.
    let handle = unsafe { OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, 0, pid) };
    if handle == 0 {
        // SAFETY: `GetLastError` reads thread-local Win32 error state.
        let err = unsafe { GetLastError() };
        return if err == ERROR_ACCESS_DENIED {
            WindowsPidStatus::AccessDenied
        } else {
            WindowsPidStatus::Exited
        };
    }
    let mut exit_code = 0_u32;
    // SAFETY: `handle` is valid and `exit_code` is a valid stack local.
    let exit_ok = unsafe { GetExitCodeProcess(handle, &raw mut exit_code) };
    let mut creation = FileTime::default();
    let mut exit = FileTime::default();
    let mut kernel = FileTime::default();
    let mut user = FileTime::default();
    let ok = if exit_ok != 0 && exit_code == STILL_ACTIVE {
        // SAFETY: `handle` is a valid process handle and all four `FileTime` pointers are valid stack locals.
        unsafe {
            GetProcessTimes(
                handle,
                &raw mut creation,
                &raw mut exit,
                &raw mut kernel,
                &raw mut user,
            )
        }
    } else {
        0
    };
    // SAFETY: `handle` was returned by `OpenProcess` above and is closed once here.
    unsafe {
        let _ = CloseHandle(handle);
    }
    if ok == 0 {
        return WindowsPidStatus::Exited;
    }
    WindowsPidStatus::Alive((u64::from(creation.high) << 32) | u64::from(creation.low))
}

#[cfg(windows)]
fn windows_has_live_child_processes(parent_pid: u32) -> bool {
    const TH32CS_SNAPPROCESS: u32 = 0x0000_0002;
    const INVALID_HANDLE_VALUE: usize = usize::MAX;
    const MAX_PATH: usize = 260;

    #[repr(C)]
    struct ProcessEntry32W {
        dw_size: u32,
        cnt_usage: u32,
        th32_process_id: u32,
        th32_default_heap_id: usize,
        th32_module_id: u32,
        cnt_threads: u32,
        th32_parent_process_id: u32,
        pc_pri_class_base: i32,
        dw_flags: u32,
        sz_exe_file: [u16; MAX_PATH],
    }

    #[link(name = "kernel32")]
    unsafe extern "system" {
        fn CreateToolhelp32Snapshot(flags: u32, th32_process_id: u32) -> usize;
        fn Process32FirstW(snapshot: usize, lppe: *mut ProcessEntry32W) -> i32;
        fn Process32NextW(snapshot: usize, lppe: *mut ProcessEntry32W) -> i32;
        fn CloseHandle(object: usize) -> i32;
    }

    // SAFETY: `CreateToolhelp32Snapshot` with `TH32CS_SNAPPROCESS` takes a read-only process snapshot.
    let snap = unsafe { CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0) };
    if snap == 0 || snap == INVALID_HANDLE_VALUE {
        return true;
    }
    let Ok(struct_size) = u32::try_from(std::mem::size_of::<ProcessEntry32W>()) else {
        // SAFETY: `snap` is a valid snapshot handle returned above.
        unsafe {
            let _ = CloseHandle(snap);
        }
        return true;
    };
    let mut entry = ProcessEntry32W {
        dw_size: struct_size,
        cnt_usage: 0,
        th32_process_id: 0,
        th32_default_heap_id: 0,
        th32_module_id: 0,
        cnt_threads: 0,
        th32_parent_process_id: 0,
        pc_pri_class_base: 0,
        dw_flags: 0,
        sz_exe_file: [0; MAX_PATH],
    };
    let mut found_live = false;
    // SAFETY: `snap` is valid and `entry.dw_size` is initialized to `size_of::<ProcessEntry32W>()`.
    let mut has_entry = unsafe { Process32FirstW(snap, &raw mut entry) != 0 };
    while has_entry {
        if entry.th32_parent_process_id == parent_pid
            && entry.th32_process_id != parent_pid
            && windows_process_status(entry.th32_process_id) != WindowsPidStatus::Exited
        {
            found_live = true;
            break;
        }
        // SAFETY: `snap` and `entry` remain valid for subsequent iteration.
        has_entry = unsafe { Process32NextW(snap, &raw mut entry) != 0 };
    }
    // SAFETY: `snap` is closed once here.
    unsafe {
        let _ = CloseHandle(snap);
    }
    found_live
}

#[cfg(windows)]
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum TaskkillOutcome {
    Succeeded,
    NotFound,
    Failed,
}

#[cfg(windows)]
fn classify_taskkill_status(status: std::process::ExitStatus) -> TaskkillOutcome {
    if status.success() {
        TaskkillOutcome::Succeeded
    } else if status.code() == Some(128) {
        TaskkillOutcome::NotFound
    } else {
        TaskkillOutcome::Failed
    }
}

#[cfg(windows)]
fn run_taskkill_bounded_sync(pid: u32, deadline: Instant) -> std::io::Result<TaskkillOutcome> {
    let mut child = std::process::Command::new("taskkill")
        .args(["/F", "/T", "/PID", &pid.to_string()])
        .stdin(Stdio::null())
        .stdout(Stdio::null())
        .stderr(Stdio::null())
        .spawn()?;
    loop {
        if let Some(status) = child.try_wait()? {
            return Ok(classify_taskkill_status(status));
        }
        if Instant::now() >= deadline {
            let _ = child.kill();
            let _ = child.wait();
            return Err(std::io::Error::new(
                std::io::ErrorKind::TimedOut,
                format!("taskkill timed out for worker PID {pid}"),
            ));
        }
        std::thread::sleep(Duration::from_millis(20));
    }
}

#[cfg(windows)]
async fn run_taskkill_bounded_async(pid: u32, deadline: Instant) -> TaskkillOutcome {
    let remaining = deadline.saturating_duration_since(Instant::now());
    if remaining.is_zero() {
        return TaskkillOutcome::Failed;
    }
    let Ok(mut child) = Command::new("taskkill")
        .args(["/F", "/T", "/PID", &pid.to_string()])
        .stdin(Stdio::null())
        .stdout(Stdio::null())
        .stderr(Stdio::null())
        .kill_on_drop(true)
        .spawn()
    else {
        return TaskkillOutcome::Failed;
    };
    if let Ok(Ok(status)) = tokio::time::timeout(remaining, child.wait()).await {
        classify_taskkill_status(status)
    } else {
        let _ = child.start_kill();
        let _ = tokio::time::timeout(Duration::from_millis(250), child.wait()).await;
        TaskkillOutcome::Failed
    }
}

/// Check whether a recorded `(worker_pgid, worker_start_marker)` or `(owner_pid, owner_start_marker)`
/// still corresponds to a live process or process group.
#[must_use]
pub fn is_recorded_worker_live(pgid_or_pid: Option<u32>, expected_marker: Option<&str>) -> bool {
    let Some(pid) = pgid_or_pid else {
        return false;
    };
    match (probe_worker_start_marker(pid), expected_marker) {
        (Some(actual), Some(expected)) => actual == expected,
        (Some(_), None) => true,
        (None, _) => {
            #[cfg(unix)]
            if let Ok(raw) = i32::try_from(pid)
                && raw > 1
            {
                return unix_pid_exists(raw) || unix_pgid_has_live_members(raw);
            }
            #[cfg(windows)]
            {
                windows_process_status(pid) != WindowsPidStatus::Exited
            }
            #[cfg(not(windows))]
            false
        }
    }
}

#[cfg(unix)]
fn terminate_recorded_worker_group_unix(
    pgid_or_pid: u32,
    expected_marker: Option<&str>,
) -> std::io::Result<TerminationOutcome> {
    let Ok(pgid) = i32::try_from(pgid_or_pid) else {
        return Err(std::io::Error::new(
            std::io::ErrorKind::InvalidInput,
            format!("invalid worker process group ID {pgid_or_pid}"),
        ));
    };
    if pgid <= 1 {
        return Err(std::io::Error::new(
            std::io::ErrorKind::InvalidInput,
            format!("refusing to signal reserved PGID {pgid}"),
        ));
    }
    match (probe_worker_start_marker(pgid_or_pid), expected_marker) {
        (Some(actual), Some(expected)) if actual != expected => {
            return Ok(TerminationOutcome::AlreadyExited);
        }
        (None, Some(_)) => {
            if unix_pid_exists(pgid) {
                return Err(std::io::Error::new(
                    std::io::ErrorKind::PermissionDenied,
                    format!(
                        "cannot verify start marker of live leader PID {pgid}; refusing to signal unverified process group"
                    ),
                ));
            }
            if !unix_pgid_has_live_members(pgid) {
                return Ok(TerminationOutcome::AlreadyExited);
            }
        }
        (None, None) => {
            if !unix_pgid_has_live_members(pgid) {
                return Ok(TerminationOutcome::AlreadyExited);
            }
        }
        (Some(_), _) => {}
    }
    // SAFETY: `pgid` was verified against `expected_marker` (or its leader already exited while
    // POSIX reserves `pgid` for its descendants) and spawned with `process_group(0)`.
    let rc = unsafe { libc::kill(-pgid, libc::SIGKILL) };
    if rc != 0 {
        let err = std::io::Error::last_os_error();
        if err.raw_os_error() == Some(libc::ESRCH) {
            return Ok(TerminationOutcome::AlreadyExited);
        }
        return Err(err);
    }
    let deadline = Instant::now() + REAP_TIMEOUT;
    while Instant::now() < deadline {
        if !unix_pgid_has_live_members(pgid) {
            return Ok(TerminationOutcome::Terminated);
        }
        std::thread::sleep(Duration::from_millis(20));
    }
    Err(std::io::Error::new(
        std::io::ErrorKind::TimedOut,
        format!("worker process group {pgid} did not exit within {REAP_TIMEOUT:?}"),
    ))
}

#[cfg(windows)]
fn terminate_recorded_worker_group_windows(
    pgid_or_pid: u32,
    expected_marker: Option<&str>,
) -> std::io::Result<TerminationOutcome> {
    match (windows_process_status(pgid_or_pid), expected_marker) {
        (WindowsPidStatus::Alive(actual), Some(expected)) if actual.to_string() != expected => {
            return Ok(TerminationOutcome::AlreadyExited);
        }
        (WindowsPidStatus::AccessDenied, Some(_)) => {
            return Err(std::io::Error::new(
                std::io::ErrorKind::PermissionDenied,
                format!(
                    "cannot verify start marker of live Windows PID {pgid_or_pid}; refusing to signal"
                ),
            ));
        }
        (WindowsPidStatus::Exited, _) => {
            if !windows_has_live_child_processes(pgid_or_pid) {
                return Ok(TerminationOutcome::AlreadyExited);
            }
            return Err(std::io::Error::other(format!(
                "worker PID {pgid_or_pid} exited but descendant processes are still running"
            )));
        }
        (WindowsPidStatus::Alive(_) | WindowsPidStatus::AccessDenied, _) => {}
    }
    let deadline = Instant::now() + REAP_TIMEOUT;
    let outcome = run_taskkill_bounded_sync(pgid_or_pid, deadline)?;
    let tree_ok = match outcome {
        TaskkillOutcome::Succeeded => true,
        TaskkillOutcome::NotFound => !windows_has_live_child_processes(pgid_or_pid),
        TaskkillOutcome::Failed => false,
    };
    if !tree_ok {
        return Err(std::io::Error::other(format!(
            "taskkill failed to confirm tree termination for worker PID {pgid_or_pid}"
        )));
    }
    while Instant::now() < deadline {
        if windows_process_status(pgid_or_pid) == WindowsPidStatus::Exited
            && !windows_has_live_child_processes(pgid_or_pid)
        {
            return Ok(TerminationOutcome::Terminated);
        }
        std::thread::sleep(Duration::from_millis(20));
    }
    Err(std::io::Error::new(
        std::io::ErrorKind::TimedOut,
        format!("worker PID {pgid_or_pid} did not exit within {REAP_TIMEOUT:?}"),
    ))
}

/// Verify and terminate an external worker process group recorded on disk (CLI `job cancel`).
///
/// # Errors
///
/// Returns [`std::io::Error`] if identity verification fails for a still-live leader, signalling
/// fails (e.g. `EPERM`), or the group remains alive past the reap timeout so callers preserve
/// `worker_pgid` for retry rather than falsely reporting cancellation.
pub fn terminate_recorded_worker_group(
    pgid_or_pid: u32,
    expected_marker: Option<&str>,
) -> std::io::Result<TerminationOutcome> {
    #[cfg(unix)]
    {
        terminate_recorded_worker_group_unix(pgid_or_pid, expected_marker)
    }
    #[cfg(windows)]
    {
        terminate_recorded_worker_group_windows(pgid_or_pid, expected_marker)
    }
    #[cfg(all(not(unix), not(windows)))]
    {
        let _ = (pgid_or_pid, expected_marker);
        Ok(TerminationOutcome::AlreadyExited)
    }
}

#[cfg(unix)]
async fn wait_for_process_group_exit(pgid: i32, deadline: Instant) -> bool {
    loop {
        if !unix_pgid_has_live_members(pgid) {
            return true;
        }
        if Instant::now() >= deadline {
            return false;
        }
        tokio::time::sleep(Duration::from_millis(20)).await;
    }
}

/// Reap any remaining process-group descendants after the direct worker child has already been
/// reaped (e.g., coordinator exited or crashed leaving child trainer subprocesses alive).
pub(crate) async fn reap_exited_process_group(pid: Option<u32>) -> bool {
    let Some(raw_pid) = pid else {
        return true;
    };
    #[cfg(unix)]
    {
        let Some(group_id) = i32::try_from(raw_pid).ok().filter(|&p| p > 1) else {
            return true;
        };
        if !unix_pgid_has_live_members(group_id) {
            return true;
        }
        // SAFETY: `group_id` was the isolated worker's dedicated process group; its leader already
        // exited so POSIX reserves `group_id` exclusively for remaining descendants in the group.
        unsafe {
            let _ = libc::kill(-group_id, libc::SIGKILL);
        }
        wait_for_process_group_exit(group_id, Instant::now() + REAP_TIMEOUT).await
    }
    #[cfg(windows)]
    {
        if !windows_has_live_child_processes(raw_pid) {
            return true;
        }
        let deadline = Instant::now() + REAP_TIMEOUT;
        let outcome = run_taskkill_bounded_async(raw_pid, deadline).await;
        if outcome == TaskkillOutcome::Failed {
            return false;
        }
        while windows_has_live_child_processes(raw_pid) {
            if Instant::now() >= deadline {
                return false;
            }
            tokio::time::sleep(Duration::from_millis(20)).await;
        }
        true
    }
    #[cfg(all(not(unix), not(windows)))]
    {
        let _ = raw_pid;
        true
    }
}

/// Gracefully terminate (`SIGTERM` on Unix) then force-kill a worker process group, returning
/// `true` only when both the direct child and all process-group descendants are confirmed exited.
pub(crate) async fn reap_process_group_graceful(
    pid: Option<u32>,
    child: Child,
    grace: Duration,
) -> bool {
    #[cfg(unix)]
    let mut child = child;
    #[cfg(unix)]
    if let Some(raw_pid) = pid
        && let Ok(pgid) = i32::try_from(raw_pid)
        && pgid > 1
    {
        // SAFETY: `child` was spawned with `process_group(0)`, so `-pgid` signals only the worker group.
        unsafe {
            let _ = libc::kill(-pgid, libc::SIGTERM);
        }
        let deadline = Instant::now() + grace;
        if let Ok(Ok(_)) = tokio::time::timeout(grace, child.wait()).await
            && wait_for_process_group_exit(pgid, deadline).await
        {
            return true;
        }
    }
    #[cfg(not(unix))]
    let _ = grace;
    reap_process_group(pid, child).await
}

/// Force-kill and reap a worker process group, returning `true` only when termination of both the
/// direct child and any process-group descendants is confirmed within `REAP_TIMEOUT`.
pub(crate) async fn reap_process_group(pid: Option<u32>, mut child: Child) -> bool {
    let deadline = Instant::now() + REAP_TIMEOUT;
    #[cfg(windows)]
    let tree_kill_confirmed = if let Some(raw_pid) = pid {
        match run_taskkill_bounded_async(raw_pid, deadline).await {
            TaskkillOutcome::Succeeded => true,
            TaskkillOutcome::NotFound => !windows_has_live_child_processes(raw_pid),
            TaskkillOutcome::Failed => false,
        }
    } else {
        true
    };
    #[cfg(all(not(unix), not(windows)))]
    let _ = pid;
    #[cfg(unix)]
    let pgid_opt = pid
        .and_then(|raw| i32::try_from(raw).ok())
        .filter(|&p| p > 1);
    #[cfg(unix)]
    if let Some(pgid) = pgid_opt {
        // SAFETY: `child` was spawned with `process_group(0)`, so `pgid == raw_pid` names the
        // isolated worker's dedicated process group; sending SIGKILL to `-pgid` terminates both
        // the Python coordinator and any CUDA child workers without signalling our own group.
        unsafe {
            let _ = libc::kill(-pgid, libc::SIGKILL);
        }
    }
    let _ = child.start_kill();
    let child_reaped = matches!(
        tokio::time::timeout(
            deadline.saturating_duration_since(Instant::now()),
            child.wait()
        )
        .await,
        Ok(Ok(_))
    );
    drop(child);
    if !child_reaped {
        return false;
    }
    #[cfg(unix)]
    if let Some(pgid) = pgid_opt {
        return wait_for_process_group_exit(pgid, deadline).await;
    }
    #[cfg(windows)]
    {
        if !tree_kill_confirmed {
            return false;
        }
        if let Some(raw_pid) = pid {
            while windows_process_status(raw_pid) != WindowsPidStatus::Exited
                || windows_has_live_child_processes(raw_pid)
            {
                if Instant::now() >= deadline {
                    return false;
                }
                tokio::time::sleep(Duration::from_millis(20)).await;
            }
        }
    }
    true
}

#[cfg(test)]
mod tests {
    use super::*;

    #[cfg(target_os = "linux")]
    #[test]
    fn parse_linux_proc_stat_handles_non_utf8_comm_and_zombies() {
        let mut raw = b"12345 (bad-\xff-name (1)) Z 1 12345 12345 0 -1 4194304 0 0 0 0 0 0 0 0 20 0 1 0 987654 0 0\n".to_vec();
        let (state, pgrp, start) = parse_linux_proc_stat_bytes(&raw).expect("parse stat");
        assert_eq!(state, b'Z');
        assert_eq!(pgrp, 12345);
        assert_eq!(start, "987654");

        // Replace Z with S (sleeping)
        let z_pos = raw.iter().position(|&b| b == b'Z').expect("Z");
        raw[z_pos] = b'S';
        let (state2, pgrp2, start2) = parse_linux_proc_stat_bytes(&raw).expect("parse stat S");
        assert_eq!(state2, b'S');
        assert_eq!(pgrp2, 12345);
        assert_eq!(start2, "987654");
    }

    #[test]
    fn is_recorded_worker_live_recognizes_current_process_and_rejects_mismatched_marker() {
        let my_pid = std::process::id();
        let marker = probe_worker_start_marker(my_pid);
        assert!(is_recorded_worker_live(Some(my_pid), marker.as_deref()));
        if marker.is_some() {
            assert!(!is_recorded_worker_live(Some(my_pid), Some("wrong-marker")));
        }
    }
}
