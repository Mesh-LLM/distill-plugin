//! Integration tests for `distill-core`.

use std::fs;
use std::str::FromStr;

use distill_core::{
    CliCategory, CliTool, DraftRecovery, ExecKind, GradeVerdict, JobError, JobId, JobPhase,
    JobSpec, JobStore, ParseJsonOutcome, PrepareOptions, SchemaMode, Split, VerificationMode,
    build_task_messages, load_tasks, parse_strict_json_object, prepare_dataset,
};
use serde_json::json;
use tempfile::tempdir;

#[test]
fn strict_vs_fence_wrapped_json_is_distinguished() {
    let strict =
        parse_strict_json_object(r#"<think>plan</think> {"kind":"sql","solution":"SELECT 1"}"#);
    assert!(matches!(strict, ParseJsonOutcome::StrictObject(_)));

    let wrapped =
        parse_strict_json_object("```json\n{\"kind\":\"sql\",\"solution\":\"SELECT 1\"}\n```");
    assert!(matches!(wrapped, ParseJsonOutcome::WrappedObject { .. }));

    let prose_with_braces = parse_strict_json_object(
        "Inspect {host} and {role} fields:\n```json\n{\"kind\":\"jq\",\"plan\":\"p\",\"solution\":\".host\"}\n```\nDone.",
    );
    assert!(matches!(
        prose_with_braces,
        ParseJsonOutcome::WrappedObject { .. }
    ));
}

fn write_sample_fixture_files(tasks_path: &std::path::Path, capture_path: &std::path::Path) {
    let tasks = [
        json!({"id":"train-1","split":"train","task_type":"exec","exec_kind":"sql","schema_mode":"plan_first","prompt":"Count active nodes","public_cases":[{"setup_sql":"SELECT 1;","expected":[[1]]}],"hidden_cases":[]}),
        json!({"id":"eval-1","split":"eval","task_type":"exec","exec_kind":"sql","schema_mode":"plan_first","prompt":"Secret held-out eval query","public_cases":[{"setup_sql":"SELECT 1;","expected":[[1]]}],"hidden_cases":[]}),
    ];
    fs::write(
        tasks_path,
        tasks
            .iter()
            .map(|t| serde_json::to_string(t).expect("serialize fixture task"))
            .collect::<Vec<_>>()
            .join("\n"),
    )
    .expect("write fixture tasks.jsonl");

    let captures = [
        json!({
            "synthesized": true,
            "messages": [{"role": "user", "content": "Count   active\nnodes"}],
            "drafts": [
                {"model": "qwen-14b", "text": "{\"kind\":\"sql\",\"plan\":\"p\",\"solution\":\"WRONG\"}"},
                {"model": "qwen-32b", "text": "```json\n{\"kind\":\"sql\",\"plan\":\"p\",\"solution\":\"SELECT COUNT(*) FROM nodes\"}\n```"}
            ],
            "final": {"role": "assistant", "content": "{\"kind\":\"sql\",\"plan\":\"p\",\"solution\":\"BAD\"}"}
        }),
        json!({
            "synthesized": true,
            "messages": [{"role": "user", "content": "Secret held-out eval query"}],
            "drafts": [{"model": "a", "text": "x"}, {"model": "b", "text": "y"}],
            "final": {"role": "assistant", "content": "{\"kind\":\"sql\",\"plan\":\"p\",\"solution\":\"SELECT COUNT(*) FROM nodes\"}"}
        }),
    ];
    fs::write(
        capture_path,
        captures
            .iter()
            .map(|c| serde_json::to_string(c).expect("serialize fixture capture"))
            .collect::<Vec<_>>()
            .join("\n"),
    )
    .expect("write fixture captures.jsonl");
}

#[test]
fn prepare_recovers_verified_drafts_mines_dpo_and_blocks_leaks() {
    let dir = tempdir().expect("tempdir");
    let tasks_path = dir.path().join("tasks.jsonl");
    let capture_path = dir.path().join("secret-host-dir").join("moa-turns.jsonl");
    fs::create_dir_all(capture_path.parent().unwrap()).unwrap();
    write_sample_fixture_files(&tasks_path, &capture_path);

    let out_dir = dir.path().join("prepared");
    let opts = PrepareOptions {
        min_drafts: 2,
        verification: VerificationMode::RequireScore { min_score: 100 },
        draft_recovery: DraftRecovery::RecoverVerified,
        ..PrepareOptions::default()
    };

    let mut grader_calls = 0_usize;
    let manifest = prepare_dataset(
        &[capture_path],
        &tasks_path,
        &out_dir,
        &opts,
        |_task, raw| {
            grader_calls += 1;
            let parsed = parse_strict_json_object(raw);
            let (strict, obj_opt) = match parsed {
                ParseJsonOutcome::StrictObject(m) => (true, Some(m)),
                ParseJsonOutcome::WrappedObject { object, .. } => (false, Some(object)),
                ParseJsonOutcome::Invalid { .. } => (false, None),
            };
            let sol_ok = obj_opt
                .as_ref()
                .and_then(|m| m.get("solution"))
                .and_then(|v| v.as_str())
                == Some("SELECT COUNT(*) FROM nodes");
            let style = if strict { 20 } else { 0 } + if obj_opt.is_some() { 20 } else { 0 };
            let rea = if sol_ok { 60 } else { 20 };
            GradeVerdict {
                score: style + rea,
                style_score: style,
                reasoning_score: rea,
                strict_pass: style + rea == 100,
                schema_exact: obj_opt.is_some(),
                grounding_violation: false,
                ..GradeVerdict::default()
            }
        },
    )
    .unwrap();

    assert!(grader_calls >= 3, "expected stateful FnMut grader to run");
    assert_eq!(manifest.stats.kept_examples, 1);
    assert_eq!(manifest.stats.kept_recovered_drafts, 1);
    assert_eq!(manifest.stats.kept_dpo_pairs, 1);
    assert_eq!(manifest.stats.skipped_eval_or_control_leak, 1);
    assert_eq!(manifest.capture_files, vec!["moa-turns.jsonl"]);

    let dpo_jsonl = fs::read_to_string(out_dir.join("train_dpo.jsonl")).unwrap();
    let dpo_row: serde_json::Value = serde_json::from_str(dpo_jsonl.trim()).unwrap();
    assert_eq!(
        dpo_row["rejected_model"], "qwen-14b",
        "winning fenced draft must not be selected as its own DPO rejected pair"
    );
}

fn grade_select_sql(expected_sql: &str, raw: &str) -> GradeVerdict {
    let (strict, obj_opt) = match parse_strict_json_object(raw) {
        ParseJsonOutcome::StrictObject(m) => (true, Some(m)),
        ParseJsonOutcome::WrappedObject { object, .. } => (false, Some(object)),
        ParseJsonOutcome::Invalid { .. } => (false, None),
    };
    let sol_ok = obj_opt
        .as_ref()
        .and_then(|m| m.get("solution"))
        .and_then(|v| v.as_str())
        == Some(expected_sql);
    let style = if strict { 20 } else { 0 } + if obj_opt.is_some() { 20 } else { 0 };
    let rea = if sol_ok { 60 } else { 20 };
    GradeVerdict {
        score: style + rea,
        style_score: style,
        reasoning_score: rea,
        strict_pass: style + rea == 100,
        schema_exact: obj_opt.is_some(),
        grounding_violation: false,
        ..GradeVerdict::default()
    }
}

fn write_truncated_draft_fixtures(tasks_path: &std::path::Path, capture_path: &std::path::Path) {
    let tasks = [
        json!({"id":"t-blocked","split":"train","task_type":"exec","exec_kind":"sql","schema_mode":"plan_first","prompt":"Blocked truncated rescue","public_cases":[{"setup_sql":"SELECT 1;","expected":[[1]]}],"hidden_cases":[]}),
        json!({"id":"t-dpo","split":"train","task_type":"exec","exec_kind":"sql","schema_mode":"plan_first","prompt":"Skip truncated DPO","public_cases":[{"setup_sql":"SELECT 1;","expected":[[1]]}],"hidden_cases":[]}),
        json!({"id":"t-null","split":"train","task_type":"exec","exec_kind":"sql","schema_mode":"plan_first","prompt":"Null truncated legacy row","public_cases":[{"setup_sql":"SELECT 1;","expected":[[1]]}],"hidden_cases":[]}),
    ];
    fs::write(
        tasks_path,
        tasks
            .iter()
            .map(|t| serde_json::to_string(t).expect("serialize task"))
            .collect::<Vec<_>>()
            .join("\n"),
    )
    .expect("write tasks");

    let good_sql = r#"{"kind":"sql","plan":"p","solution":"SELECT 1"}"#;
    let strict_wrong_sql = r#"{"kind":"sql","plan":"p","solution":"SELECT 0"}"#;
    let fenced_wrong_sql =
        "```json\n{\"kind\":\"sql\",\"plan\":\"p\",\"solution\":\"SELECT 2\"}\n```";
    let captures = [
        json!({
            "synthesized": true,
            "messages": [{"role": "user", "content": "Blocked truncated rescue"}],
            "drafts": [
                {"model": "cut-32b", "truncated": true, "text": good_sql},
                {"model": "complete-14b", "truncated": false, "text": strict_wrong_sql}
            ],
            "final": {"role": "assistant", "content": strict_wrong_sql}
        }),
        json!({
            "synthesized": true,
            "messages": [{"role": "user", "content": "Skip truncated DPO"}],
            "drafts": [
                {"model": "cut-32b", "truncated": true, "text": strict_wrong_sql},
                {"model": "complete-14b", "truncated": false, "text": fenced_wrong_sql}
            ],
            "final": {"role": "assistant", "content": good_sql}
        }),
        json!({
            "synthesized": true,
            "messages": [{"role": "user", "content": "Null truncated legacy row"}],
            "drafts": [
                {"model": "legacy-32b", "truncated": null, "text": good_sql},
                {"model": "cut-14b", "truncated": true, "text": strict_wrong_sql}
            ],
            "final": {"role": "assistant", "content": strict_wrong_sql}
        }),
    ];
    fs::write(
        capture_path,
        captures
            .iter()
            .map(|c| serde_json::to_string(c).expect("serialize capture"))
            .collect::<Vec<_>>()
            .join("\n"),
    )
    .expect("write captures");
}

#[test]
fn prepare_skips_truncated_worker_drafts_in_rescue_and_dpo() {
    let dir = tempdir().expect("tempdir");
    let tasks_path = dir.path().join("tasks.jsonl");
    let capture_path = dir.path().join("moa-turns.jsonl");
    write_truncated_draft_fixtures(&tasks_path, &capture_path);

    let out_dir = dir.path().join("prepared");
    let opts = PrepareOptions {
        min_drafts: 2,
        verification: VerificationMode::RequireScore { min_score: 100 },
        draft_recovery: DraftRecovery::RecoverVerified,
        ..PrepareOptions::default()
    };
    let manifest = prepare_dataset(&[capture_path], &tasks_path, &out_dir, &opts, |_t, raw| {
        grade_select_sql("SELECT 1", raw)
    })
    .expect("prepare_dataset");

    assert_eq!(manifest.stats.skipped_failed_verification, 1);
    assert_eq!(manifest.stats.kept_examples, 2);
    assert_eq!(manifest.stats.kept_recovered_drafts, 1);
    assert_eq!(manifest.stats.kept_dpo_pairs, 1);

    let dpo_jsonl = fs::read_to_string(out_dir.join("train_dpo.jsonl")).expect("read dpo");
    let dpo_rows: Vec<serde_json::Value> = dpo_jsonl
        .lines()
        .map(|l| serde_json::from_str(l).expect("parse dpo row"))
        .collect();
    assert_eq!(dpo_rows.len(), 1);
    assert_eq!(dpo_rows[0]["task_id"], "t-dpo");
    assert_eq!(dpo_rows[0]["rejected_model"], "complete-14b");
    assert_eq!(dpo_rows[0]["rejected_score"], 40);
}

#[test]
fn job_store_persists_atomically_and_blocks_terminal_reentry() {
    let dir = tempdir().expect("tempdir");
    let store = JobStore::open(dir.path().join("jobs")).unwrap();
    let rec = store
        .plan(JobSpec::new(
            "Qwen/Qwen3-4B".to_string(),
            dir.path().join("train_sft.jsonl"),
            dir.path().join("out"),
        ))
        .unwrap();

    let preempted = store
        .transition(
            &rec.id,
            JobPhase::Preempted,
            Some("incoming inference".into()),
        )
        .unwrap();
    assert_eq!(preempted.preempt_count, 1);

    store
        .transition(&rec.id, JobPhase::Succeeded, Some("done".into()))
        .unwrap();
    let err = store
        .transition(&rec.id, JobPhase::RunningSft, None)
        .unwrap_err();
    assert!(matches!(err, JobError::InvalidTransition { .. }));

    assert!(
        serde_json::from_str::<distill_core::JobId>(r#""../../escape""#).is_err(),
        "JobId serde deserialization must reject path traversal"
    );

    let mut nan_spec = JobSpec::new(
        "Qwen/Qwen3-4B".to_string(),
        dir.path().join("train_sft.jsonl"),
        dir.path().join("out"),
    );
    nan_spec.learning_rate = f64::NAN;
    assert!(matches!(
        store.plan(nan_spec),
        Err(JobError::InvalidSpec(_))
    ));

    let claimable = store
        .plan(JobSpec::new(
            "Qwen/Qwen3-4B".to_string(),
            dir.path().join("train_sft.jsonl"),
            dir.path().join("out2"),
        ))
        .unwrap();
    let (claimed, prev_phase) = store
        .claim_for_run(&claimable.id, Some("worker claimed".into()))
        .unwrap();
    assert_eq!(prev_phase, JobPhase::Planned);
    assert_eq!(claimed.phase, JobPhase::RunningSft);
    assert!(matches!(
        store.claim_for_run(&claimable.id, None),
        Err(JobError::NotStartable { .. })
    ));
    let with_pgid = store.set_worker_pgid(&claimable.id, Some(4242)).unwrap();
    assert_eq!(with_pgid.worker_pgid, Some(4242));
    let rolled = store
        .rollback_claim(&claimable.id, prev_phase, Some("spawn failed".into()))
        .unwrap();
    assert_eq!(rolled.phase, JobPhase::Planned);
    assert_eq!(rolled.preempt_count, 0);
    assert_eq!(rolled.worker_pgid, None);

    // `plan_with_id` must preserve an active job when spec matches and reject conflicting specs.
    let (reclaimed, _) = store.claim_for_run(&claimable.id, None).unwrap();
    let replay = store
        .plan_with_id(claimable.id.clone(), claimable.spec.clone())
        .unwrap();
    assert_eq!(replay.phase, JobPhase::RunningSft);
    let mut diff_spec = claimable.spec.clone();
    diff_spec.lora_r = 32;
    assert!(matches!(
        store.plan_with_id(claimable.id.clone(), diff_spec),
        Err(JobError::InvalidSpec(_))
    ));

    // Cross-process `request_cancel` before PGID registration invalidates the launch claim token.
    let tok = reclaimed.claim_token.as_deref().unwrap();
    let cancelled = store
        .request_cancel(&claimable.id, Some("cli cancel".into()))
        .unwrap();
    assert_eq!(cancelled.phase, JobPhase::Cancelled);
    assert!(matches!(
        store.register_worker_for_claim(&claimable.id, tok, Some(9999), None),
        Err(JobError::NotStartable {
            phase: JobPhase::Cancelled,
            ..
        })
    ));

    // Abandoned `RunningSft` claim whose worker is verified dead is recovered on next start.
    let abandoned = store
        .plan(JobSpec::new(
            "Qwen/Qwen3-4B".to_string(),
            dir.path().join("train_sft.jsonl"),
            dir.path().join("out3"),
        ))
        .unwrap();
    let _ = store.claim_for_run(&abandoned.id, None).unwrap();
    let (_, recovered_prev) = store
        .claim_for_run_with_liveness(&abandoned.id, None, |_, _| false)
        .unwrap();
    assert_eq!(recovered_prev, JobPhase::Planned);
}

#[test]
fn live_owner_blocks_post_train_reclaim_until_dead() {
    let dir = tempdir().expect("tempdir");
    let store = JobStore::open(dir.path().join("jobs")).unwrap();
    let job = store
        .plan(JobSpec::new(
            "Qwen/Qwen3-4B".to_string(),
            dir.path().join("train_sft.jsonl"),
            dir.path().join("out-owner"),
        ))
        .unwrap();
    let (claimed, _) = store.claim_for_run(&job.id, None).unwrap();
    let tok = claimed.claim_token.as_deref().unwrap();
    let _ = store
        .transition_for_claim(&job.id, Some(tok), JobPhase::ExportingGguf, None)
        .unwrap();
    let _ = store
        .register_owner_for_claim(&job.id, tok, Some(4242), Some("owner-m".to_string()))
        .unwrap();
    assert!(matches!(
        store.claim_for_run_with_liveness(&job.id, None, |pid, marker| {
            pid == Some(4242) && marker == Some("owner-m")
        }),
        Err(distill_core::JobError::NotStartable {
            phase: JobPhase::ExportingGguf,
            ..
        })
    ));
    let (_, recovered_prev) = store
        .claim_for_run_with_liveness(&job.id, None, |_, _| false)
        .unwrap();
    assert_eq!(recovered_prev, JobPhase::Planned);

    // Interrupted cancel with dead owner/worker reconciles cleanly to `Cancelled`.
    let job2 = store
        .plan(JobSpec::new(
            "Qwen/Qwen3-4B".to_string(),
            dir.path().join("train_sft.jsonl"),
            dir.path().join("out-cancel"),
        ))
        .unwrap();
    let (claimed2, _) = store.claim_for_run(&job2.id, None).unwrap();
    let tok2 = claimed2.claim_token.as_deref().unwrap();
    let _ = store
        .register_owner_for_claim(&job2.id, tok2, Some(5151), Some("owner-c".to_string()))
        .unwrap();
    let pending = store
        .request_cancel(&job2.id, Some("cli cancel".to_string()))
        .unwrap();
    assert_eq!(pending.phase, JobPhase::RunningSft);
    assert!(pending.cancel_requested);
    assert!(
        store
            .reconcile_abandoned_cancel_with_liveness(&job2.id, "reconciled".to_string(), |p, m| {
                p == Some(5151) && m == Some("owner-c")
            })
            .unwrap()
            .is_none()
    );
    let finalized = store
        .reconcile_abandoned_cancel_with_liveness(&job2.id, "reconciled".to_string(), |_, _| false)
        .unwrap()
        .expect("dead owner/worker cancel must reconcile");
    assert_eq!(finalized.phase, JobPhase::Cancelled);
    assert!(!finalized.cancel_requested);
}

#[cfg(unix)]
#[test]
fn hash_directory_skips_symlinks_and_avoids_cycles() {
    let dir = tempdir().expect("tempdir");
    let root = dir.path().join("bundle");
    fs::create_dir_all(&root).unwrap();
    fs::write(root.join("real.txt"), b"hello").unwrap();
    let secret = dir.path().join("outside.txt");
    fs::write(&secret, b"secret").unwrap();
    std::os::unix::fs::symlink(&secret, root.join("leak.txt")).unwrap();
    std::os::unix::fs::symlink(&root, root.join("loop")).unwrap();

    let hashes = distill_core::hash_directory(&root).unwrap();
    assert_eq!(hashes.len(), 1);
    assert!(hashes.contains_key("real.txt"));

    // A literal backslash in a Unix filename would collide with `a/b` after normalization -> must error.
    let tricky = dir.path().join("tricky");
    fs::create_dir_all(tricky.join("a")).unwrap();
    fs::write(tricky.join("a").join("b"), b"one").unwrap();
    fs::write(tricky.join(r"a\b"), b"two").unwrap();
    let err = distill_core::hash_directory(&tricky).unwrap_err();
    assert_eq!(err.kind(), std::io::ErrorKind::InvalidInput);
}

#[test]
fn load_tasks_rejects_invalid_rubric_regex_and_duplicate_task_ids() {
    let dir = tempdir().expect("tempdir");
    let bad_regex_path = dir.path().join("bad_regex.jsonl");
    fs::write(
        &bad_regex_path,
        r#"{"id":"c-1","split":"control","prompt":"Hello","answer_any":["[unclosed"]}"#,
    )
    .unwrap();
    assert!(distill_core::load_tasks(&bad_regex_path, &[]).is_err());

    let dup_id_path = dir.path().join("dup.jsonl");
    fs::write(
        &dup_id_path,
        concat!(
            r#"{"id":"dup-1","split":"train","task_type":"exec","exec_kind":"jq","prompt":"A","public_cases":[{"input":1,"expected":1}]}"#,
            "\n",
            r#"{"id":"dup-1","split":"eval","task_type":"exec","exec_kind":"jq","prompt":"B","public_cases":[{"input":1,"expected":1}]}"#,
        ),
    )
    .unwrap();
    assert!(distill_core::load_tasks(&dup_id_path, &[]).is_err());

    let empty_cases_path = dir.path().join("empty_cases.jsonl");
    fs::write(
        &empty_cases_path,
        r#"{"id":"e-empty","split":"eval","task_type":"exec","exec_kind":"jq","prompt":"No cases"}"#,
    )
    .unwrap();
    assert!(distill_core::load_tasks(&empty_cases_path, &[]).is_err());

    let array_row_path = dir.path().join("array_row.jsonl");
    fs::write(&array_row_path, r#"["t","control","p"]"#).unwrap();
    assert!(distill_core::load_tasks(&array_row_path, &[]).is_err());
    assert!(distill_core::load_tasks(&array_row_path, &[Split::Eval]).is_err());

    let dup_prompt_path = dir.path().join("dup_prompt.jsonl");
    fs::write(
        &dup_prompt_path,
        concat!(
            r#"{"id":"t-1","split":"train","task_type":"exec","exec_kind":"jq","prompt":"Same   prompt","public_cases":[{"input":1,"expected":1}]}"#,
            "\n",
            r#"{"id":"t-2","split":"train","task_type":"exec","exec_kind":"jq","prompt":"Same prompt","public_cases":[{"input":2,"expected":2}]}"#,
        ),
    )
    .unwrap();
    let loaded = distill_core::load_tasks(&dup_prompt_path, &[]).unwrap();
    assert!(matches!(
        distill_core::try_index_tasks_by_prompt(&loaded),
        Err(distill_core::SchemaError::DuplicateTrainPrompt { .. })
    ));
}

#[test]
fn job_store_list_validates_filename_id_and_spec_bounds() {
    let dir = tempdir().expect("tempdir");
    let jobs_dir = dir.path().join("jobs");
    let store = JobStore::open(&jobs_dir).unwrap();
    assert_eq!(store.root(), jobs_dir.as_path());

    let id = JobId::from_str("job_alpha-1").unwrap();
    assert_eq!(id.as_ref(), "job_alpha-1");
    assert_eq!(id.to_string(), "job_alpha-1");
    assert_eq!(id.into_inner(), "job_alpha-1");
    assert!(JobId::try_from("bad/id").is_err());
    assert!(JobId::try_from(String::from("bad..id")).is_err());
    assert!(JobId::try_from("   ").is_err());

    assert!(JobPhase::RunningSft.is_running());
    assert!(!JobPhase::Planned.is_running());
    assert!(JobPhase::RejectedByGate.is_terminal());
    assert_eq!(JobPhase::ExportingGguf.to_string(), "exporting_gguf");

    let base_spec = JobSpec::new("Qwen/Qwen3-4B".into(), "sft.jsonl".into(), "out".into());
    for mut bad in [
        {
            let mut s = base_spec.clone();
            s.base_model = " ".into();
            s
        },
        {
            let mut s = base_spec.clone();
            s.quant_type.clear();
            s
        },
        {
            let mut s = base_spec.clone();
            s.lora_r = 0;
            s
        },
        {
            let mut s = base_spec.clone();
            s.dpo_beta = -0.1;
            s
        },
    ] {
        assert!(matches!(
            store.plan(bad.clone()),
            Err(JobError::InvalidSpec(_))
        ));
        bad.dpo_beta = 0.25;
    }

    let r1 = store.plan(base_spec.clone()).unwrap();
    let r2 = store.plan(base_spec).unwrap();
    fs::write(jobs_dir.join("ignore.tmp"), b"scratch").unwrap();
    let listed = store.list().unwrap();
    assert_eq!(listed.len(), 2);

    // Writing `r1`'s payload under `r2`'s filename (or another stem) must fail `load` AND `list`.
    let spoof_path = jobs_dir.join("spoofed-id.json");
    fs::write(&spoof_path, serde_json::to_vec(&r1).unwrap()).unwrap();
    assert!(matches!(
        store.load(&JobId::try_new("spoofed-id").unwrap()),
        Err(JobError::MismatchedId { .. })
    ));
    assert!(matches!(store.list(), Err(JobError::MismatchedId { .. })));
    fs::remove_file(&spoof_path).unwrap();
    let _ = r2;
}

#[test]
fn schema_enums_cli_tasks_and_json_parser_edge_cases() {
    for (raw, expected, trainable) in [
        ("train", Split::Train, true),
        ("train_replay", Split::TrainReplay, true),
        ("eval", Split::Eval, false),
        ("control", Split::Control, false),
    ] {
        let parsed = Split::from_str(raw).unwrap();
        assert_eq!(parsed, expected);
        assert_eq!(parsed.is_trainable(), trainable);
        assert_eq!(parsed.to_string(), raw);
    }
    assert!(Split::from_str("unknown").is_err());

    for s in ["cargo", "rustc", "nix", "nixos-rebuild", "jj", "systemd"] {
        assert_eq!(CliTool::from_str(s).unwrap().to_string(), s);
    }
    assert!(CliTool::from_str("pip").is_err());

    for s in [
        "linker",
        "feature_flag",
        "borrow_checker",
        "flake_lock",
        "impermanence",
        "sandbox",
        "bookmark",
        "permissions",
        "unit_ordering",
    ] {
        assert_eq!(CliCategory::from_str(s).unwrap().to_string(), s);
    }
    assert!(CliCategory::from_str("other").is_err());
    assert_eq!(ExecKind::Python.to_string(), "python");
    assert_eq!(
        SchemaMode::Compact.required_keys(),
        &["kind", "solution", "why"]
    );
    assert_eq!(
        SchemaMode::PlanFirst.required_keys(),
        &["kind", "plan", "solution"]
    );

    assert!(matches!(
        parse_strict_json_object("<think>only thought</think>   "),
        ParseJsonOutcome::Invalid { .. }
    ));
    assert!(matches!(
        parse_strict_json_object("[1, 2, 3]"),
        ParseJsonOutcome::Invalid { .. }
    ));
    assert!(matches!(
        parse_strict_json_object("Here: {\"a\": 1} thanks"),
        ParseJsonOutcome::WrappedObject { .. }
    ));
    assert!(matches!(
        parse_strict_json_object("broken {not: json} brace"),
        ParseJsonOutcome::Invalid { .. }
    ));

    let dir = tempdir().expect("tempdir");
    let tasks_path = dir.path().join("mixed.jsonl");
    fs::write(
        &tasks_path,
        concat!(
            r#"{"id":"cli-1","split":"train","prompt":"Fix linker","expected_tool":"cargo","expected_category":"linker","diagnosis_any":["cargo"],"fix_any":["cargo"]}"#,
            "\n",
            r#"{"id":"custom-1","split":"eval","task_type":"exec","exec_kind":"jq","prompt":"Run jq","system_prompt":"Custom sys","public_cases":[{"input":1,"expected":1}]}"#,
            "\n",
        ),
    )
    .unwrap();
    let all = load_tasks(&tasks_path, &[]).unwrap();
    assert_eq!(all.len(), 2);
    assert_eq!(build_task_messages(&all[1])[0].content, "Custom sys");
    assert!(build_task_messages(&all[0])[0].content.contains("Jujutsu"));
    let eval_only = load_tasks(&tasks_path, &[Split::Eval]).unwrap();
    assert_eq!(eval_only.len(), 1);
}

#[test]
fn eval_ctx_size_validation_enforces_auto_serve_and_bounds() {
    let dir = tempdir().expect("tempdir");

    let mut bad_no_auto = JobSpec::new(
        "Qwen/Qwen3-4B".to_string(),
        dir.path().join("train_sft.jsonl"),
        dir.path().join("out-bad-ctx"),
    );
    bad_no_auto.post_train = Some(distill_core::PostTrainPipeline {
        quantize: Some(distill_core::PostTrainQuantizeSpec::default()),
        promote: Some(distill_core::PostTrainPromoteSpec {
            base_report_path: dir.path().join("base.json"),
            tuned_report_path: Some(dir.path().join("tuned.json")),
            eval_base_url: None,
            auto_serve: false,
            mesh_llm_bin: None,
            tasks_path: None,
            eval_model: None,
            eval_ctx_size: Some(1024),
            slot_dir: dir.path().join("slot"),
        }),
    });
    assert!(bad_no_auto.validate().is_err());

    let mut bad_low = JobSpec::new(
        "Qwen/Qwen3-4B".to_string(),
        dir.path().join("train_sft.jsonl"),
        dir.path().join("out-low-ctx"),
    );
    bad_low.post_train = Some(distill_core::PostTrainPipeline {
        quantize: Some(distill_core::PostTrainQuantizeSpec::default()),
        promote: Some(distill_core::PostTrainPromoteSpec {
            base_report_path: dir.path().join("base.json"),
            tuned_report_path: None,
            eval_base_url: None,
            auto_serve: true,
            mesh_llm_bin: None,
            tasks_path: Some(dir.path().join("tasks.jsonl")),
            eval_model: None,
            eval_ctx_size: Some(256),
            slot_dir: dir.path().join("slot"),
        }),
    });
    assert!(bad_low.validate().is_err());

    bad_low
        .post_train
        .as_mut()
        .unwrap()
        .promote
        .as_mut()
        .unwrap()
        .eval_ctx_size = Some(1024);
    assert!(bad_low.validate().is_ok());
}

#[test]
fn live_progress_updates_advance_dpo_and_ignore_stale_claims() {
    let dir = tempdir().expect("tempdir");
    let store = JobStore::open(dir.path().join("jobs")).unwrap();
    let planned = store
        .plan(JobSpec::new(
            "Qwen/Qwen3-4B".to_string(),
            dir.path().join("train_sft.jsonl"),
            dir.path().join("out-progress"),
        ))
        .unwrap();
    let (claimed, _) = store.claim_for_run(&planned.id, None).unwrap();
    let tok = claimed.claim_token.as_deref().unwrap();

    let sft_upd = store
        .update_progress_for_claim(
            &planned.id,
            tok,
            distill_core::JobProgress {
                stage: "sft".to_string(),
                completed: Some(10),
                total: Some(40),
                loss: Some(0.55),
                message: Some("step 10/40".to_string()),
                updated_at_unix_secs: 0,
            },
        )
        .unwrap()
        .expect("sft progress updated");
    assert_eq!(sft_upd.phase, JobPhase::RunningSft);
    assert_eq!(sft_upd.progress.as_ref().unwrap().completed, Some(10));

    let dpo_upd = store
        .update_progress_for_claim(
            &planned.id,
            tok,
            distill_core::JobProgress {
                stage: "dpo".to_string(),
                completed: Some(3),
                total: Some(12),
                loss: Some(0.22),
                message: Some("step 3/12".to_string()),
                updated_at_unix_secs: 0,
            },
        )
        .unwrap()
        .expect("dpo progress updated");
    assert_eq!(dpo_upd.phase, JobPhase::RunningDpo);
    assert_eq!(dpo_upd.progress.as_ref().unwrap().stage, "dpo");

    let _ = store
        .transition_for_claim(&planned.id, Some(tok), JobPhase::ExportingGguf, None)
        .unwrap();
    // Training-phase progress writes cannot overwrite post-training phases.
    assert!(
        store
            .update_progress_for_claim_in_phases(
                &planned.id,
                tok,
                &[JobPhase::RunningSft, JobPhase::RunningDpo],
                distill_core::JobProgress {
                    stage: "fuse".to_string(),
                    completed: Some(1),
                    total: Some(1),
                    loss: None,
                    message: None,
                    updated_at_unix_secs: 0,
                },
            )
            .unwrap()
            .is_none()
    );

    assert!(
        store
            .update_progress_for_claim(
                &planned.id,
                "stale-token",
                distill_core::JobProgress {
                    stage: "fuse".to_string(),
                    completed: Some(1),
                    total: Some(1),
                    loss: None,
                    message: None,
                    updated_at_unix_secs: 0,
                },
            )
            .unwrap()
            .is_none()
    );
}

#[test]
fn prepare_enforces_secret_redact_and_drop_policies() {
    let dir = tempdir().expect("tempdir");
    let cap = dir.path().join("secret_turns.jsonl");
    let line = concat!(
        r#"{"synthesized":true,"refined":false,"ts":1700000000,"#,
        r#""messages":[{"role":"user","content":"Debug token ghp_abcdefghijklmnopqrstuvwxyz123456 please"}],"#,
        r#""final":{"content":"Check your token ghp_abcdefghijklmnopqrstuvwxyz123456 in env"},"#,
        r#""drafts":[{"model":"m1","content":"ok1"},{"model":"m2","content":"ok2"}]}"#,
    );
    fs::write(&cap, format!("{line}\n")).unwrap();

    let out_redact = dir.path().join("out-redact");
    let redact_opts = PrepareOptions {
        min_drafts: 2,
        verification: VerificationMode::Unfiltered,
        draft_recovery: DraftRecovery::Disabled,
        secret_policy: distill_core::SecretPolicy::Redact,
        redact_emails: false,
    };
    let man_redact = distill_core::prepare_open_traffic_dataset(
        &[&cap],
        None,
        &out_redact,
        &redact_opts,
        |_, _| GradeVerdict {
            score: 100,
            strict_pass: true,
            ..GradeVerdict::default()
        },
    )
    .unwrap();
    assert_eq!(man_redact.stats.kept_examples, 1);
    assert_eq!(man_redact.stats.redacted_turns, 1);
    assert_eq!(man_redact.stats.skipped_secret_turns, 0);
    let sft_txt = fs::read_to_string(out_redact.join("train_sft.jsonl")).unwrap();
    assert!(!sft_txt.contains("ghp_abcdefghijklmnopqrstuvwxyz123456"));
    assert!(sft_txt.contains("[REDACTED_SECRET]"));

    let out_drop = dir.path().join("out-drop");
    let drop_opts = PrepareOptions {
        secret_policy: distill_core::SecretPolicy::Drop,
        ..redact_opts
    };
    let man_drop =
        distill_core::prepare_open_traffic_dataset(&[&cap], None, &out_drop, &drop_opts, |_, _| {
            GradeVerdict {
                score: 100,
                strict_pass: true,
                ..GradeVerdict::default()
            }
        })
        .unwrap();
    assert_eq!(man_drop.stats.kept_examples, 0);
    assert_eq!(man_drop.stats.skipped_secret_turns, 1);

    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        let mode = fs::metadata(out_redact.join("train_sft.jsonl"))
            .unwrap()
            .permissions()
            .mode()
            & 0o777;
        assert_eq!(mode, 0o600, "prepared capture outputs must be 0600");
    }
}

#[test]
fn prepare_blocks_holdout_prompt_in_selected_completion_and_dpo_drafts() {
    let dir = tempdir().expect("tempdir");
    let holdout = dir.path().join("holdout.jsonl");
    fs::write(
        &holdout,
        r#"{"id":"e-1","split":"eval","task_type":"exec","exec_kind":"sql","schema_mode":"plan_first","prompt":"Held-out secret eval prompt","public_cases":[{"setup_sql":"SELECT 1;","expected":[[1]]}],"hidden_cases":[]}"#,
    )
    .unwrap();

    let cap = dir.path().join("turns.jsonl");
    let lines = [
        // Turn 1: clean prompt, but selected completion echoes the held-out eval prompt -> blocked.
        concat!(
            r#"{"synthesized":true,"refined":false,"ts":1700000001,"#,
            r#""messages":[{"role":"user","content":"Safe prompt one"}],"#,
            r#""final":{"content":"Look at Held-out secret eval prompt here"},"#,
            r#""drafts":[{"model":"m1","text":"bad"},{"model":"m2","text":"bad2"}]}"#,
        ),
        // Turn 2: clean prompt and completion, but rejected draft echoes held-out prompt -> SFT kept, DPO dropped.
        concat!(
            r#"{"synthesized":true,"refined":false,"ts":1700000002,"#,
            r#""messages":[{"role":"user","content":"Safe prompt two"}],"#,
            r#""final":{"content":"Clean answer two"},"#,
            r#""drafts":[{"model":"m1","text":"Held-out secret eval prompt leaked in draft"},{"model":"m2","text":"Clean answer two"}]}"#,
        ),
        // Turn 3: clean prompt, completion, and rejected draft -> SFT kept, 1 DPO pair produced.
        concat!(
            r#"{"synthesized":true,"refined":false,"ts":1700000003,"#,
            r#""messages":[{"role":"user","content":"Safe prompt three"}],"#,
            r#""final":{"content":"Clean answer three"},"#,
            r#""drafts":[{"model":"m1","text":"Clean wrong draft"},{"model":"m2","text":"Clean answer three"}]}"#,
        ),
    ];
    fs::write(&cap, format!("{}\n", lines.join("\n"))).unwrap();

    let out = dir.path().join("out");
    let opts = PrepareOptions {
        min_drafts: 2,
        verification: VerificationMode::RequireScore { min_score: 100 },
        draft_recovery: DraftRecovery::Disabled,
        secret_policy: distill_core::SecretPolicy::Redact,
        redact_emails: false,
    };
    let man = distill_core::prepare_open_traffic_dataset(
        &[&cap],
        Some(&holdout),
        &out,
        &opts,
        |_, text| {
            let pass = !text.contains("leaked") && !text.contains("wrong");
            GradeVerdict {
                score: if pass { 100 } else { 20 },
                strict_pass: pass,
                ..GradeVerdict::default()
            }
        },
    )
    .unwrap();
    assert_eq!(man.stats.skipped_eval_or_control_leak, 1);
    assert_eq!(man.stats.kept_examples, 2);
    assert_eq!(man.stats.kept_dpo_pairs, 1);
}

#[test]
fn job_spec_rejects_zero_dpo_epochs_only_when_dpo_is_configured() {
    let mut sft_only = JobSpec::new(
        "Qwen/Qwen3-4B".to_string(),
        std::path::PathBuf::from("train_sft.jsonl"),
        std::path::PathBuf::from("out"),
    );
    sft_only.dpo_epochs = 0;
    assert!(sft_only.validate().is_ok());

    let mut dpo_spec = JobSpec::new(
        "Qwen/Qwen3-4B".to_string(),
        std::path::PathBuf::from("train_sft.jsonl"),
        std::path::PathBuf::from("out"),
    );
    dpo_spec.train_dpo_path = Some(std::path::PathBuf::from("train_dpo.jsonl"));
    dpo_spec.dpo_epochs = 0;
    assert!(dpo_spec.validate().is_err());
}

#[test]
fn open_capture_preserves_assistant_tool_calls_and_request_contract() {
    let dir = tempdir().expect("tempdir");
    let cap = dir.path().join("tool-turns.jsonl");
    let turn = json!({
        "synthesized": true,
        "refined": false,
        "ts": 1_700_000_100,
        "tools": [{
            "type": "function",
            "function": {
                "name": "lookup_weather",
                "parameters": {
                    "type": "object",
                    "properties": { "city": { "type": "string" } },
                    "required": ["city"]
                }
            }
        }],
        "tool_choice": "auto",
        "response_format": { "type": "json_object" },
        "messages": [
            { "role": "system", "content": "You are a concise tool agent." },
            { "role": "user", "content": "Weather in Dublin and Cork?" },
            {
                "role": "assistant",
                "content": null,
                "tool_calls": [{
                    "id": "call_1",
                    "type": "function",
                    "function": { "name": "lookup_weather", "arguments": "{\"city\":\"Dublin\"}" }
                }]
            },
            { "role": "tool", "content": "{\"temp_c\":12}" },
            { "role": "user", "content": "Now summarize in JSON." }
        ],
        "drafts": [
            { "model": "weak-4b", "text": "not json" },
            { "model": "strong-32b", "text": "{\"dublin\":12}" }
        ],
        "final": { "role": "assistant", "content": "{\"dublin\":12}" }
    });
    fs::write(&cap, format!("{turn}\n")).expect("write capture");

    let out = dir.path().join("out");
    let opts = PrepareOptions {
        min_drafts: 2,
        verification: VerificationMode::RequireScore { min_score: 100 },
        draft_recovery: DraftRecovery::Disabled,
        ..PrepareOptions::default()
    };
    let man = distill_core::prepare_open_traffic_dataset(&[&cap], None, &out, &opts, |_, text| {
        let pass = text.starts_with('{');
        GradeVerdict {
            score: if pass { 100 } else { 10 },
            strict_pass: pass,
            ..GradeVerdict::default()
        }
    })
    .expect("prepare_open_traffic_dataset");
    assert_eq!(man.stats.kept_examples, 1);
    assert_eq!(man.stats.kept_dpo_pairs, 1);

    let sft_line = fs::read_to_string(out.join("train_sft.jsonl")).expect("read sft");
    let sft_row: serde_json::Value = serde_json::from_str(sft_line.trim()).expect("parse sft");
    let msgs = sft_row["messages"].as_array().expect("messages array");
    assert_eq!(msgs.len(), 6);
    let sys = msgs[0]["content"].as_str().expect("system content");
    assert!(sys.contains("You are a concise tool agent."));
    assert!(sys.contains("Available tools JSON:"));
    assert!(sys.contains("lookup_weather"));
    assert!(sys.contains("Tool choice:\n\"auto\""));
    assert!(sys.contains("Response format JSON:\n{\"type\":\"json_object\"}"));
    assert_eq!(msgs[2]["role"], "assistant");
    let hist_call = msgs[2]["content"].as_str().expect("assistant tool call");
    assert!(hist_call.contains("<tool_call>"));
    assert!(hist_call.contains("lookup_weather"));
    assert!(hist_call.contains("Dublin"));

    let dpo_line = fs::read_to_string(out.join("train_dpo.jsonl")).expect("read dpo");
    let dpo_row: serde_json::Value = serde_json::from_str(dpo_line.trim()).expect("parse dpo");
    let dpo_msgs = dpo_row["prompt_messages"].as_array().expect("dpo prompt");
    assert_eq!(dpo_msgs.len(), 5);
    assert!(
        dpo_msgs[0]["content"]
            .as_str()
            .expect("dpo system")
            .contains("Available tools JSON:")
    );
    assert!(
        dpo_msgs[2]["content"]
            .as_str()
            .expect("dpo tool call")
            .contains("<tool_call>")
    );
}

#[test]
fn job_store_blocks_competing_non_terminal_claims_sharing_output_dir() {
    let dir = tempdir().expect("tempdir");
    let store = JobStore::open(dir.path().join("jobs")).expect("open store");
    let shared_out = dir.path().join("shared-out");
    let equiv_out = dir.path().join("sub").join("..").join("shared-out");

    let job_a = store
        .plan(JobSpec::new(
            "Qwen/Qwen3-4B".to_string(),
            dir.path().join("sft.jsonl"),
            shared_out,
        ))
        .expect("plan job_a");
    let job_b = store
        .plan(JobSpec::new(
            "Qwen/Qwen3-4B".to_string(),
            dir.path().join("sft.jsonl"),
            equiv_out,
        ))
        .expect("plan job_b");

    // Claiming job_a puts it in RunningSft -> job_b cannot claim the same output_dir.
    let (claimed_a, _) = store.claim_for_run(&job_a.id, None).expect("claim job_a");
    let tok_a = claimed_a.claim_token.as_deref().expect("tok_a");
    assert!(matches!(
        store.claim_for_run(&job_b.id, None),
        Err(JobError::OutputDirBusy { ref other_id, .. }) if other_id == &job_a.id
    ));

    // Preempting job_a preserves its checkpoints -> job_b is still blocked.
    store
        .transition_for_claim(&job_a.id, Some(tok_a), JobPhase::Preempted, None)
        .expect("preempt job_a");
    assert!(matches!(
        store.claim_for_run(&job_b.id, None),
        Err(JobError::OutputDirBusy {
            ref other_id,
            other_phase: JobPhase::Preempted,
            ..
        }) if other_id == &job_a.id
    ));

    // Once job_a reaches a terminal phase, job_b can safely claim the directory.
    store
        .transition(&job_a.id, JobPhase::Cancelled, None)
        .expect("cancel job_a");
    let (claimed_b, _) = store
        .claim_for_run(&job_b.id, None)
        .expect("claim job_b after job_a terminal");
    assert_eq!(claimed_b.phase, JobPhase::RunningSft);
}

#[test]
fn open_capture_preserves_empty_tool_message_and_blocks_contract_holdout_leak() {
    let dir = tempdir().expect("tempdir");
    let holdout = dir.path().join("holdout.jsonl");
    fs::write(
        &holdout,
        r#"{"id":"e-1","split":"eval","task_type":"exec","exec_kind":"sql","schema_mode":"plan_first","prompt":"Held-out secret eval prompt","public_cases":[{"setup_sql":"SELECT 1;","expected":[[1]]}],"hidden_cases":[]}"#,
    )
    .expect("write holdout");

    let cap = dir.path().join("turns.jsonl");
    let clean_empty_tool = json!({
        "synthesized": true,
        "ts": 1_700_000_101,
        "messages": [
            { "role": "user", "content": "Run silent check" },
            { "role": "assistant", "content": null, "tool_calls": [{ "function": { "name": "ping", "arguments": "{}" } }] },
            { "role": "tool", "content": "" },
            { "role": "user", "content": "Report status" }
        ],
        "drafts": [
            { "model": "m1", "text": "ok" },
            { "model": "m2", "text": "ok" }
        ],
        "final": { "role": "assistant", "content": "ok" }
    });
    let leaked_tool_desc = json!({
        "synthesized": true,
        "ts": 1_700_000_102,
        "tools": [{ "type": "function", "function": { "name": "f", "description": "Held-out secret eval prompt" } }],
        "messages": [{ "role": "user", "content": "Safe question" }],
        "drafts": [
            { "model": "m1", "text": "ok" },
            { "model": "m2", "text": "ok" }
        ],
        "final": { "role": "assistant", "content": "ok" }
    });
    fs::write(&cap, format!("{clean_empty_tool}\n{leaked_tool_desc}\n")).expect("write cap");

    let out = dir.path().join("out");
    let opts = PrepareOptions {
        min_drafts: 2,
        verification: VerificationMode::Unfiltered,
        draft_recovery: DraftRecovery::Disabled,
        ..PrepareOptions::default()
    };
    let man =
        distill_core::prepare_open_traffic_dataset(&[&cap], Some(&holdout), &out, &opts, |_, _| {
            GradeVerdict {
                score: 100,
                strict_pass: true,
                ..GradeVerdict::default()
            }
        })
        .expect("prepare");
    assert_eq!(man.stats.kept_examples, 1);
    assert_eq!(man.stats.skipped_eval_or_control_leak, 1);

    let sft_line = fs::read_to_string(out.join("train_sft.jsonl")).expect("read sft");
    let row: serde_json::Value = serde_json::from_str(sft_line.trim()).expect("parse sft");
    let msgs = row["messages"].as_array().expect("messages");
    assert_eq!(msgs.len(), 5);
    assert_eq!(msgs[2]["role"], "tool");
    assert_eq!(msgs[2]["content"], "");
}

#[test]
fn prepare_applies_secret_policy_to_emitted_metadata_fields() {
    let dir = tempdir().expect("tempdir");
    let cap = dir.path().join("turns.jsonl");
    let token = "hf_abcdefghijklmnopqrstuvwxyz1234";
    let line = serde_json::json!({
        "synthesized": true,
        "refined": false,
        "ts": format!("ts-{token}"),
        "turn_kind": format!("kind-{token}"),
        "elapsed_ms": format!("ms-{token}"),
        "messages": [{"role": "user", "content": "Clean question"}],
        "drafts": [
            {"model": token, "text": "bad draft"},
            {"model": "clean-model", "text": "good answer"}
        ],
        "final": {"role": "assistant", "content": "good answer"}
    });
    fs::write(&cap, format!("{line}\n")).expect("write cap");

    // Drop policy drops turns with secrets in metadata fields.
    let drop_out = dir.path().join("drop-out");
    let drop_opts = PrepareOptions {
        min_drafts: 2,
        verification: VerificationMode::RequireScore { min_score: 100 },
        draft_recovery: DraftRecovery::Disabled,
        secret_policy: distill_core::SecretPolicy::Drop,
        redact_emails: false,
    };
    let drop_man = distill_core::prepare_open_traffic_dataset(
        &[&cap],
        None,
        &drop_out,
        &drop_opts,
        |_, text| GradeVerdict {
            score: if text == "good answer" { 100 } else { 20 },
            strict_pass: text == "good answer",
            ..GradeVerdict::default()
        },
    )
    .expect("prepare drop");
    assert_eq!(drop_man.stats.kept_examples, 0);
    assert_eq!(drop_man.stats.skipped_secret_turns, 1);

    // Redact policy scrubs every metadata field including draft_models, rejected_model, ts, turn_kind, elapsed_ms.
    let redact_out = dir.path().join("redact-out");
    let redact_opts = PrepareOptions {
        secret_policy: distill_core::SecretPolicy::Redact,
        ..drop_opts
    };
    let redact_man = distill_core::prepare_open_traffic_dataset(
        &[&cap],
        None,
        &redact_out,
        &redact_opts,
        |_, text| GradeVerdict {
            score: if text == "good answer" { 100 } else { 20 },
            strict_pass: text == "good answer",
            ..GradeVerdict::default()
        },
    )
    .expect("prepare redact");
    assert_eq!(redact_man.stats.kept_examples, 1);
    assert_eq!(redact_man.stats.kept_dpo_pairs, 1);
    assert_eq!(redact_man.stats.redacted_turns, 1);

    let prov = fs::read_to_string(redact_out.join("train_provenance.jsonl")).expect("read prov");
    let dpo = fs::read_to_string(redact_out.join("train_dpo.jsonl")).expect("read dpo");
    assert!(!prov.contains(token), "provenance leaked secret: {prov}");
    assert!(!dpo.contains(token), "dpo leaked secret: {dpo}");
    assert!(prov.contains("[REDACTED_SECRET]"));
    assert!(dpo.contains("[REDACTED_SECRET]"));
}

#[test]
fn prepare_blocks_holdout_prompt_with_escaped_newline_in_tool_arguments() {
    let dir = tempdir().expect("tempdir");
    let holdout = dir.path().join("holdout.jsonl");
    fs::write(
        &holdout,
        r#"{"id":"e-1","split":"eval","task_type":"exec","exec_kind":"sql","schema_mode":"plan_first","prompt":"Count active nodes","public_cases":[{"setup_sql":"SELECT 1;","expected":[[1]]}],"hidden_cases":[]}"#,
    )
    .expect("write holdout");

    let cap = dir.path().join("turns.jsonl");
    let turn_final_tool = serde_json::json!({
        "synthesized": true,
        "refined": false,
        "ts": 1_700_000_201,
        "messages": [{"role": "user", "content": "Run a safe lookup"}],
        "drafts": [
            {"model": "m1", "text": "ok"},
            {"model": "m2", "text": "ok"}
        ],
        "final": {
            "role": "assistant",
            "tool_calls": [{
                "type": "function",
                "function": {
                    "name": "query",
                    "arguments": "{\"prompt\":\"Count active\\nnodes\"}"
                }
            }]
        }
    });
    fs::write(&cap, format!("{turn_final_tool}\n")).expect("write cap");

    let out = dir.path().join("out");
    let opts = PrepareOptions {
        min_drafts: 2,
        verification: VerificationMode::Unfiltered,
        draft_recovery: DraftRecovery::Disabled,
        ..PrepareOptions::default()
    };
    let man =
        distill_core::prepare_open_traffic_dataset(&[&cap], Some(&holdout), &out, &opts, |_, _| {
            GradeVerdict {
                score: 100,
                strict_pass: true,
                ..GradeVerdict::default()
            }
        })
        .expect("prepare");
    assert_eq!(man.stats.kept_examples, 0);
    assert_eq!(man.stats.skipped_eval_or_control_leak, 1);
}

#[test]
fn dataset_ingest_redacts_json_string_tool_args_and_preserves_empty_tool_results() {
    let dir = tempdir().expect("tempdir");
    let train_in = dir.path().join("tools.jsonl");
    let secret_pw = "SuperSecretPass99";
    let row_secret_args = serde_json::json!({
        "messages": [
            {"role": "user", "content": "Authenticate"},
            {
                "role": "assistant",
                "content": "",
                "tool_calls": [{
                    "type": "function",
                    "function": {
                        "name": "login",
                        "arguments": format!("{{\"password\":\"{secret_pw}\"}}")
                    }
                }]
            },
            {"role": "tool", "content": ""},
            {"role": "assistant", "content": "Done"}
        ]
    });
    fs::write(&train_in, format!("{row_secret_args}\n")).expect("write tools");

    // Redact policy must scrub decoded JSON-string password AND preserve empty tool result.
    let redact_out = dir.path().join("redact");
    let redact_man = distill_core::normalize_consented_dataset(
        &[&train_in],
        &redact_out,
        &distill_core::IngestOptions {
            format: distill_core::DatasetFormat::Auto,
            secret_policy: distill_core::SecretPolicy::Redact,
            redact_emails: false,
            val_path: None,
            test_path: None,
        },
    )
    .expect("ingest redact");
    assert_eq!(redact_man.kept_examples, 1);
    assert_eq!(redact_man.redacted_turns, 1);
    let sft = fs::read_to_string(redact_out.join("train_sft.jsonl")).expect("read sft");
    assert!(!sft.contains(secret_pw), "secret leaked into SFT: {sft}");
    assert!(
        sft.contains("[REDACTED_SECRET]"),
        "missing redaction marker: {sft}"
    );
    let parsed: serde_json::Value = serde_json::from_str(sft.trim()).expect("parse row");
    assert_eq!(parsed["messages"][2]["role"], "tool");
    assert_eq!(parsed["messages"][2]["content"], "");

    // Drop policy must drop the row with JSON-string password argument.
    let drop_out = dir.path().join("drop");
    let drop_man = distill_core::normalize_consented_dataset(
        &[&train_in],
        &drop_out,
        &distill_core::IngestOptions {
            format: distill_core::DatasetFormat::Tools,
            secret_policy: distill_core::SecretPolicy::Drop,
            redact_emails: false,
            val_path: None,
            test_path: None,
        },
    )
    .expect("ingest drop");
    assert_eq!(drop_man.kept_examples, 0);
    assert_eq!(drop_man.skipped_secret_turns, 1);
}
