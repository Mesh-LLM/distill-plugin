//! Core types, `#3298` `MoA` capture ingestion, DPO preference mining, manifests, and durable job state.

mod capture;
mod dataset;
mod job;
mod manifest;
mod profiles;
mod redact;
mod schema;

pub use capture::{
    CapturePrepError, DraftRecovery, GradeVerdict, PrepareOptions, PrepareStats, PreparedDpoRow,
    PreparedProvenanceRow, PreparedSftRow, SchemaEvalStatus, VerificationMode, prepare_dataset,
    prepare_open_traffic_dataset,
};
pub use dataset::{DatasetFormat, IngestManifest, IngestOptions, normalize_consented_dataset};
pub use job::{
    DistillProfile, DistillProfileDefaults, JobError, JobId, JobPhase, JobProgress, JobRecord,
    JobSpec, JobStore, LlamaCppExportSpec, PostTrainPipeline, PostTrainPromoteSpec,
    PostTrainQuantizeSpec, TrainRecipe,
};
pub use manifest::{
    BundleManifest, BundleRunTelemetry, PrepareFilters, PrepareManifest, PrepareOutputs,
    hash_directory, hash_directory_cancellable, sha256_bytes, sha256_file, sha256_file_cancellable,
    sha256_reader, sha256_reader_cancellable,
};
pub use profiles::{
    DeleteProfileOutcome, DistillProfileConfig, MAX_PROFILE_ID_LEN, ProfileError, ProfileStore,
    builtin_profile_config, builtin_profiles, validate_profile_id,
};
pub use redact::{
    CaptureInspection, CapturePruneSummary, CaptureSamplePreview, SecretPolicy,
    inspect_capture_file, messages_have_secrets, prune_capture_file, redact_json_value,
    redact_messages, redact_text, text_has_secrets, value_has_secrets,
};
pub use schema::{
    CLI_SYSTEM_PROMPT, CONTROL_SYSTEM_PROMPT, ChatMessage, CliCategory, CliTool,
    EXEC_PLAN_SYSTEM_PROMPT, EXEC_SYSTEM_PROMPT, ExecCase, ExecKind, MAX_SLICE_TAG_LEN,
    ParseEnumError, ParseJsonOutcome, SchemaError, SchemaMode, Split, Task, TaskSpec,
    build_task_messages, contains_blocked_prompt, index_tasks_by_prompt,
    json_value_contains_blocked_prompt, load_tasks, load_tasks_with_sha256,
    normalize_outer_thinking, normalize_prompt, parse_strict_json_object, strip_outer_thinking,
    strip_thinking, try_index_tasks_by_prompt, validate_slice_tag,
};
