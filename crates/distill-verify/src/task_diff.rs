//! Paired task-by-task Base vs. Tuned comparison statistics and diff rows.

use std::collections::BTreeMap;

use serde::{Deserialize, Serialize};

use crate::gate::EvalReport;
use crate::rubric::GradedTaskResult;

/// Paired task-level total-score comparison on a given split (`wins`, `losses`, `ties`).
#[derive(Debug, Clone, Copy, Default, PartialEq, Eq, Hash, Serialize, Deserialize)]
pub struct WinLossTie {
    /// Tasks where Tuned scored strictly higher than Base.
    pub wins: usize,
    /// Tasks where Tuned scored strictly lower than Base.
    pub losses: usize,
    /// Tasks where Tuned and Base achieved identical scores.
    pub ties: usize,
}

/// Outcome of comparing one matched task between Base and Tuned reports.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum PairedTaskOutcome {
    /// Tuned scored strictly higher than Base.
    Win,
    /// Tuned scored strictly lower than Base.
    Loss,
    /// Tuned and Base scored identically.
    Tie,
}

/// Per-task Base vs. Tuned score and diagnostic comparison row.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct PairedTaskDiff {
    /// Benchmark task ID.
    pub task_id: String,
    /// Split name (`"eval"`, `"control"`, etc.).
    pub split: String,
    /// Optional task slice/domain tag.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub slice: Option<String>,
    /// Base model total score (`0..=100`).
    pub base_score: u32,
    /// Tuned model total score (`0..=100`).
    pub tuned_score: u32,
    /// Signed score delta (`tuned_score - base_score`).
    pub score_delta: i32,
    /// Base model reasoning score (`0..=60`).
    pub base_reasoning: u32,
    /// Tuned model reasoning score (`0..=60`).
    pub tuned_reasoning: u32,
    /// Whether Base achieved `score == 100`.
    pub base_strict_pass: bool,
    /// Whether Tuned achieved `score == 100`.
    pub tuned_strict_pass: bool,
    /// Paired outcome (`win`, `loss`, or `tie`).
    pub outcome: PairedTaskOutcome,
    /// Diagnostic notes emitted for the Base result.
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub base_reasons: Vec<String>,
    /// Diagnostic notes emitted for the Tuned result.
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub tuned_reasons: Vec<String>,
}

/// Compute paired task-by-task `WinLossTie` between `base` and `tuned` on `split`.
#[must_use]
pub fn compute_win_loss_tie(base: &EvalReport, tuned: &EvalReport, split: &str) -> WinLossTie {
    let base_by_id: BTreeMap<&str, u32> = base
        .results
        .iter()
        .filter(|r| r.split == split)
        .map(|r| (r.task_id.as_str(), r.score))
        .collect();
    let mut out = WinLossTie::default();
    for row in tuned.results.iter().filter(|r| r.split == split) {
        if let Some(&b_score) = base_by_id.get(row.task_id.as_str()) {
            match row.score.cmp(&b_score) {
                std::cmp::Ordering::Greater => out.wins += 1,
                std::cmp::Ordering::Less => out.losses += 1,
                std::cmp::Ordering::Equal => out.ties += 1,
            }
        }
    }
    out
}

/// Compute per-task Base vs. Tuned diffs on `split`, ordered with regressions and largest score
/// changes first (deterministic tie-break by `task_id`).
#[must_use]
pub fn compute_paired_task_diffs(
    base: &EvalReport,
    tuned: &EvalReport,
    split: &str,
) -> Vec<PairedTaskDiff> {
    let base_by_id: BTreeMap<&str, &GradedTaskResult> = base
        .results
        .iter()
        .filter(|r| r.split == split)
        .map(|r| (r.task_id.as_str(), r))
        .collect();
    let mut diffs = Vec::new();
    for t_row in tuned.results.iter().filter(|r| r.split == split) {
        let Some(&b_row) = base_by_id.get(t_row.task_id.as_str()) else {
            continue;
        };
        let outcome = match t_row.score.cmp(&b_row.score) {
            std::cmp::Ordering::Greater => PairedTaskOutcome::Win,
            std::cmp::Ordering::Less => PairedTaskOutcome::Loss,
            std::cmp::Ordering::Equal => PairedTaskOutcome::Tie,
        };
        let score_delta =
            i32::try_from(t_row.score).unwrap_or(0) - i32::try_from(b_row.score).unwrap_or(0);
        diffs.push(PairedTaskDiff {
            task_id: t_row.task_id.clone(),
            split: t_row.split.clone(),
            slice: t_row.slice.clone().or_else(|| b_row.slice.clone()),
            base_score: b_row.score,
            tuned_score: t_row.score,
            score_delta,
            base_reasoning: b_row.reasoning_score,
            tuned_reasoning: t_row.reasoning_score,
            base_strict_pass: b_row.strict_pass,
            tuned_strict_pass: t_row.strict_pass,
            outcome,
            base_reasons: b_row.reasons.clone(),
            tuned_reasons: t_row.reasons.clone(),
        });
    }
    diffs.sort_by(|a, b| {
        let rank = |o: PairedTaskOutcome| match o {
            PairedTaskOutcome::Loss => 0_u8,
            PairedTaskOutcome::Win => 1_u8,
            PairedTaskOutcome::Tie => 2_u8,
        };
        rank(a.outcome)
            .cmp(&rank(b.outcome))
            .then_with(|| b.score_delta.abs().cmp(&a.score_delta.abs()))
            .then_with(|| a.task_id.cmp(&b.task_id))
    });
    diffs
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::gate::EvalReport;
    use std::collections::BTreeMap;

    fn row(
        task_id: &str,
        split: &str,
        slice: Option<&str>,
        score: u32,
        reasoning: u32,
        reasons: &[&str],
    ) -> GradedTaskResult {
        GradedTaskResult {
            task_id: task_id.to_string(),
            split: split.to_string(),
            slice: slice.map(ToString::to_string),
            score,
            reasoning_score: reasoning,
            style_score: score.saturating_sub(reasoning),
            strict_pass: score == 100,
            grounding_violation: false,
            should_escalate: false,
            reasons: reasons.iter().map(|s| (*s).to_string()).collect(),
            checks: BTreeMap::new(),
            elapsed_ms: 10.0,
        }
    }

    fn report(rows: Vec<GradedTaskResult>) -> EvalReport {
        EvalReport {
            model: "test".to_string(),
            base_url: None,
            tasks_file: None,
            tasks_sha256: None,
            model_sha256: None,
            summary: BTreeMap::new(),
            results: rows,
        }
    }

    #[test]
    fn compute_win_loss_tie_counts_multiple_outcomes_and_filters_split() {
        let base = report(vec![
            row("w1", "eval", Some("sql"), 40, 20, &[]),
            row("w2", "eval", Some("sql"), 50, 25, &[]),
            row("l1", "eval", Some("jq"), 100, 60, &[]),
            row("l2", "eval", Some("jq"), 80, 40, &[]),
            row("t1", "eval", Some("cli"), 60, 30, &[]),
            row("t2", "eval", Some("cli"), 100, 60, &[]),
            row("ctrl1", "control", None, 100, 60, &[]),
        ]);
        let tuned = report(vec![
            row("w1", "eval", Some("sql"), 100, 60, &[]),
            row("w2", "eval", Some("sql"), 90, 50, &[]),
            row("l1", "eval", Some("jq"), 50, 20, &[]),
            row("l2", "eval", Some("jq"), 70, 35, &[]),
            row("t1", "eval", Some("cli"), 60, 30, &[]),
            row("t2", "eval", Some("cli"), 100, 60, &[]),
            row("ctrl1", "control", None, 20, 10, &[]),
            row("unmatched", "eval", None, 100, 60, &[]),
        ]);

        let eval_wlt = compute_win_loss_tie(&base, &tuned, "eval");
        assert_eq!(
            eval_wlt,
            WinLossTie {
                wins: 2,
                losses: 2,
                ties: 2,
            }
        );

        let ctrl_wlt = compute_win_loss_tie(&base, &tuned, "control");
        assert_eq!(
            ctrl_wlt,
            WinLossTie {
                wins: 0,
                losses: 1,
                ties: 0,
            }
        );
    }

    #[test]
    fn compute_paired_task_diffs_orders_losses_wins_ties_and_preserves_signed_deltas() {
        let base = report(vec![
            row("tie-b", "eval", Some("cli"), 100, 60, &["base-ok"]),
            row("tie-a", "eval", Some("cli"), 60, 30, &[]),
            row("win-small", "eval", Some("sql"), 70, 40, &["slow"]),
            row("win-big", "eval", Some("sql"), 20, 10, &["err"]),
            row("loss-small", "eval", Some("jq"), 80, 50, &[]),
            row("loss-big", "eval", Some("jq"), 100, 60, &[]),
            row("other-split", "control", None, 100, 60, &[]),
        ]);
        let tuned = report(vec![
            row("tie-b", "eval", None, 100, 60, &["tuned-ok"]),
            row("tie-a", "eval", Some("cli"), 60, 30, &[]),
            row("win-small", "eval", Some("sql"), 85, 50, &[]),
            row("win-big", "eval", None, 100, 60, &["fixed"]),
            row("loss-small", "eval", Some("jq"), 70, 40, &["minor"]),
            row("loss-big", "eval", Some("jq"), 30, 10, &["regressed"]),
            row("other-split", "control", None, 10, 0, &[]),
            row("tuned-only", "eval", None, 100, 60, &[]),
        ]);

        let diffs = compute_paired_task_diffs(&base, &tuned, "eval");
        let ids: Vec<&str> = diffs.iter().map(|d| d.task_id.as_str()).collect();
        assert_eq!(
            ids,
            vec![
                "loss-big",
                "loss-small",
                "win-big",
                "win-small",
                "tie-a",
                "tie-b",
            ]
        );

        assert_eq!(diffs[0].outcome, PairedTaskOutcome::Loss);
        assert_eq!(diffs[0].score_delta, -70);
        assert!(diffs[0].base_strict_pass);
        assert!(!diffs[0].tuned_strict_pass);
        assert_eq!(diffs[0].tuned_reasons, vec!["regressed"]);

        assert_eq!(diffs[2].outcome, PairedTaskOutcome::Win);
        assert_eq!(diffs[2].score_delta, 80);
        assert_eq!(diffs[2].slice.as_deref(), Some("sql"));
        assert!(!diffs[2].base_strict_pass);
        assert!(diffs[2].tuned_strict_pass);
        assert_eq!(diffs[2].base_reasons, vec!["err"]);
        assert_eq!(diffs[2].tuned_reasons, vec!["fixed"]);

        assert_eq!(diffs[5].outcome, PairedTaskOutcome::Tie);
        assert_eq!(diffs[5].score_delta, 0);
        assert_eq!(diffs[5].slice.as_deref(), Some("cli"));
    }
}
