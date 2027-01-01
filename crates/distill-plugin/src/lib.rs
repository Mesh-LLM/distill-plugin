//! Dual-mode Mesh-LLM v3 plugin (`model-trainer.v1`) and standalone CLI for `MoA` distillation.

pub mod cli;
pub mod discover;
pub mod distill_flow;
pub mod eval_client;
pub mod hf_search;
pub mod hw_probe;
pub mod mesh_adapter;
pub mod paths;
pub mod post_train;
pub mod reports;
pub mod setup_worker;
pub mod supervisor;
pub mod worker_log;
pub mod worker_proc;
