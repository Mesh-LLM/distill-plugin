//! Durable, atomic (`temp + fsync + rename`) job state machine for `#1923` `model-trainer.v1`.

mod spec;
mod store;
mod transitions;
mod types;

pub use spec::{JobProgress, JobRecord, JobSpec};
pub use store::JobStore;
pub use types::{
    DistillProfile, DistillProfileDefaults, JobError, JobId, JobPhase, LlamaCppExportSpec,
    PostTrainPipeline, PostTrainPromoteSpec, PostTrainQuantizeSpec, TrainRecipe,
};

const _: () = {
    const fn assert_send_sync<T: Send + Sync>() {}
    assert_send_sync::<JobId>();
    assert_send_sync::<JobStore>();
};
