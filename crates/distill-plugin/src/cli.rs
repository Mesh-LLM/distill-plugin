//! Command-line definition for dual-mode `mesh-distill` (standalone CLI + Mesh-LLM v3 plugin).

use std::path::PathBuf;

use clap::{Args, Parser, Subcommand};

use crate::paths::resolve_jobs_dir;
use crate::setup_worker::SetupBackend;

/// Top-level CLI for `mesh-distill`.
#[derive(Debug, Parser)]
#[command(
    name = "mesh-distill",
    version,
    about = "Idle-GPU MoA distillation, deterministic verification, and bounded LoRA/DPO trainer plugin for Mesh-LLM"
)]
pub struct Cli {
    /// Print the packaged `PluginManifest` JSON to stdout and exit (`mesh-llm` command-plugin schema probe).
    #[arg(long, global = true, default_value_t = false)]
    pub print_package_manifest: bool,

    /// Shared daemon and plugin options.
    #[command(flatten)]
    pub plugin_args: PluginArgs,

    /// Optional standalone CLI subcommand; runs in Mesh-LLM v3 plugin mode when omitted.
    #[command(subcommand)]
    pub command: Option<Command>,
}

/// Default Python interpreter name for isolated GPU worker subprocesses.
pub const DEFAULT_WORKER_PYTHON: &str = if cfg!(windows) { "python" } else { "python3" };

/// Default relative path to the packaged GPU worker script inside a release archive or repo checkout.
pub const DEFAULT_WORKER_SCRIPT: &str = if cfg!(all(target_os = "macos", target_arch = "aarch64")) {
    "workers/mlx-lora/worker.py"
} else {
    "workers/cuda-qlora/worker.py"
};

/// Shared daemon/plugin configuration options.
#[derive(Debug, Clone, Args)]
pub struct PluginArgs {
    /// Directory storing atomic restart-safe job JSON records (defaults to `$XDG_STATE_HOME/mesh-distill/jobs`).
    #[arg(long, global = true, env = "MESH_DISTILL_JOBS_DIR")]
    pub jobs_dir: Option<PathBuf>,

    /// Python interpreter used for isolated `QLoRA`/DPO GPU worker subprocesses.
    #[arg(
        long,
        global = true,
        env = "MESH_DISTILL_WORKER_PYTHON",
        default_value = DEFAULT_WORKER_PYTHON
    )]
    pub worker_python: PathBuf,

    /// Path to the isolated GPU worker script (`workers/cuda-qlora/worker.py`, resolved next to the plugin binary when installed).
    #[arg(
        long,
        global = true,
        env = "MESH_DISTILL_WORKER_SCRIPT",
        default_value = DEFAULT_WORKER_SCRIPT
    )]
    pub worker_script: PathBuf,

    /// Path to `mesh-llm` binary for preflight checks.
    #[arg(
        long,
        global = true,
        env = "MESH_DISTILL_MESH_BIN",
        default_value = "mesh-llm"
    )]
    pub mesh_llm: String,

    /// Disable automatic GPU worker preemption on incoming local inference.
    #[arg(long, global = true)]
    pub no_preempt: bool,

    /// Automatically resume `Preempted` jobs once local inference has stayed idle for this many seconds (`0` disables; `init-config` defaults to `90`).
    #[arg(long, global = true, env = "MESH_DISTILL_AUTO_RESUME_IDLE_SECS")]
    pub auto_resume_idle_secs: Option<u64>,

    /// Optional thermal ceiling in degrees Celsius (`40..=110`); defers training admission when GPU/SoC temperature meets or exceeds this limit.
    #[arg(
        long,
        global = true,
        env = "MESH_DISTILL_MAX_TEMP_CELSIUS",
        value_parser = clap::value_parser!(u32).range(40..=110)
    )]
    pub max_temp_celsius: Option<u32>,

    /// Optional minimum free disk space in GiB (`1..=10000`) required on `output_dir` before admitting a job.
    #[arg(
        long,
        global = true,
        env = "MESH_DISTILL_MIN_FREE_DISK_GIB",
        value_parser = clap::value_parser!(u32).range(1..=10_000)
    )]
    pub min_free_disk_gib: Option<u32>,

    /// Optional maximum Jetson INA3221 board power in milliwatts (`1000..=1000000`) before deferring training admission.
    #[arg(
        long,
        global = true,
        env = "MESH_DISTILL_MAX_POWER_MW",
        value_parser = clap::value_parser!(u64).range(1_000..=1_000_000)
    )]
    pub max_power_mw: Option<u64>,

    /// Optional default per-job wall-time ceiling in seconds (`60..=604800`) before clean checkpoint preemption.
    #[arg(
        long,
        global = true,
        env = "MESH_DISTILL_MAX_WALL_SECS",
        value_parser = clap::value_parser!(u64).range(60..=604_800)
    )]
    pub max_wall_secs: Option<u64>,

    /// Optional path to atomically write Prometheus textfile metrics (`node_exporter --collector.textfile.directory`).
    #[arg(long, global = true, env = "MESH_DISTILL_METRICS_TEXTFILE")]
    pub metrics_textfile: Option<PathBuf>,

    /// Optional HTTP bind address (e.g. `127.0.0.1:9464`) serving Prometheus `/metrics` and `/health`.
    #[arg(long, global = true, env = "MESH_DISTILL_METRICS_ADDR")]
    pub metrics_addr: Option<std::net::SocketAddr>,
}

impl PluginArgs {
    /// Resolve `jobs_dir`, defaulting to `$XDG_STATE_HOME/mesh-distill/jobs` when unset.
    #[must_use]
    pub fn resolved_jobs_dir(&self) -> PathBuf {
        resolve_jobs_dir(self.jobs_dir.as_deref())
    }

    /// Resolve runtime idle-GPU auto-resume cooldown in seconds (`0` disables when unset).
    #[must_use]
    pub fn resolved_auto_resume_idle_secs(&self) -> u64 {
        self.auto_resume_idle_secs.unwrap_or(0)
    }

    /// Resolve the `init-config` idle-GPU auto-resume cooldown in seconds (defaults to `90` when
    /// neither `--auto-resume-idle-secs` nor `MESH_DISTILL_AUTO_RESUME_IDLE_SECS` was provided).
    #[must_use]
    pub fn resolved_init_config_auto_resume_idle_secs(&self) -> u64 {
        self.auto_resume_idle_secs.unwrap_or(90)
    }
}

/// Subcommands supported by `mesh-distill`.
#[derive(Debug, Subcommand)]
pub enum Command {
    /// Print the Mesh-LLM v3 plugin manifest JSON.
    Manifest,

    /// Run as a Mesh-LLM v3 plugin over host IPC.
    Plugin,

    /// Probe host RAM, GPU/Jetson unified memory, INA3221 power rail, and distillation tools.
    Check {
        /// Emit structured JSON instead of human-readable text.
        #[arg(long)]
        json: bool,
    },

    /// Print a ready-to-paste `[[plugin]]` configuration block for `~/.mesh-llm/config.toml`.
    InitConfig,

    /// Create or update the managed isolated Python virtual environment for CUDA or MLX training workers.
    SetupWorker {
        /// Target training backend (`auto` selects `mlx` on Apple Silicon, `cuda` elsewhere).
        #[arg(long, value_enum, default_value_t = SetupBackend::Auto)]
        backend: SetupBackend,
        /// Destination virtual environment directory (defaults to `$XDG_DATA_HOME/mesh-distill/venv`).
        #[arg(long)]
        venv_dir: Option<PathBuf>,
        /// Optional base Python executable used to create the venv.
        #[arg(long)]
        python: Option<PathBuf>,
        /// Optional extra `PyTorch` wheel index URL (e.g. `https://download.pytorch.org/whl/cu124`).
        #[arg(long)]
        torch_index_url: Option<String>,
        /// Print the JSON setup plan without creating or modifying any files.
        #[arg(long)]
        dry_run: bool,
    },

    /// Verify all `reference_solution` entries in a benchmark JSONL suite (`score == 100`).
    VerifySuite {
        /// Path to the benchmark task JSONL suite.
        #[arg(long)]
        tasks: PathBuf,
    },

    /// Filter `#3298` `MESH_MOA_CAPTURE_PATH` JSONL logs into verified SFT + DPO datasets.
    Prepare {
        /// One or more `#3298` `moa-turns.jsonl` capture files.
        #[arg(long = "capture", required = true, num_args = 1..)]
        captures: Vec<PathBuf>,
        /// Benchmark task JSONL suite used for rubric verification and leak blocking (defaults to `benchmarks/gate0/prompts/fleet_sql_tasks.jsonl` when `--open-traffic` is omitted).
        #[arg(long)]
        tasks: Option<PathBuf>,
        /// Destination directory for `train_sft.jsonl`, `train_dpo.jsonl`, and `manifest.json`.
        #[arg(long, default_value = "data/prepared")]
        out_dir: PathBuf,
        /// Minimum worker drafts required per captured turn.
        #[arg(long, default_value_t = 2)]
        min_drafts: usize,
        /// Minimum deterministic rubric score required (`0..=100`).
        #[arg(
            long,
            default_value_t = 100,
            value_parser = clap::value_parser!(u32).range(0..=100)
        )]
        min_score: u32,
        /// Skip deterministic task grading (`VerificationMode::Unfiltered`).
        #[arg(long)]
        no_grade_filter: bool,
        /// Rescue unverified reducer finals using verified `#3298` worker drafts.
        #[arg(long)]
        recover_verified_drafts: bool,
        /// Verify open-traffic `#3298` turns via JSON-Schema, `OpenAI` tool-call contracts, and draft consensus without a training `tasks.jsonl`.
        #[arg(long)]
        open_traffic: bool,
        /// Optional held-out evaluation `tasks.jsonl` suite whose `eval`/`control` prompts must still be blocked in `--open-traffic` mode.
        #[arg(long)]
        holdout_tasks: Option<PathBuf>,
        /// How to handle credentials/secrets detected in captured turns (`redact`, `drop`, or `off`).
        #[arg(long, default_value = "redact")]
        secret_policy: distill_core::SecretPolicy,
        /// Also scrub or drop email addresses in addition to credentials/secrets.
        #[arg(long)]
        redact_emails: bool,
    },

    /// Normalize explicit consented JSONL (`chat`, `tools`, `completions`, `text`) into redacted `train_sft.jsonl` + split SHA-256 `manifest.json`.
    Ingest {
        /// One or more explicit consented training JSONL files.
        #[arg(long = "input", required = true, num_args = 1..)]
        inputs: Vec<PathBuf>,
        /// Input JSONL schema (`auto`, `chat`, `tools`, `completions`, or `text`).
        #[arg(long, default_value = "auto")]
        format: distill_core::DatasetFormat,
        /// Destination directory for `train_sft.jsonl`, optional `val_sft.jsonl`, and `manifest.json`.
        #[arg(long, default_value = "data/ingested")]
        out_dir: PathBuf,
        /// Optional explicit held-out validation JSONL split normalized to `val_sft.jsonl` and hashed.
        #[arg(long)]
        val: Option<PathBuf>,
        /// Optional explicit held-out test JSONL split hashed into `manifest.json`.
        #[arg(long)]
        test: Option<PathBuf>,
        /// How to handle credentials/secrets (`redact`, `drop`, or `off`).
        #[arg(long, default_value = "redact")]
        secret_policy: distill_core::SecretPolicy,
        /// Also scrub or drop email addresses in addition to credentials/secrets.
        #[arg(long)]
        redact_emails: bool,
    },

    /// Inspect or prune raw `#3298` `MESH_MOA_CAPTURE_PATH` JSONL logs (`inspect`, `prune`).
    Capture {
        /// Capture log maintenance action.
        #[command(subcommand)]
        action: CaptureCmd,
    },

    /// Evaluate a live `OpenAI`-compatible `mesh-llm serve` endpoint on `eval,control` splits.
    Grade {
        /// Base `/v1` HTTP(S) URL of the live inference server.
        #[arg(long)]
        base_url: String,
        /// Model name sent in `/chat/completions` requests.
        #[arg(long)]
        model: String,
        /// Optional local GGUF file served by the endpoint (records `model_sha256` for verified promotion).
        #[arg(long)]
        model_gguf: Option<PathBuf>,
        /// Benchmark task JSONL path.
        #[arg(long, default_value = "benchmarks/gate0/prompts/fleet_sql_tasks.jsonl")]
        tasks: PathBuf,
        /// Comma-separated splits to evaluate.
        #[arg(long, default_value = "eval,control")]
        splits: String,
        /// Maximum completion tokens per task.
        #[arg(long, default_value_t = 1024)]
        max_tokens: u32,
        /// Per-request HTTP timeout in seconds.
        #[arg(
            long,
            default_value_t = 180,
            value_parser = clap::value_parser!(u64).range(1..)
        )]
        timeout_secs: u64,
        /// Optional bearer token for remote endpoints.
        #[arg(long, env = "MESH_DISTILL_API_KEY", hide_env_values = true)]
        api_key: Option<String>,
        /// Output JSON report path.
        #[arg(long)]
        out: PathBuf,
    },

    /// Compare `base.json` vs `tuned.json` (+ optional `teacher.json`) and print `#2575` Go/No-Go verdict.
    Compare {
        /// Baseline evaluation report JSON.
        base: PathBuf,
        /// Distilled/tuned evaluation report JSON.
        tuned: PathBuf,
        /// Optional `MoA` teacher evaluation report JSON.
        #[arg(long)]
        teacher: Option<PathBuf>,
        /// Minimum tasks required in an `eval` slice before enforcing per-slice regression checks.
        #[arg(long)]
        min_slice_count: Option<std::num::NonZeroUsize>,
        /// Emit structured JSON instead of a Markdown table.
        #[arg(long)]
        json: bool,
    },

    /// Print the `SafeTensors` -> BF16 GGUF -> quantized GGUF export plan.
    ExportPlan {
        /// Base Hugging Face model ID.
        #[arg(long)]
        base_model: String,
        /// Input PEFT `LoRA` adapter directory.
        #[arg(long)]
        adapter_dir: PathBuf,
        /// Scratch directory for fused `SafeTensors` and GGUF outputs.
        #[arg(long)]
        work_dir: PathBuf,
        /// Quantization scheme (e.g., `Q4_K_M`).
        #[arg(long, default_value = "Q4_K_M")]
        quant_type: String,
        /// Path or binary name for `skippy-quantize`.
        #[arg(long, default_value = "skippy-quantize")]
        skippy_quantize: PathBuf,
    },

    /// Atomically promote a candidate GGUF if and only if Base vs. Tuned passes all Go/No-Go gates.
    Promote {
        /// Candidate quantized GGUF file path.
        #[arg(long)]
        candidate_gguf: PathBuf,
        /// Baseline evaluation report JSON.
        #[arg(long)]
        base_report: PathBuf,
        /// Candidate evaluation report JSON.
        #[arg(long)]
        tuned_report: PathBuf,
        /// Directory holding `active.json` promotion state (defaults to `$XDG_STATE_HOME/mesh-distill/promoted`).
        #[arg(long)]
        slot_dir: Option<PathBuf>,
        /// Allow promoting when `tuned_report` does not carry a `model_sha256` digest.
        #[arg(long)]
        allow_unverified_digest: bool,
    },

    /// Atomically roll back `slot_dir/active.json` to the previous verified GGUF.
    Rollback {
        /// Directory holding `active.json` promotion state (defaults to `$XDG_STATE_HOME/mesh-distill/promoted`).
        #[arg(long)]
        slot_dir: Option<PathBuf>,
    },

    /// Inspect promoted GGUF slot status and rollback availability (`status`).
    Slot {
        /// Slot inspection action.
        #[command(subcommand)]
        action: SlotCmd,
    },

    /// Cryptographically inspect and verify `#1923` `bundle-manifest.json` artifacts (`verify`).
    Bundle {
        /// Bundle verification action.
        #[command(subcommand)]
        action: BundleCmd,
    },

    /// Stage sanitized, leak-checked Hugging Face Dataset or Model directories locally.
    StageHf {
        /// Staging target (`dataset` or `model`).
        #[command(subcommand)]
        target: Box<StageHfCmd>,
    },

    /// Manage durable restart-safe `#1923` training jobs (`plan`, `run`, `status`, `list`, `cancel`).
    Job {
        /// Job lifecycle action.
        #[command(subcommand)]
        action: JobCmd,
    },

    /// Manage persistent hardware training profiles (`list`, `save`, `delete`).
    Profile {
        /// Profile management action.
        #[command(subcommand)]
        action: ProfileCmd,
    },

    /// Print live host/job/slot summary, ordered next-step recommendations, and workflow playbook as JSON.
    Guide {
        /// Omit the embedded `SKILL.md` markdown playbook for compact output.
        #[arg(long)]
        no_playbook: bool,
    },

    /// Discover and rank evaluation JSON reports by eval strict-pass % and reasoning score.
    Reports {
        /// Optional additional evaluation JSON file paths to include alongside auto-discovered reports.
        #[arg(long = "extra")]
        extra: Vec<String>,
    },

    /// Send one bounded smoke-test prompt to a loopback `http://` or `https://` `/v1` endpoint.
    TestEndpoint {
        /// OpenAI-compatible `/v1` base URL (loopback `http://` or `https://`).
        #[arg(long, default_value = "http://127.0.0.1:9337/v1")]
        base_url: String,
        /// Model identifier served by the endpoint.
        #[arg(long)]
        model: String,
        /// User prompt text to send.
        #[arg(long)]
        prompt: String,
        /// Optional system instruction prepended before the user prompt.
        #[arg(long)]
        system_prompt: Option<String>,
        /// Maximum tokens to generate (`1..=1024`).
        #[arg(long, default_value_t = 256)]
        max_tokens: u32,
        /// HTTP timeout in seconds (`5..=120`).
        #[arg(long, default_value_t = 45)]
        timeout_secs: u64,
    },

    /// Search public Hugging Face Hub models or datasets (read-only, no credentials sent).
    SearchHf {
        /// Search query (e.g. `Qwen3-4B`).
        query: String,
        /// Catalog kind (`models` or `datasets`).
        #[arg(long, default_value = "models")]
        kind: String,
        /// Maximum results (`1..=15`).
        #[arg(long, default_value_t = 8)]
        limit: usize,
    },

    /// One-shot end-to-end `#2575`/`#1923` distillation: prepare -> yield gate -> plan -> run -> bundle verify.
    Distill(Box<DistillArgs>),
}

/// Arguments for `mesh-distill stage-hf model`.
#[derive(Debug, Clone, Args)]
pub struct StageHfModelArgs {
    /// Baseline evaluation report JSON.
    #[arg(long)]
    pub base_report: PathBuf,
    /// Tuned evaluation report JSON.
    #[arg(long)]
    pub tuned_report: PathBuf,
    /// Optional `MoA` teacher evaluation report JSON.
    #[arg(long)]
    pub teacher_report: Option<PathBuf>,
    /// Optional Stage 1 SFT `run_config.json`.
    #[arg(long)]
    pub run_config: Option<PathBuf>,
    /// Optional Stage 2 DPO `dpo_config.json`.
    #[arg(long)]
    pub dpo_config: Option<PathBuf>,
    /// Optional PEFT `LoRA` adapter directory.
    #[arg(long)]
    pub adapter_dir: Option<PathBuf>,
    /// Quantized GGUF filename documented in the Model Card.
    #[arg(long, default_value = "Qwen3-4B-v41-dpo-Q4_K_M.gguf")]
    pub quant_gguf_name: String,
    /// Optional whole-file SHA-256 of the quantized GGUF.
    #[arg(long)]
    pub quant_gguf_sha256: Option<String>,
    /// Optional byte size of the quantized GGUF.
    #[arg(long)]
    pub quant_gguf_bytes: Option<u64>,
    /// Optional custom export method paragraph.
    #[arg(long)]
    pub export_method: Option<String>,
    /// Destination staging directory.
    #[arg(long, default_value = "staging/hf-model")]
    pub out_dir: PathBuf,
    /// Target Hugging Face model repo ID (e.g., `org/Qwen3-4B-MoA-Distill-GGUF`).
    #[arg(long)]
    pub repo_id: String,
    /// Base Hugging Face model ID.
    #[arg(long, default_value = "Qwen/Qwen3-4B")]
    pub base_model: String,
    /// Linked Hugging Face dataset repo ID (e.g., `org/mesh-moa-distill-v0`).
    #[arg(long)]
    pub dataset_repo_id: String,
    /// Optional linked Hugging Face base edge-quantization suite repo ID.
    #[arg(long)]
    pub base_edge_repo_id: Option<String>,
    /// Optional Hugging Face user or organization recorded in `quantized_by`.
    #[arg(long)]
    pub quantized_by: Option<String>,
    /// Source GitHub repository URL.
    #[arg(long, default_value = "https://github.com/Mesh-LLM/distill-plugin")]
    pub source_repo_url: String,
}

/// Arguments for `mesh-distill stage-hf dataset`.
#[derive(Debug, Clone, Args)]
pub struct StageHfDatasetArgs {
    /// Prepared dataset directory from `mesh-distill prepare`.
    #[arg(long)]
    pub prepared_dir: PathBuf,
    /// Benchmark task JSONL path.
    #[arg(long, default_value = "benchmarks/gate0/prompts/fleet_sql_tasks.jsonl")]
    pub tasks: PathBuf,
    /// Optional `label=report.json` pairs flattened into the `eval_runs` config.
    #[arg(long = "eval-report")]
    pub eval_reports: Vec<String>,
    /// Destination staging directory.
    #[arg(long, default_value = "staging/hf-dataset")]
    pub out_dir: PathBuf,
    /// Target Hugging Face dataset repo ID (e.g., `org/mesh-moa-distill-v0`).
    #[arg(long)]
    pub repo_id: String,
    /// Optional linked Hugging Face model repo ID shown in the Dataset Card.
    #[arg(long)]
    pub model_repo_id: Option<String>,
    /// Source GitHub repository URL.
    #[arg(long, default_value = "https://github.com/Mesh-LLM/distill-plugin")]
    pub source_repo_url: String,
    /// Optional evaluation split summary blurb.
    #[arg(long)]
    pub domain_summary: Option<String>,
    /// Optional capture provenance note.
    #[arg(long)]
    pub capture_note: Option<String>,
}

/// Subcommands under `mesh-distill stage-hf`.
#[derive(Debug, Subcommand)]
pub enum StageHfCmd {
    /// Stage a sanitized Hugging Face Dataset bundle.
    Dataset(Box<StageHfDatasetArgs>),
    /// Stage a sanitized Hugging Face Model bundle.
    Model(Box<StageHfModelArgs>),
}

/// Arguments for `mesh-distill distill`.
#[derive(Debug, Clone, Args)]
#[expect(
    clippy::struct_excessive_bools,
    reason = "clap CLI flag struct mirrors prepare + job plan + dry-run flags"
)]
pub struct DistillArgs {
    /// One or more `#3298` `moa-turns.jsonl` capture files.
    #[arg(long = "capture", required = true, num_args = 1..)]
    pub captures: Vec<PathBuf>,
    /// Benchmark task JSONL suite (defaults to `benchmarks/gate0/prompts/fleet_sql_tasks.jsonl` when `--open-traffic` is omitted).
    #[arg(long)]
    pub tasks: Option<PathBuf>,
    /// Verify open-traffic `#3298` turns via JSON-Schema, `OpenAI` tool-call contracts, and draft consensus without a training `tasks.jsonl`.
    #[arg(long)]
    pub open_traffic: bool,
    /// Optional held-out evaluation `tasks.jsonl` suite whose `eval`/`control` prompts must be blocked in `--open-traffic` mode.
    #[arg(long)]
    pub holdout_tasks: Option<PathBuf>,
    /// Hardware-aware training profile (`auto`, `edge`, `apu-rocm`, `workstation`, `datacenter`, `apple-silicon`, `apple-silicon-pro`, `cpu-smoke`, or custom saved ID) setting defaults unless overridden by explicit flags.
    #[arg(long)]
    pub profile: Option<String>,
    /// Working directory receiving `prepared/` and `artifacts/`.
    #[arg(long, default_value = "distill-run")]
    pub work_dir: PathBuf,
    /// Base Hugging Face model ID (defaults to profile or `Qwen/Qwen3-4B`).
    #[arg(long)]
    pub base_model: Option<String>,
    /// Optional pinned Hugging Face revision/commit SHA for `base_model`.
    #[arg(long)]
    pub base_model_revision: Option<String>,
    /// Optional explicit recipe (`sft-lora`, `sft-dpo-lora`, or `orpo-lora`); auto-selected from extracted DPO pairs when omitted.
    #[arg(long)]
    pub recipe: Option<distill_core::TrainRecipe>,
    /// Minimum `#3298` worker drafts required per captured turn.
    #[arg(long, default_value_t = 2)]
    pub min_drafts: usize,
    /// Minimum deterministic rubric score required (`0..=100`).
    #[arg(
        long,
        default_value_t = 100,
        value_parser = clap::value_parser!(u32).range(0..=100)
    )]
    pub min_score: u32,
    /// Skip deterministic task grading (`VerificationMode::Unfiltered`).
    #[arg(long)]
    pub no_grade_filter: bool,
    /// Rescue unverified reducer finals using verified `#3298` worker drafts.
    #[arg(long)]
    pub recover_verified_drafts: bool,
    /// How to handle credentials/secrets detected in captured turns (`redact`, `drop`, or `off`).
    #[arg(long, default_value = "redact")]
    pub secret_policy: distill_core::SecretPolicy,
    /// Also scrub or drop email addresses in addition to credentials/secrets.
    #[arg(long)]
    pub redact_emails: bool,
    /// Minimum prepared SFT rows required before launching a training job (`1..=1000000`).
    #[arg(
        long,
        default_value_t = 10,
        value_parser = clap::value_parser!(u32).range(1..=1_000_000)
    )]
    pub min_examples: u32,
    /// Maximum sequence length in tokens (defaults to profile or `2048`).
    #[arg(long)]
    pub max_seq_len: Option<u32>,
    /// `LoRA` rank `r` (defaults to profile or `16`).
    #[arg(long)]
    pub lora_r: Option<u32>,
    /// `LoRA` scaling factor `alpha` (defaults to profile or `32`).
    #[arg(long)]
    pub lora_alpha: Option<u32>,
    /// Optional mid-epoch checkpoint save cadence in optimizer steps (`1..=10000`).
    #[arg(long, value_parser = clap::value_parser!(u32).range(1..=10_000))]
    pub checkpoint_interval_steps: Option<u32>,
    /// Optional per-job wall-time ceiling in seconds (`60..=604800`) before clean checkpoint preemption.
    #[arg(long, value_parser = clap::value_parser!(u64).range(60..=604_800))]
    pub max_wall_secs: Option<u64>,
    /// Target GGUF quantization scheme (defaults to profile or `Q4_K_M`).
    #[arg(long)]
    pub quant_type: Option<String>,
    /// Optional SPDX license or provenance declaration recorded in `bundle-manifest.json`.
    #[arg(long)]
    pub license: Option<String>,
    /// Enable TRL sequence packing in SFT (`packing=True`) for higher throughput on short examples.
    #[arg(long, conflicts_with = "no_packing")]
    pub packing: bool,
    /// Disable TRL sequence packing even when enabled by the selected profile.
    #[arg(long, conflicts_with = "packing")]
    pub no_packing: bool,
    /// Enable Liger fused Triton/CUDA kernels (`use_liger_kernel=True`) when `liger-kernel` is installed.
    #[arg(long, conflicts_with = "no_use_liger_kernel")]
    pub use_liger_kernel: bool,
    /// Disable Liger fused kernels even when enabled by the selected profile.
    #[arg(long, conflicts_with = "use_liger_kernel")]
    pub no_use_liger_kernel: bool,
    /// Explicitly allow CPU-only `LoRA` training (`bf16`/`fp32`, no `bitsandbytes`) when no GPU is available.
    #[arg(long, conflicts_with = "no_allow_cpu_fallback")]
    pub allow_cpu_fallback: bool,
    /// Disable CPU-only fallback even when enabled by the selected profile.
    #[arg(long, conflicts_with = "allow_cpu_fallback")]
    pub no_allow_cpu_fallback: bool,
    /// Run post-training GGUF conversion and quantization (`ExportingGguf`).
    #[arg(long)]
    pub export_gguf: bool,
    /// Optional `skippy-quantize` executable path used when `--export-gguf` is set.
    #[arg(long)]
    pub skippy_quantize: Option<PathBuf>,
    /// Optional baseline evaluation report JSON enabling post-export Go/No-Go comparison and slot promotion (`EvaluatingGate`).
    #[arg(long)]
    pub promote_base_report: Option<PathBuf>,
    /// Optional live `OpenAI`-compatible `/v1` endpoint URL to grade during post-export promotion.
    #[arg(long)]
    pub promote_eval_url: Option<String>,
    /// Spawn a temporary local `mesh-llm serve --local-model-only --gguf <candidate>` server for hands-free `#2575` gating.
    #[arg(long)]
    pub promote_auto_serve: bool,
    /// Optional context window (`--ctx-size`, `512..=32768`) for `--promote-auto-serve`.
    #[arg(long)]
    pub promote_eval_ctx_size: Option<u32>,
    /// Optional benchmark `tasks.jsonl` path used with `--promote-eval-url` or `--promote-auto-serve`.
    #[arg(long)]
    pub promote_tasks: Option<PathBuf>,
    /// Optional pre-computed tuned evaluation report JSON used when `--promote-eval-url` is omitted.
    #[arg(long)]
    pub promote_tuned_report: Option<PathBuf>,
    /// Destination promotion slot directory (`active.json`) used with `--promote-base-report`.
    #[arg(long)]
    pub promote_slot_dir: Option<PathBuf>,
    /// Preview preparation, yield gate, and job config without mutating `work_dir` or `JobStore`.
    #[arg(long)]
    pub dry_run: bool,
    /// Emit structured JSON instead of human-readable text.
    #[arg(long)]
    pub json: bool,
}

/// Arguments for `mesh-distill job plan`.
#[derive(Debug, Clone, Args)]
#[expect(
    clippy::struct_excessive_bools,
    reason = "clap CLI flag struct mirrors JobSpec kernel/fallback + post-train export flags"
)]
pub struct JobPlanArgs {
    /// Hardware-aware training profile (`auto`, `edge`, `apu-rocm`, `workstation`, `datacenter`, `apple-silicon`, `apple-silicon-pro`, `cpu-smoke`, or custom saved ID) setting defaults unless overridden by explicit flags.
    #[arg(long)]
    pub profile: Option<String>,
    /// Base Hugging Face model ID (defaults to profile or `Qwen/Qwen3-4B`).
    #[arg(long)]
    pub base_model: Option<String>,
    /// Optional pinned Hugging Face revision/commit SHA for `base_model`.
    #[arg(long)]
    pub base_model_revision: Option<String>,
    /// Typed training recipe (`sft-lora`, `sft-dpo-lora`, or `orpo-lora`).
    #[arg(long)]
    pub recipe: Option<distill_core::TrainRecipe>,
    /// Path to `train_sft.jsonl`.
    #[arg(long)]
    pub train_sft: PathBuf,
    /// Optional path to held-out validation `val_sft.jsonl`.
    #[arg(long)]
    pub val_sft: Option<PathBuf>,
    /// Optional path to `train_dpo.jsonl`.
    #[arg(long)]
    pub train_dpo: Option<PathBuf>,
    /// Output checkpoint directory.
    #[arg(long)]
    pub output_dir: PathBuf,
    /// Maximum sequence length in tokens (defaults to profile or `2048`).
    #[arg(long)]
    pub max_seq_len: Option<u32>,
    /// `LoRA` rank `r` (defaults to profile or `16`).
    #[arg(long)]
    pub lora_r: Option<u32>,
    /// `LoRA` scaling factor `alpha` (defaults to profile or `32`).
    #[arg(long)]
    pub lora_alpha: Option<u32>,
    /// Optional mid-epoch checkpoint save cadence in optimizer steps (`1..=10000`).
    #[arg(long, value_parser = clap::value_parser!(u32).range(1..=10_000))]
    pub checkpoint_interval_steps: Option<u32>,
    /// Optional per-job wall-time ceiling in seconds (`60..=604800`) before clean checkpoint preemption.
    #[arg(long, value_parser = clap::value_parser!(u64).range(60..=604_800))]
    pub max_wall_secs: Option<u64>,
    /// Target GGUF quantization scheme (defaults to profile or `Q4_K_M`).
    #[arg(long)]
    pub quant_type: Option<String>,
    /// Optional SPDX license or provenance declaration recorded in `bundle-manifest.json`.
    #[arg(long)]
    pub license: Option<String>,
    /// Enable TRL sequence packing in SFT (`packing=True`) for higher throughput on short examples.
    #[arg(long, conflicts_with = "no_packing")]
    pub packing: bool,
    /// Disable TRL sequence packing even when enabled by the selected profile.
    #[arg(long, conflicts_with = "packing")]
    pub no_packing: bool,
    /// Enable Liger fused Triton/CUDA kernels (`use_liger_kernel=True`) when `liger-kernel` is installed.
    #[arg(long, conflicts_with = "no_use_liger_kernel")]
    pub use_liger_kernel: bool,
    /// Disable Liger fused kernels even when enabled by the selected profile.
    #[arg(long, conflicts_with = "use_liger_kernel")]
    pub no_use_liger_kernel: bool,
    /// Explicitly allow CPU-only `LoRA` training (`bf16`/`fp32`, no `bitsandbytes`) when no GPU is available.
    #[arg(long, conflicts_with = "no_allow_cpu_fallback")]
    pub allow_cpu_fallback: bool,
    /// Disable CPU-only fallback even when enabled by the selected profile.
    #[arg(long, conflicts_with = "allow_cpu_fallback")]
    pub no_allow_cpu_fallback: bool,
    /// Run post-training GGUF conversion and quantization (`ExportingGguf`).
    #[arg(long)]
    pub export_gguf: bool,
    /// Optional `skippy-quantize` executable path used when `--export-gguf` is set.
    #[arg(long)]
    pub skippy_quantize: Option<PathBuf>,
    /// Optional baseline evaluation report JSON enabling post-export Go/No-Go comparison and slot promotion (`EvaluatingGate`).
    #[arg(long)]
    pub promote_base_report: Option<PathBuf>,
    /// Optional live `OpenAI`-compatible `/v1` endpoint URL to grade during post-export promotion.
    #[arg(long)]
    pub promote_eval_url: Option<String>,
    /// Spawn a temporary local `mesh-llm serve --local-model-only --gguf <candidate>` server for hands-free `#2575` gating.
    #[arg(long)]
    pub promote_auto_serve: bool,
    /// Optional context window (`--ctx-size`, `512..=32768`) for `--promote-auto-serve` (defaults to `max_seq_len` clamped to `2048..=4096`).
    #[arg(long)]
    pub promote_eval_ctx_size: Option<u32>,
    /// Optional benchmark `tasks.jsonl` path used with `--promote-eval-url` or `--promote-auto-serve`.
    #[arg(long)]
    pub promote_tasks: Option<PathBuf>,
    /// Optional pre-computed tuned evaluation report JSON used when `--promote-eval-url` is omitted.
    #[arg(long)]
    pub promote_tuned_report: Option<PathBuf>,
    /// Destination promotion slot directory (`active.json`) used with `--promote-base-report`.
    #[arg(long)]
    pub promote_slot_dir: Option<PathBuf>,
}

/// Subcommands under `mesh-distill job`.
#[derive(Debug, Subcommand)]
pub enum JobCmd {
    /// Persist a new planned `QLoRA` SFT (+ optional DPO) job.
    Plan(Box<JobPlanArgs>),
    /// Show one durable job record.
    Status {
        /// Target job identifier.
        job_id: String,
    },
    /// List all durable job records.
    List,
    /// Run a planned/preempted job inside an isolated GPU subprocess and wait for completion.
    Run {
        /// Target job identifier.
        job_id: String,
    },
    /// Mark a job `Cancelled`.
    Cancel {
        /// Target job identifier.
        job_id: String,
    },
    /// Delete a non-running durable job record from `jobs_dir` (artifacts in `output_dir` are kept).
    Delete {
        /// Target job identifier.
        job_id: String,
    },
    /// Show bounded tails of a job's `worker-<id>.log` and `eval-server-<id>.log`.
    Logs {
        /// Target job identifier.
        job_id: String,
        /// Maximum trailing lines to show per log file (`1..=500`).
        #[arg(long, default_value_t = 100, value_parser = clap::value_parser!(u16).range(1..=500))]
        lines: u16,
    },
    /// Promote a completed job's exported GGUF into the active slot after `#2575` Go/No-Go verification.
    Promote {
        /// Target job identifier.
        job_id: String,
        /// Optional baseline evaluation report JSON (defaults to job's configured base report).
        #[arg(long)]
        base_report: Option<PathBuf>,
        /// Optional tuned evaluation report JSON (defaults to `<output_dir>/export/eval-tuned.json`).
        #[arg(long)]
        tuned_report: Option<PathBuf>,
        /// Optional promotion slot directory (`active.json`, defaults to `$XDG_STATE_HOME/mesh-distill/promoted`).
        #[arg(long)]
        slot_dir: Option<PathBuf>,
        /// Allow promoting when `tuned_report` does not carry `tasks_sha256` / `model_sha256`.
        #[arg(long)]
        allow_unverified_digest: bool,
    },
}

/// Subcommands under `mesh-distill capture`.
#[derive(Debug, Subcommand)]
pub enum CaptureCmd {
    /// Inspect turn counts, timestamps, and detected secret count in a `#3298` capture file.
    Inspect {
        /// Path to the `#3298` `moa-turns.jsonl` capture file.
        path: PathBuf,
        /// Also count email addresses as secrets/PII.
        #[arg(long)]
        check_emails: bool,
    },
    /// Prune old or secret-bearing turns from a `#3298` capture file atomically.
    Prune {
        /// Path to the `#3298` `moa-turns.jsonl` capture file.
        path: PathBuf,
        /// Remove turns older than this many days (based on `ts`).
        #[arg(long)]
        max_age_days: Option<u64>,
        /// Remove turns matching credential/secret patterns.
        #[arg(long)]
        drop_secrets: bool,
        /// Also treat email addresses as secrets when `--drop-secrets` is set.
        #[arg(long)]
        check_emails: bool,
        /// Preview prune counts without modifying the capture file.
        #[arg(long)]
        dry_run: bool,
    },
}

/// Subcommands under `mesh-distill slot`.
#[derive(Debug, Subcommand)]
pub enum SlotCmd {
    /// Show active promoted GGUF metadata, SHA-256 verification status, and rollback availability.
    Status {
        /// Directory holding `active.json` promotion state (defaults to `$XDG_STATE_HOME/mesh-distill/promoted`).
        #[arg(long)]
        slot_dir: Option<PathBuf>,
        /// Skip whole-file SHA-256 verification of the active GGUF file.
        #[arg(long)]
        no_verify_sha256: bool,
    },
}

/// Subcommands under `mesh-distill bundle`.
#[derive(Debug, Subcommand)]
pub enum BundleCmd {
    /// Verify `bundle-manifest.json` SHA-256 hashes, tokenizer fingerprint, and GGUF integrity.
    Verify {
        /// Bundle output directory or explicit `bundle-manifest.json` file path.
        path: PathBuf,
        /// Emit structured JSON instead of human-readable text.
        #[arg(long)]
        json: bool,
    },
}

/// Subcommands under `mesh-distill profile`.
#[derive(Debug, Subcommand)]
pub enum ProfileCmd {
    /// List built-in and user-saved hardware training profiles.
    List,
    /// Recommend the best built-in hardware profile for this host (`--profile auto`).
    Recommend,
    /// Save a custom training profile (or override a built-in profile) in `profiles.json`.
    Save {
        /// Stable lowercase profile identifier (`[a-z0-9_-]`; `"auto"` is reserved).
        id: String,
        /// Human-readable display label (defaults to `id`).
        #[arg(long)]
        label: Option<String>,
        /// Short hardware description.
        #[arg(long, default_value = "")]
        hardware_hint: String,
        /// Base Hugging Face model ID.
        #[arg(long, default_value = "Qwen/Qwen3-4B")]
        base_model: String,
        /// Training recipe (`sft-lora`, `sft-dpo-lora`, or `orpo-lora`).
        #[arg(long, default_value = "sft-dpo-lora")]
        recipe: distill_core::TrainRecipe,
        /// Secret handling policy (`redact`, `drop`, or `off`).
        #[arg(long, default_value = "redact")]
        secret_policy: distill_core::SecretPolicy,
        /// Disable `#3298` verified worker draft recovery.
        #[arg(long)]
        no_recover_verified_drafts: bool,
        /// Minimum verified SFT examples required by the yield gate.
        #[arg(long, default_value_t = 10)]
        min_examples: usize,
        /// Maximum sequence length in tokens.
        #[arg(long, default_value_t = 2048)]
        max_seq_len: u32,
        /// `LoRA` rank `r`.
        #[arg(long, default_value_t = 16)]
        lora_r: u32,
        /// `LoRA` scaling factor `alpha`.
        #[arg(long, default_value_t = 32)]
        lora_alpha: u32,
        /// Mid-epoch checkpoint save cadence in optimizer steps.
        #[arg(long, default_value_t = 25)]
        checkpoint_interval_steps: u32,
        /// Per-job wall-time ceiling in seconds (`60..=604800`).
        #[arg(long, default_value_t = 3600)]
        max_wall_secs: u64,
        /// GGUF quantization scheme (e.g., `Q4_K_M`).
        #[arg(long, default_value = "Q4_K_M")]
        quant_type: String,
        /// Disable post-train GGUF export.
        #[arg(long)]
        no_export_gguf: bool,
        /// Enable TRL sequence packing in SFT (`packing=True`).
        #[arg(long)]
        packing: bool,
        /// Enable Liger fused kernels (`use_liger_kernel=True`).
        #[arg(long)]
        use_liger_kernel: bool,
        /// Allow CPU-only `LoRA` training fallback when no GPU is available.
        #[arg(long)]
        allow_cpu_fallback: bool,
    },
    /// Delete a custom profile or reset an overridden built-in profile back to factory defaults.
    Delete {
        /// Profile identifier to delete or reset.
        id: String,
    },
}
