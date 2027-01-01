//! Deterministic credential/PII redaction and `#3298` capture retention/pruning (`#2575`).

use std::fmt;
use std::fs::{self, File, OpenOptions};
use std::io::{BufRead, BufReader, Seek, SeekFrom, Write};
use std::path::Path;
use std::str::FromStr;
use std::sync::LazyLock;
use std::time::{SystemTime, UNIX_EPOCH};

use regex::Regex;
use serde::{Deserialize, Serialize};
use serde_json::Value;

use crate::capture::CapturePrepError;
use crate::schema::ChatMessage;

/// How `prepare` handles credentials/secrets detected in `#3298` capture turns.
#[derive(Debug, Clone, Copy, Default, PartialEq, Eq, Hash, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum SecretPolicy {
    /// Replace detected secrets in-place with `[REDACTED_SECRET]` (default).
    #[default]
    Redact,
    /// Skip any turn whose messages or DPO drafts contain a detected secret.
    Drop,
    /// Disable secret scanning and pass text through unchanged.
    Off,
}

impl SecretPolicy {
    /// Canonical lowercase name used in CLI arguments and JSON manifests.
    #[must_use]
    pub const fn as_str(self) -> &'static str {
        match self {
            Self::Redact => "redact",
            Self::Drop => "drop",
            Self::Off => "off",
        }
    }
}

impl fmt::Display for SecretPolicy {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.write_str(self.as_str())
    }
}

impl FromStr for SecretPolicy {
    type Err = String;

    fn from_str(s: &str) -> Result<Self, Self::Err> {
        match s.trim().to_ascii_lowercase().as_str() {
            "redact" => Ok(Self::Redact),
            "drop" => Ok(Self::Drop),
            "off" | "none" => Ok(Self::Off),
            other => Err(format!(
                "invalid secret_policy `{other}` (expected `redact`, `drop`, or `off`)"
            )),
        }
    }
}

struct SecretRule {
    regex: Regex,
    replacement: &'static str,
}

static SECRET_RULES: LazyLock<Vec<SecretRule>> = LazyLock::new(|| {
    let defs: &[(&str, &str)] = &[
        (
            r"-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z0-9 ]*PRIVATE KEY-----",
            "[REDACTED_PRIVATE_KEY]",
        ),
        (
            r#"(?i)\b(authorization["']?\s*:\s*["']?(?:bearer|basic)\s+)([A-Za-z0-9._~+/=-]{12,})"#,
            "${1}[REDACTED_SECRET]",
        ),
        (
            r"\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b",
            "[REDACTED_JWT]",
        ),
        (
            r"\b(?:sk-ant-[A-Za-z0-9_-]{16,}|sk-(?:proj-|live-|test-)?[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|glpat-[A-Za-z0-9_-]{20,}|hf_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|xox[baprs]-[A-Za-z0-9-]{10,})\b",
            "[REDACTED_SECRET]",
        ),
    ];
    defs.iter()
        .map(|(pat, repl)| SecretRule {
            regex: Regex::new(pat).expect("compiled static secret regex"),
            replacement: repl,
        })
        .collect()
});

static CREDENTIAL_ASSIGN_RULES: LazyLock<[Regex; 3]> = LazyLock::new(|| {
    [
        // Double-quoted credential values (allowing punctuation, spaces, and backslash escapes).
        Regex::new(
            r#"(?i)\b((?:api[_-]?key|(?:aws[_-]?)?secret[_-]?access[_-]?key|secret[_-]?key|access[_-]?token|auth[_-]?token|refresh[_-]?token|client[_-]?secret|password|passwd)["']?\s*[:=]\s*")((?:[^"\\\r\n]|\\.){8,})(")"#,
        )
        .expect("compiled double-quoted credential regex"),
        // Single-quoted credential values (allowing punctuation, spaces, and backslash escapes).
        Regex::new(
            r"(?i)\b((?:api[_-]?key|(?:aws[_-]?)?secret[_-]?access[_-]?key|secret[_-]?key|access[_-]?token|auth[_-]?token|refresh[_-]?token|client[_-]?secret|password|passwd)[\x22']?\s*[:=]\s*')((?:[^'\\\r\n]|\\.){8,})(')",
        )
        .expect("compiled single-quoted credential regex"),
        // Unquoted credential values (match complete redaction marker first so re-scans stay idempotent).
        Regex::new(
            r#"(?i)\b((?:api[_-]?key|(?:aws[_-]?)?secret[_-]?access[_-]?key|secret[_-]?key|access[_-]?token|auth[_-]?token|refresh[_-]?token|client[_-]?secret|password|passwd)["']?\s*[:=]\s*)(\[REDACTED_SECRET\]|[^\s"',;)}\]]{12,})()"#,
        )
        .expect("compiled unquoted credential regex"),
    ]
});

fn redact_credential_assignments(input: &str) -> (String, usize) {
    let mut current = input.to_string();
    let mut hits = 0_usize;
    for regex in CREDENTIAL_ASSIGN_RULES.iter() {
        let mut rule_hits = 0_usize;
        let replaced = regex.replace_all(&current, |caps: &regex::Captures<'_>| {
            let val = &caps[2];
            if val == "[REDACTED_SECRET]" {
                return caps[0].to_string();
            }
            rule_hits += 1;
            format!("{}[REDACTED_SECRET]{}", &caps[1], &caps[3])
        });
        if rule_hits > 0 {
            hits += rule_hits;
            current = replaced.into_owned();
        }
    }
    (current, hits)
}

fn has_credential_assignment(input: &str) -> bool {
    CREDENTIAL_ASSIGN_RULES.iter().any(|regex| {
        regex
            .captures_iter(input)
            .any(|caps| &caps[2] != "[REDACTED_SECRET]")
    })
}

static EMAIL_REGEX: LazyLock<Regex> = LazyLock::new(|| {
    Regex::new(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b")
        .expect("compiled static email regex")
});

/// Scrub high-confidence credentials (and optionally email addresses) from `input`.
/// Returns `(scrubbed_text, match_count)`.
#[must_use]
pub fn redact_text(input: &str, redact_emails: bool) -> (String, usize) {
    let mut current = input.to_string();
    let mut total_hits = 0_usize;
    for rule in SECRET_RULES.iter() {
        let hits = rule.regex.find_iter(&current).count();
        if hits > 0 {
            total_hits += hits;
            current = rule
                .regex
                .replace_all(&current, rule.replacement)
                .into_owned();
        }
    }
    let (after_assign, assign_hits) = redact_credential_assignments(&current);
    if assign_hits > 0 {
        total_hits += assign_hits;
        current = after_assign;
    }
    if redact_emails {
        let hits = EMAIL_REGEX.find_iter(&current).count();
        if hits > 0 {
            total_hits += hits;
            current = EMAIL_REGEX
                .replace_all(&current, "[REDACTED_EMAIL]")
                .into_owned();
        }
    }
    (current, total_hits)
}

/// Return `true` iff `input` matches any secret rule (or email rule when `check_emails == true`).
#[must_use]
pub fn text_has_secrets(input: &str, check_emails: bool) -> bool {
    if SECRET_RULES.iter().any(|r| r.regex.is_match(input)) || has_credential_assignment(input) {
        return true;
    }
    check_emails && EMAIL_REGEX.is_match(input)
}

/// Scrub all chat message contents in place and return the total number of redactions applied.
pub fn redact_messages(messages: &mut [ChatMessage], redact_emails: bool) -> usize {
    let mut total = 0_usize;
    for msg in messages {
        let (scrubbed, hits) = redact_text(&msg.content, redact_emails);
        if hits > 0 {
            msg.content = scrubbed;
            total += hits;
        }
    }
    total
}

/// Return `true` if any message in `messages` contains a detected secret (or email if enabled).
#[must_use]
pub fn messages_have_secrets(messages: &[ChatMessage], check_emails: bool) -> bool {
    messages
        .iter()
        .any(|m| text_has_secrets(&m.content, check_emails))
}

const MAX_JSON_REDACT_DEPTH: usize = 8;

fn json_string_maybe_container(s: &str) -> bool {
    let trimmed = s.trim();
    (trimmed.starts_with('{') && trimmed.ends_with('}'))
        || (trimmed.starts_with('[') && trimmed.ends_with(']'))
}

fn kv_pair_has_secret(key: &str, val: &str, check_emails: bool) -> bool {
    let Ok(serialized) = serde_json::to_string(&serde_json::json!({ key: val })) else {
        return false;
    };
    text_has_secrets(&serialized, check_emails)
}

fn redact_kv_pair_value(key: &str, val: &str, redact_emails: bool) -> Option<(String, usize)> {
    let serialized = serde_json::to_string(&serde_json::json!({ key: val })).ok()?;
    let (scrubbed, hits) = redact_text(&serialized, redact_emails);
    if hits == 0 {
        return None;
    }
    if let Ok(Value::Object(mut map)) = serde_json::from_str::<Value>(&scrubbed)
        && let Some(Value::String(new_val)) = map.remove(key)
    {
        return Some((new_val, hits));
    }
    Some(("[REDACTED_SECRET]".to_string(), hits))
}

fn value_has_secrets_inner(value: &Value, check_emails: bool, depth: usize) -> bool {
    match value {
        Value::String(s) => {
            if text_has_secrets(s, check_emails) {
                return true;
            }
            if depth < MAX_JSON_REDACT_DEPTH
                && json_string_maybe_container(s)
                && let Ok(nested) = serde_json::from_str::<Value>(s.trim())
            {
                return value_has_secrets_inner(&nested, check_emails, depth + 1);
            }
            false
        }
        Value::Array(arr) => arr
            .iter()
            .any(|item| value_has_secrets_inner(item, check_emails, depth + 1)),
        Value::Object(map) => map.iter().any(|(k, v)| {
            text_has_secrets(k, check_emails)
                || v.as_str()
                    .is_some_and(|s| kv_pair_has_secret(k, s, check_emails))
                || value_has_secrets_inner(v, check_emails, depth + 1)
        }),
        Value::Null | Value::Bool(_) | Value::Number(_) => false,
    }
}

/// Return `true` if any string, object key, key-value credential pair, or nested JSON-encoded
/// string inside `value` matches a secret (or email) rule.
#[must_use]
pub fn value_has_secrets(value: &Value, check_emails: bool) -> bool {
    value_has_secrets_inner(value, check_emails, 0)
}

fn redact_json_value_inner(value: &mut Value, redact_emails: bool, depth: usize) -> usize {
    match value {
        Value::String(s) => {
            let mut hits = 0_usize;
            if depth < MAX_JSON_REDACT_DEPTH
                && json_string_maybe_container(s)
                && let Ok(mut nested) = serde_json::from_str::<Value>(s.trim())
            {
                let nested_hits = redact_json_value_inner(&mut nested, redact_emails, depth + 1);
                if nested_hits > 0
                    && let Ok(reserialized) = serde_json::to_string(&nested)
                {
                    *s = reserialized;
                    hits += nested_hits;
                }
            }
            let (scrubbed, direct_hits) = redact_text(s, redact_emails);
            if direct_hits > 0 {
                *s = scrubbed;
                hits += direct_hits;
            }
            hits
        }
        Value::Array(arr) => arr
            .iter_mut()
            .map(|item| redact_json_value_inner(item, redact_emails, depth + 1))
            .sum(),
        Value::Object(map) => {
            let mut total = 0_usize;
            let entries: Vec<(String, Value)> = std::mem::take(map).into_iter().collect();
            for (k, mut v) in entries {
                let (clean_key, key_hits) = redact_text(&k, redact_emails);
                total += key_hits;
                if let Value::String(ref mut sv) = v {
                    if depth < MAX_JSON_REDACT_DEPTH
                        && json_string_maybe_container(sv)
                        && let Ok(mut nested) = serde_json::from_str::<Value>(sv.trim())
                    {
                        let nested_hits =
                            redact_json_value_inner(&mut nested, redact_emails, depth + 1);
                        if nested_hits > 0
                            && let Ok(reserialized) = serde_json::to_string(&nested)
                        {
                            *sv = reserialized;
                            total += nested_hits;
                        }
                    }
                    if let Some((new_val, kv_hits)) = redact_kv_pair_value(&k, sv, redact_emails) {
                        *sv = new_val;
                        total += kv_hits;
                    }
                    let (scrubbed, direct_hits) = redact_text(sv, redact_emails);
                    if direct_hits > 0 {
                        *sv = scrubbed;
                        total += direct_hits;
                    }
                } else {
                    total += redact_json_value_inner(&mut v, redact_emails, depth + 1);
                }
                map.insert(clean_key, v);
            }
            total
        }
        Value::Null | Value::Bool(_) | Value::Number(_) => 0,
    }
}

/// Recursively scrub secrets (and optionally emails) across all string values, object keys,
/// key-value credential fields, and JSON-encoded string payloads within `value`.
pub fn redact_json_value(value: &mut Value, redact_emails: bool) -> usize {
    redact_json_value_inner(value, redact_emails, 0)
}

const MAX_CAPTURE_SAMPLE_PREVIEWS: usize = 5;
const MAX_PREVIEW_CHARS: usize = 180;

/// Sanitized preview of one captured `#3298` turn (secrets redacted, text bounded).
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct CaptureSamplePreview {
    /// 1-indexed non-empty line number in the capture file.
    pub line_number: usize,
    /// Truncated, secret-redacted user prompt excerpt.
    pub prompt_preview: String,
    /// Truncated, secret-redacted final assistant response excerpt.
    pub response_preview: String,
    /// Whether `synthesized == true`.
    pub synthesized: bool,
    /// Number of worker drafts attached to this turn.
    pub draft_count: usize,
    /// Whether this turn matched secret/PII detection rules before redaction.
    pub has_secret: bool,
    /// Parsed Unix timestamp (seconds), if present.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub ts_unix_secs: Option<u64>,
}

/// Summary produced by [`inspect_capture_file`].
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct CaptureInspection {
    /// Capture file path inspected.
    pub path: String,
    /// File size in bytes.
    pub file_bytes: u64,
    /// Total non-empty lines read.
    pub total_lines: usize,
    /// Valid JSON object lines.
    pub valid_json_lines: usize,
    /// Lines where `synthesized == true`.
    pub synthesized_turns: usize,
    /// Synthesized turns with at least 2 worker drafts.
    pub multi_draft_turns: usize,
    /// Valid lines matching secret (or email) patterns.
    pub turns_with_secrets: usize,
    /// Oldest parsed Unix timestamp (seconds), if present.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub oldest_ts_unix_secs: Option<u64>,
    /// Newest parsed Unix timestamp (seconds), if present.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub newest_ts_unix_secs: Option<u64>,
    /// Up to 5 secret-redacted sample turns for quick inspection before training.
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub sample_preview: Vec<CaptureSamplePreview>,
}

/// Summary produced by [`prune_capture_file`].
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct CapturePruneSummary {
    /// Capture file path pruned.
    pub path: String,
    /// Non-empty lines present before pruning.
    pub lines_before: usize,
    /// Lines retained after pruning.
    pub lines_kept: usize,
    /// Lines removed because their timestamp exceeded `max_age_days`.
    pub lines_removed_age: usize,
    /// Lines removed because they matched secret (or email) patterns.
    pub lines_removed_secrets: usize,
    /// Whether this invocation ran in `--dry-run` mode without modifying disk.
    pub dry_run: bool,
}

fn open_regular_capture_file(
    path: &Path,
    writable: bool,
) -> Result<(File, fs::Metadata), CapturePrepError> {
    if let Ok(meta) = fs::symlink_metadata(path)
        && meta.file_type().is_symlink()
    {
        return Err(CapturePrepError::Io {
            path: path.display().to_string(),
            source: std::io::Error::new(
                std::io::ErrorKind::InvalidInput,
                "refusing symlinked capture file",
            ),
        });
    }
    let mut open_opts = OpenOptions::new();
    open_opts.read(true).write(writable);
    #[cfg(unix)]
    {
        use std::os::unix::fs::OpenOptionsExt;
        open_opts.custom_flags(libc::O_NOFOLLOW | libc::O_NONBLOCK);
    }
    let file = open_opts
        .open(path)
        .map_err(|source| CapturePrepError::Io {
            path: path.display().to_string(),
            source,
        })?;
    let meta = file.metadata().map_err(|source| CapturePrepError::Io {
        path: path.display().to_string(),
        source,
    })?;
    if !meta.file_type().is_file() {
        return Err(CapturePrepError::Io {
            path: path.display().to_string(),
            source: std::io::Error::new(
                std::io::ErrorKind::InvalidInput,
                "refusing non-regular capture file",
            ),
        });
    }
    Ok((file, meta))
}

fn extract_ts_unix_secs(val: &Value) -> Option<u64> {
    let raw = val.get("ts")?;
    if let Some(n) = raw.as_u64() {
        // Accept seconds or milliseconds since epoch.
        return Some(if n > 10_000_000_000 { n / 1000 } else { n });
    }
    if let Some(f) = raw.as_f64()
        && f.is_finite()
        && f >= 0.0
    {
        #[expect(
            clippy::cast_possible_truncation,
            clippy::cast_sign_loss,
            reason = "f is verified finite and non-negative above; Unix timestamps fit in u64"
        )]
        let n = f as u64;
        return Some(if n > 10_000_000_000 { n / 1000 } else { n });
    }
    None
}

fn truncate_preview(raw: &str) -> String {
    let (scrubbed, _) = redact_text(raw, true);
    let collapsed = scrubbed.split_whitespace().collect::<Vec<_>>().join(" ");
    let mut chars = collapsed.chars();
    let head: String = chars.by_ref().take(MAX_PREVIEW_CHARS).collect();
    if chars.next().is_some() {
        format!("{head}…")
    } else {
        head
    }
}

fn extract_prompt_preview(val: &Value) -> String {
    if let Some(messages) = val.get("messages").and_then(Value::as_array) {
        if let Some(user_msg) = messages.iter().rev().find(|m| {
            m.get("role")
                .and_then(Value::as_str)
                .is_some_and(|r| r.eq_ignore_ascii_case("user"))
        }) && let Some(content) = user_msg.get("content").and_then(Value::as_str)
        {
            return truncate_preview(content);
        }
        if let Some(first_content) = messages
            .iter()
            .find_map(|m| m.get("content").and_then(Value::as_str))
        {
            return truncate_preview(first_content);
        }
    }
    if let Some(prompt) = val.get("prompt").and_then(Value::as_str) {
        return truncate_preview(prompt);
    }
    String::new()
}

fn extract_response_preview(val: &Value) -> String {
    let direct = val
        .get("final")
        .and_then(|f| {
            f.get("content")
                .and_then(Value::as_str)
                .or_else(|| f.as_str())
        })
        .or_else(|| val.get("final_response").and_then(Value::as_str))
        .or_else(|| val.get("response").and_then(Value::as_str))
        .or_else(|| val.get("completion").and_then(Value::as_str));
    if let Some(text) = direct {
        return truncate_preview(text);
    }
    String::new()
}

/// Inspect a `#3298` `MESH_MOA_CAPTURE_PATH` JSONL file without modifying it.
///
/// # Errors
///
/// Returns [`CapturePrepError::Io`] if `path` is a symlink or cannot be read.
pub fn inspect_capture_file(
    path: impl AsRef<Path>,
    check_emails: bool,
) -> Result<CaptureInspection, CapturePrepError> {
    let path = path.as_ref();
    let (file, meta) = open_regular_capture_file(path, false)?;
    let mut reader = BufReader::new(file);
    let mut buf = Vec::new();
    let mut summary = CaptureInspection {
        path: path.display().to_string(),
        file_bytes: meta.len(),
        total_lines: 0,
        valid_json_lines: 0,
        synthesized_turns: 0,
        multi_draft_turns: 0,
        turns_with_secrets: 0,
        oldest_ts_unix_secs: None,
        newest_ts_unix_secs: None,
        sample_preview: Vec::new(),
    };
    loop {
        buf.clear();
        let n = reader
            .read_until(b'\n', &mut buf)
            .map_err(|source| CapturePrepError::Io {
                path: path.display().to_string(),
                source,
            })?;
        if n == 0 {
            break;
        }
        let Ok(raw) = std::str::from_utf8(&buf) else {
            summary.total_lines += 1;
            continue;
        };
        let line = raw.trim();
        if line.is_empty() {
            continue;
        }
        summary.total_lines += 1;
        let Ok(val) = serde_json::from_str::<Value>(line) else {
            continue;
        };
        if !val.is_object() {
            continue;
        }
        summary.valid_json_lines += 1;
        let synthesized = val.get("synthesized").and_then(Value::as_bool) == Some(true);
        let drafts_len = val
            .get("drafts")
            .and_then(Value::as_array)
            .map_or(0, Vec::len);
        if synthesized {
            summary.synthesized_turns += 1;
            if drafts_len >= 2 {
                summary.multi_draft_turns += 1;
            }
        }
        let has_secret =
            value_has_secrets(&val, check_emails) || text_has_secrets(line, check_emails);
        if has_secret {
            summary.turns_with_secrets += 1;
        }
        let ts = extract_ts_unix_secs(&val);
        if let Some(ts_val) = ts {
            summary.oldest_ts_unix_secs = Some(
                summary
                    .oldest_ts_unix_secs
                    .map_or(ts_val, |old| old.min(ts_val)),
            );
            summary.newest_ts_unix_secs = Some(
                summary
                    .newest_ts_unix_secs
                    .map_or(ts_val, |new| new.max(ts_val)),
            );
        }
        if summary.sample_preview.len() < MAX_CAPTURE_SAMPLE_PREVIEWS {
            summary.sample_preview.push(CaptureSamplePreview {
                line_number: summary.total_lines,
                prompt_preview: extract_prompt_preview(&val),
                response_preview: extract_response_preview(&val),
                synthesized,
                draft_count: drafts_len,
                has_secret,
                ts_unix_secs: ts,
            });
        }
    }
    Ok(summary)
}

fn write_all_and_sync_in_place(file: &mut File, bytes: &[u8]) -> Result<(), std::io::Error> {
    file.seek(SeekFrom::Start(0))?;
    file.write_all(bytes)?;
    file.set_len(u64::try_from(bytes.len()).unwrap_or(u64::MAX))?;
    file.sync_all()?;
    Ok(())
}

fn rewrite_locked_capture_in_place(
    file: &mut File,
    path: &Path,
    original_bytes: &[u8],
    payload: &[u8],
) -> Result<(), CapturePrepError> {
    let parent = path
        .parent()
        .filter(|p| !p.as_os_str().is_empty())
        .unwrap_or_else(|| Path::new("."));
    let staging_path = parent.join(format!(
        ".{}.{}.prune-staging",
        path.file_name().map_or_else(
            || "capture".to_string(),
            |n| n.to_string_lossy().into_owned()
        ),
        uuid::Uuid::new_v4()
    ));
    let stage_res = || -> Result<(), std::io::Error> {
        let mut opts = OpenOptions::new();
        opts.create_new(true).write(true);
        #[cfg(unix)]
        {
            use std::os::unix::fs::OpenOptionsExt;
            opts.mode(0o600);
        }
        let mut f = opts.open(&staging_path)?;
        f.write_all(payload)?;
        f.sync_all()?;
        Ok(())
    };
    if let Err(source) = stage_res() {
        let _ = fs::remove_file(&staging_path);
        return Err(CapturePrepError::Io {
            path: staging_path.display().to_string(),
            source,
        });
    }
    // Rewrite the locked inode in place so `mesh-llm`'s `#3298` capture writer (which locks
    // the capture file itself via `File::lock`) cannot lose concurrent appends across a rename,
    // and Windows does not reject replacing an open locked file.
    if let Err(source) = write_all_and_sync_in_place(file, payload) {
        if let Err(restore_err) = write_all_and_sync_in_place(file, original_bytes) {
            return Err(CapturePrepError::Io {
                path: path.display().to_string(),
                source: std::io::Error::new(
                    source.kind(),
                    format!(
                        "{source}; rollback restore also failed ({restore_err}); complete pruned payload preserved at {}",
                        staging_path.display()
                    ),
                ),
            });
        }
        let _ = fs::remove_file(&staging_path);
        return Err(CapturePrepError::Io {
            path: path.display().to_string(),
            source,
        });
    }
    let _ = fs::remove_file(&staging_path);
    Ok(())
}

/// Prune old or secret-bearing lines from a `#3298` capture JSONL file in place under the same
/// exclusive OS file lock used by `mesh-llm`'s capture writer (`File::lock`).
///
/// # Errors
///
/// Returns [`CapturePrepError::Io`] if `path` is a symlink/non-regular file, cannot be locked or
/// read, or rewriting fails.
pub fn prune_capture_file(
    path: impl AsRef<Path>,
    max_age_days: Option<u64>,
    drop_secrets: bool,
    check_emails: bool,
    dry_run: bool,
) -> Result<CapturePruneSummary, CapturePrepError> {
    let path = path.as_ref();
    let now_secs = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map_or(0, |d| d.as_secs());
    let cutoff = max_age_days.map(|days| now_secs.saturating_sub(days.saturating_mul(86_400)));

    let (mut file, _meta) = open_regular_capture_file(path, !dry_run)?;
    if !dry_run {
        file.lock().map_err(|source| CapturePrepError::Io {
            path: path.display().to_string(),
            source,
        })?;
        let locked_meta = file.metadata().map_err(|source| CapturePrepError::Io {
            path: path.display().to_string(),
            source,
        })?;
        if !locked_meta.file_type().is_file() {
            return Err(CapturePrepError::Io {
                path: path.display().to_string(),
                source: std::io::Error::new(
                    std::io::ErrorKind::InvalidInput,
                    "refusing non-regular capture file",
                ),
            });
        }
    }

    let mut reader = BufReader::new(&file);
    let mut buf = Vec::new();
    let mut original_bytes = Vec::new();
    let mut kept_bytes = Vec::new();
    let mut summary = CapturePruneSummary {
        path: path.display().to_string(),
        lines_before: 0,
        lines_kept: 0,
        lines_removed_age: 0,
        lines_removed_secrets: 0,
        dry_run,
    };

    loop {
        buf.clear();
        let n = reader
            .read_until(b'\n', &mut buf)
            .map_err(|source| CapturePrepError::Io {
                path: path.display().to_string(),
                source,
            })?;
        if n == 0 {
            break;
        }
        if !dry_run {
            original_bytes.extend_from_slice(&buf);
        }
        let Ok(raw) = std::str::from_utf8(&buf) else {
            summary.lines_before += 1;
            if drop_secrets && text_has_secrets(&String::from_utf8_lossy(&buf), check_emails) {
                summary.lines_removed_secrets += 1;
                continue;
            }
            summary.lines_kept += 1;
            if !dry_run {
                kept_bytes.extend_from_slice(&buf);
                if !buf.ends_with(b"\n") {
                    kept_bytes.push(b'\n');
                }
            }
            continue;
        };
        let line = raw.trim();
        if line.is_empty() {
            continue;
        }
        summary.lines_before += 1;
        let parsed = serde_json::from_str::<Value>(line).ok();
        if let Some(min_ts) = cutoff
            && let Some(val) = parsed.as_ref()
            && let Some(ts) = extract_ts_unix_secs(val)
            && ts < min_ts
        {
            summary.lines_removed_age += 1;
            continue;
        }
        if drop_secrets
            && (parsed
                .as_ref()
                .is_some_and(|v| value_has_secrets(v, check_emails))
                || text_has_secrets(line, check_emails))
        {
            summary.lines_removed_secrets += 1;
            continue;
        }
        summary.lines_kept += 1;
        if !dry_run {
            kept_bytes.extend_from_slice(line.as_bytes());
            kept_bytes.push(b'\n');
        }
    }

    drop(reader);

    if !dry_run && (summary.lines_removed_age > 0 || summary.lines_removed_secrets > 0) {
        rewrite_locked_capture_in_place(&mut file, path, &original_bytes, &kept_bytes)?;
    }
    Ok(summary)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn redacts_high_confidence_secrets_without_false_positives_on_benchmarks() {
        let sample = "Authorization: Bearer sk-live-1234567890abcdefghij\n\
                      {\"Authorization\": \"Bearer abcdef1234567890\", \"api_key\": \"jsonsecretvalue98765\"}\n\
                      password=\"!P@ssw0rd#With$Punct!\"\n\
                      password=\"has \\\"escaped\\\" !secret!\"\n\
                      ghp_abcdefghijklmnopqrstuvwxyz123456\n\
                      AKIAIOSFODNN7EXAMPLE\n\
                      api_key=\"supersecretvalue987654\"\n\
                      -----BEGIN PRIVATE KEY-----\nMIIEvQIBADAN\n-----END PRIVATE KEY-----";
        let (scrubbed, hits) = redact_text(sample, false);
        assert!(hits >= 9, "expected >= 9 redactions, got {hits}");
        assert!(!scrubbed.contains("sk-live-1234567890"));
        assert!(!scrubbed.contains("abcdef1234567890"));
        assert!(!scrubbed.contains("jsonsecretvalue98765"));
        assert!(!scrubbed.contains("P@ssw0rd"));
        assert!(!scrubbed.contains("escaped"));
        assert!(!scrubbed.contains("ghp_abcdef"));
        assert!(!scrubbed.contains("AKIAIOSFODNN7EXAMPLE"));
        assert!(!scrubbed.contains("supersecretvalue987654"));
        assert_eq!(redact_text(&scrubbed, false).1, 0);
        assert!(!text_has_secrets(&scrubbed, false));
        assert!(!scrubbed.contains("MIIEvQIBADAN"));
        assert!(scrubbed.contains("[REDACTED_PRIVATE_KEY]"));

        // Benchmark prompts must NOT trigger false positives when `redact_emails == false`.
        let safe = "A sops-nix secret file at `/run/secrets/api_key` fails on root@orin-nano; \
                    email example Alice@Example.COM and {\"pwd\":\"password\"}";
        assert!(!text_has_secrets(safe, false));
        assert!(text_has_secrets(safe, true));
        let (email_scrubbed, email_hits) = redact_text(safe, true);
        assert_eq!(email_hits, 1);
        assert!(email_scrubbed.contains("[REDACTED_EMAIL]"));
        assert!(email_scrubbed.contains("root@orin-nano"));

        // AWS_SECRET_ACCESS_KEY and unquoted assignment re-scans must be handled idempotently.
        let aws_and_unquoted = "AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY\napi_key=abcdefghijklmnop";
        assert!(text_has_secrets(aws_and_unquoted, false));
        let (redacted_once, once_hits) = redact_text(aws_and_unquoted, false);
        assert_eq!(once_hits, 2);
        assert!(redacted_once.contains("AWS_SECRET_ACCESS_KEY=[REDACTED_SECRET]"));
        assert!(redacted_once.contains("api_key=[REDACTED_SECRET]"));
        assert!(!text_has_secrets(&redacted_once, false));
        let (redacted_twice, twice_hits) = redact_text(&redacted_once, false);
        assert_eq!(twice_hits, 0);
        assert_eq!(redacted_twice, redacted_once);
    }

    #[test]
    fn inspect_and_prune_capture_file_enforces_age_and_secret_retention() {
        let dir = tempfile::tempdir().expect("tempdir");
        let cap = dir.path().join("moa.jsonl");
        let now = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .expect("time")
            .as_secs();
        let old_ts = now.saturating_sub(40 * 86_400);
        let lines = [
            format!(
                r#"{{"ts":{old_ts},"synthesized":true,"drafts":[{{"a":1}},{{"a":2}}],"messages":[{{"role":"user","content":"old"}}],"final":{{"content":"ok"}}}}"#
            ),
            format!(
                r#"{{"ts":{now},"synthesized":true,"drafts":[{{"a":1}},{{"a":2}}],"messages":[{{"role":"user","content":"token ghp_abcdefghijklmnopqrstuvwxyz123456"}}],"final":{{"content":"ok"}}}}"#
            ),
            format!(
                r#"{{"ts":{now},"synthesized":true,"drafts":[{{"a":1}},{{"a":2}}],"messages":[{{"role":"user","content":"api_key=\"supersecretvalue987654\""}}],"final":{{"content":"ok"}}}}"#
            ),
            format!(
                r#"{{"ts":{now},"synthesized":true,"drafts":[{{"a":1}},{{"a":2}}],"messages":[{{"role":"user","content":"clean"}}],"final":{{"content":"ok"}}}}"#
            ),
        ];
        fs::write(&cap, format!("{}\n", lines.join("\n"))).expect("write capture");

        let insp = inspect_capture_file(&cap, false).expect("inspect");
        assert_eq!(insp.total_lines, 4);
        assert_eq!(insp.synthesized_turns, 4);
        assert_eq!(insp.multi_draft_turns, 4);
        assert_eq!(insp.turns_with_secrets, 2);
        assert_eq!(insp.oldest_ts_unix_secs, Some(old_ts));
        assert_eq!(insp.sample_preview.len(), 4);
        assert!(insp.sample_preview[1].has_secret);
        assert!(
            !insp.sample_preview[1]
                .prompt_preview
                .contains("ghp_abcdefghijklmnopqrstuvwxyz123456")
        );
        assert!(
            insp.sample_preview[1]
                .prompt_preview
                .contains("[REDACTED_SECRET]")
        );
        assert!(!insp.sample_preview[3].has_secret);
        assert_eq!(insp.sample_preview[3].prompt_preview, "clean");
        assert_eq!(insp.sample_preview[3].response_preview, "ok");

        let dry = prune_capture_file(&cap, Some(30), true, false, true).expect("dry prune");
        assert_eq!(dry.lines_before, 4);
        assert_eq!(dry.lines_removed_age, 1);
        assert_eq!(dry.lines_removed_secrets, 2);
        assert_eq!(dry.lines_kept, 1);
        // Dry run leaves file untouched.
        assert_eq!(inspect_capture_file(&cap, false).unwrap().total_lines, 4);

        let real = prune_capture_file(&cap, Some(30), true, false, false).expect("real prune");
        assert_eq!(real.lines_kept, 1);
        let after = inspect_capture_file(&cap, false).expect("inspect after");
        assert_eq!(after.total_lines, 1);
        assert_eq!(after.turns_with_secrets, 0);
    }

    #[test]
    fn messages_kv_and_nested_json_container_secret_predicates_reject_false_positives() {
        let clean = vec![
            ChatMessage {
                role: "user".to_string(),
                content: "Select top 5 rows from metrics".to_string(),
            },
            ChatMessage {
                role: "assistant".to_string(),
                content: "SELECT * FROM metrics LIMIT 5;".to_string(),
            },
        ];
        assert!(!messages_have_secrets(&clean, false));
        assert!(!messages_have_secrets(&clean, true));

        let with_email = vec![ChatMessage {
            role: "user".to_string(),
            content: "Contact ops@example.org for status".to_string(),
        }];
        assert!(!messages_have_secrets(&with_email, false));
        assert!(messages_have_secrets(&with_email, true));

        let with_secret = vec![ChatMessage {
            role: "user".to_string(),
            content: "ghp_abcdefghijklmnopqrstuvwxyz123456".to_string(),
        }];
        assert!(messages_have_secrets(&with_secret, false));

        assert!(kv_pair_has_secret(
            "api_key",
            "supersecretvalue987654",
            false
        ));
        assert!(!kv_pair_has_secret("model", "Qwen/Qwen3-4B", false));

        assert!(json_string_maybe_container(" {\"a\": 1} "));
        assert!(json_string_maybe_container(" [1, 2] "));
        assert!(!json_string_maybe_container("{\"unclosed\""));
        assert!(!json_string_maybe_container("[1, 2"));
        assert!(!json_string_maybe_container("plain text"));

        let nested_obj = serde_json::json!({
            "payload": "{\"api_key\":\"supersecretvalue987654\"}"
        });
        assert!(value_has_secrets(&nested_obj, false));
        let nested_clean = serde_json::json!({
            "payload": "{\"query\":\"SELECT 1\"}"
        });
        assert!(!value_has_secrets(&nested_clean, false));
    }
}
