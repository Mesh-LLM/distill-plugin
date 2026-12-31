import type { MeshPluginUiHost } from "../host-contract";

export async function callTool<T = Record<string, unknown>>(
  host: MeshPluginUiHost,
  tool: string,
  args: Record<string, unknown> = {},
): Promise<T> {
  return (await host.network.json(`tools/${tool}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(args),
  })) as T;
}

export type SupervisorStatus = {
  idle_gpu?: boolean;
  active_inference_count?: number;
  active_job_id?: string | null;
  active_worker_pid?: number | null;
  preemptions_total?: number;
  preempt_policy?: string;
  observation_state?: string;
  auto_resume_idle_secs?: number;
  max_temp_celsius?: number | null;
  min_free_disk_gib?: number | null;
  max_power_mw?: number | null;
  max_wall_secs?: number | null;
};

export type StatusResponse = {
  plugin_name: string;
  version: string;
  jobs_dir: string;
  supervisor: SupervisorStatus;
};

export type PreflightReport = {
  os?: string;
  arch?: string;
  mem_total_mib?: number;
  mem_available_mib?: number;
  jetson_tegra?: boolean;
  board_power_mw?: number | null;
  max_temp_celsius?: number | null;
  free_disk_mib?: number;
  mesh_llm_version?: string | null;
  gpus?: Array<{ name: string; vram_total_mib?: number; vram_free_mib?: number }>;
  worker_deps?: { ready_to_train?: boolean; missing_deps?: string[] };
};

export type JobRecord = {
  id: string;
  phase: string;
  created_at?: string;
  updated_at?: string;
  last_detail?: string | null;
  progress_stage?: string | null;
  progress_completed?: number | null;
  progress_total?: number | null;
  tokens_per_sec?: number | null;
  peak_vram_mib?: number | null;
  spec?: {
    base_model?: string;
    recipe?: string;
    output_dir?: string;
    export_gguf?: boolean;
  };
};

export type JobLogsResponse = {
  worker_log?: string[];
  eval_server_log?: string[];
  worker_log_path?: string;
  eval_server_log_path?: string;
};

export type SlotStatusResponse = {
  slot_dir?: string;
  active?: {
    gguf_path?: string;
    sha256?: string;
    promoted_at?: string;
    job_id?: string;
    go_nogo_verdict?: string;
  } | null;
  previous?: { gguf_path?: string; sha256?: string } | null;
  sha256_verified?: boolean | null;
  rollback_available?: boolean;
};

export type CaptureInspectResponse = {
  total_turns?: number;
  synthesized_turns?: number;
  secret_hits?: number;
  oldest_timestamp?: string | null;
  newest_timestamp?: string | null;
};
