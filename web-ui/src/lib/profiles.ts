import type {
  DistillProfileConfig,
  DistillProfileId,
  PreflightReport,
  SecretPolicy,
  TrainRecipe,
} from "./api";

export type UiViewMode = "simple" | "advanced";

export type ProfileRecommendation = {
  readonly profile: DistillProfileId;
  readonly reason: string;
};

export type ProfileEditableValues = {
  readonly baseModel: string;
  readonly recipe: TrainRecipe;
  readonly secretPolicy: SecretPolicy;
  readonly recoverVerifiedDrafts: boolean;
  readonly minExamples: number;
  readonly exportGguf: boolean;
  readonly maxWallSecs: number | null;
  readonly packing?: boolean;
  readonly useLigerKernel?: boolean;
  readonly allowCpuFallback?: boolean;
};

export const SUGGESTED_BASE_MODELS: readonly string[] = [
  "Qwen/Qwen3-1.7B",
  "Qwen/Qwen3-4B",
  "Qwen/Qwen3-8B",
  "Qwen/Qwen3-14B",
  "Qwen/Qwen2.5-0.5B-Instruct",
  "Qwen/Qwen2.5-3B-Instruct",
  "meta-llama/Llama-3.2-3B-Instruct",
] as const;

export const SUGGESTED_QUANT_TYPES: readonly string[] = [
  "Q4_K_M",
  "Q5_K_M",
  "Q6_K",
  "Q8_0",
  "BF16",
] as const;

/**
 * Built-in hardware profiles mirroring `distill_core::builtin_profiles()`.
 */
export const DEFAULT_PROFILES: readonly DistillProfileConfig[] = [
  {
    id: "edge",
    label: "Edge / 8–12 GB GPU",
    hardware_hint: "Jetson Orin Nano & 8–12 GB CUDA GPUs",
    builtin: true,
    base_model: "Qwen/Qwen3-1.7B",
    recipe: "orpo-lora",
    secret_policy: "redact",
    recover_verified_drafts: true,
    min_examples: 10,
    max_seq_len: 2048,
    lora_r: 16,
    lora_alpha: 32,
    checkpoint_interval_steps: 25,
    max_wall_secs: 3600,
    quant_type: "Q4_K_M",
    export_gguf: true,
    packing: false,
    use_liger_kernel: false,
    allow_cpu_fallback: false,
  },
  {
    id: "apu-rocm",
    label: "AMD APU / ROCm",
    hardware_hint: "Ryzen 8700G, Strix Halo & ROCm unified RAM",
    builtin: true,
    base_model: "Qwen/Qwen3-1.7B",
    recipe: "orpo-lora",
    secret_policy: "redact",
    recover_verified_drafts: true,
    min_examples: 10,
    max_seq_len: 2048,
    lora_r: 16,
    lora_alpha: 32,
    checkpoint_interval_steps: 25,
    max_wall_secs: 3600,
    quant_type: "Q4_K_M",
    export_gguf: true,
    packing: false,
    use_liger_kernel: false,
    allow_cpu_fallback: false,
  },
  {
    id: "workstation",
    label: "Workstation / 16–24 GB GPU",
    hardware_hint: "RTX 4080/4090, RX 7900 XTX, Colab T4/L4",
    builtin: true,
    base_model: "Qwen/Qwen3-4B",
    recipe: "sft-dpo-lora",
    secret_policy: "redact",
    recover_verified_drafts: true,
    min_examples: 10,
    max_seq_len: 2048,
    lora_r: 16,
    lora_alpha: 32,
    checkpoint_interval_steps: 50,
    max_wall_secs: 7200,
    quant_type: "Q4_K_M",
    export_gguf: true,
    packing: true,
    use_liger_kernel: false,
    allow_cpu_fallback: false,
  },
  {
    id: "datacenter",
    label: "Datacenter / 40–80+ GB GPU",
    hardware_hint: "A100, H100, L40S, Colab/HF A100",
    builtin: true,
    base_model: "Qwen/Qwen3-8B",
    recipe: "sft-dpo-lora",
    secret_policy: "redact",
    recover_verified_drafts: true,
    min_examples: 10,
    max_seq_len: 4096,
    lora_r: 32,
    lora_alpha: 64,
    checkpoint_interval_steps: 100,
    max_wall_secs: 14400,
    quant_type: "Q6_K",
    export_gguf: true,
    packing: true,
    use_liger_kernel: false,
    allow_cpu_fallback: false,
  },
  {
    id: "apple-silicon",
    label: "Apple Silicon (16–24 GB MLX)",
    hardware_hint: "macOS arm64 unified memory (M1–M4)",
    builtin: true,
    base_model: "Qwen/Qwen3-4B",
    recipe: "sft-lora",
    secret_policy: "redact",
    recover_verified_drafts: true,
    min_examples: 10,
    max_seq_len: 2048,
    lora_r: 16,
    lora_alpha: 32,
    checkpoint_interval_steps: 25,
    max_wall_secs: 3600,
    quant_type: "Q4_K_M",
    export_gguf: true,
    packing: false,
    use_liger_kernel: false,
    allow_cpu_fallback: false,
  },
  {
    id: "apple-silicon-pro",
    label: "Apple Silicon Pro / Max (36+ GB MLX)",
    hardware_hint: "macOS arm64 Max / Ultra / Studio (36–128+ GB)",
    builtin: true,
    base_model: "Qwen/Qwen3-8B",
    recipe: "sft-lora",
    secret_policy: "redact",
    recover_verified_drafts: true,
    min_examples: 10,
    max_seq_len: 4096,
    lora_r: 32,
    lora_alpha: 64,
    checkpoint_interval_steps: 50,
    max_wall_secs: 7200,
    quant_type: "Q5_K_M",
    export_gguf: true,
    packing: false,
    use_liger_kernel: false,
    allow_cpu_fallback: false,
  },
  {
    id: "cpu-smoke",
    label: "CPU-Only Fallback",
    hardware_hint: "No AI GPU — small-model smoke tests",
    builtin: true,
    base_model: "Qwen/Qwen2.5-0.5B-Instruct",
    recipe: "sft-lora",
    secret_policy: "redact",
    recover_verified_drafts: true,
    min_examples: 10,
    max_seq_len: 1024,
    lora_r: 8,
    lora_alpha: 16,
    checkpoint_interval_steps: 10,
    max_wall_secs: 1800,
    quant_type: "Q4_K_M",
    export_gguf: true,
    packing: false,
    use_liger_kernel: false,
    allow_cpu_fallback: true,
  },
] as const;

export function findProfile(
  profiles: readonly DistillProfileConfig[],
  id: string,
): DistillProfileConfig {
  return (
    profiles.find((item) => item.id === id) ??
    DEFAULT_PROFILES.find((item) => item.id === id) ??
    profiles[0] ??
    DEFAULT_PROFILES[0]!
  );
}

export function isBuiltinOverridden(profile: DistillProfileConfig): boolean {
  if (!profile.builtin) return false;
  const factory = DEFAULT_PROFILES.find((d) => d.id === profile.id);
  if (!factory) return false;
  return (
    profile.label !== factory.label ||
    profile.hardware_hint !== factory.hardware_hint ||
    profile.base_model !== factory.base_model ||
    profile.recipe !== factory.recipe ||
    profile.secret_policy !== factory.secret_policy ||
    profile.recover_verified_drafts !== factory.recover_verified_drafts ||
    profile.min_examples !== factory.min_examples ||
    profile.max_seq_len !== factory.max_seq_len ||
    profile.lora_r !== factory.lora_r ||
    profile.lora_alpha !== factory.lora_alpha ||
    profile.checkpoint_interval_steps !== factory.checkpoint_interval_steps ||
    profile.max_wall_secs !== factory.max_wall_secs ||
    profile.export_gguf !== factory.export_gguf ||
    profile.quant_type !== factory.quant_type ||
    Boolean(profile.packing) !== factory.packing ||
    Boolean(profile.use_liger_kernel) !== factory.use_liger_kernel ||
    Boolean(profile.allow_cpu_fallback) !== factory.allow_cpu_fallback
  );
}

export function formatWallDuration(secs: number | null | undefined): string {
  if (secs == null || !Number.isFinite(secs) || secs <= 0) return "—";
  const mins = Math.round(secs / 60);
  const hours = Math.floor(mins / 60);
  const rem = mins % 60;
  if (hours === 0) return `${mins}m`;
  if (rem === 0) return `${hours}h`;
  return `${hours}h ${rem}m`;
}

export function profileSummaryLine(p: DistillProfileConfig): string {
  const shortModel = p.base_model.split("/").pop() ?? p.base_model;
  const shortRecipe =
    p.recipe === "sft-dpo-lora" ? "SFT+DPO" : p.recipe === "orpo-lora" ? "ORPO" : "SFT only";
  const wall = formatWallDuration(p.max_wall_secs);
  const extras: string[] = [];
  if (p.packing) extras.push("packing");
  if (p.use_liger_kernel) extras.push("Liger");
  if (p.allow_cpu_fallback) extras.push("CPU fallback");
  const suffix = extras.length > 0 ? ` · ${extras.join(", ")}` : "";
  return `${shortModel} · ${shortRecipe} · ${wall} cap · ${p.quant_type}${suffix}`;
}

export function isMlxHost(preflight: PreflightReport | null): boolean {
  return preflight?.os === "macos" && preflight?.arch === "aarch64";
}

const APPLE_PRO_UNIFIED_MIB = 36_000;
const JETSON_WORKSTATION_MIB = 36_000;
const DATACENTER_VRAM_MIB = 38_000;
const WORKSTATION_VRAM_MIB = 15_000;

const AMD_APU_NEEDLES = [
  "780m",
  "890m",
  "8060s",
  "radeon graphics",
  "phoenix",
  "hawk",
  "strix",
  "rembrandt",
  "van gogh",
] as const;

function isAmdRocmGpuName(name: string): boolean {
  const lower = name.toLowerCase();
  return lower.includes("amd") || lower.includes("radeon") || lower.includes("instinct");
}

function isAmdApuGpuName(name: string): boolean {
  const lower = name.toLowerCase();
  return AMD_APU_NEEDLES.some((needle) => lower.includes(needle));
}

function roundMiBToGiB(mib: number): number {
  return Math.floor((mib + 512) / 1024);
}

export function recommendProfile(preflight: PreflightReport | null): ProfileRecommendation {
  if (!preflight) {
    return {
      profile: "edge",
      reason: "Safe default for 8–12 GB GPUs until hardware probe completes.",
    };
  }
  if (isMlxHost(preflight)) {
    const totalMiB = preflight.mem_total_mib ?? 0;
    if (totalMiB >= APPLE_PRO_UNIFIED_MIB) {
      return {
        profile: "apple-silicon-pro",
        reason: `Apple Silicon with ${roundMiBToGiB(totalMiB)} GiB unified memory — selects MLX 8B Pro/Max preset.`,
      };
    }
    return {
      profile: "apple-silicon",
      reason: "Apple Silicon detected — selects MLX SFT-only recipe automatically.",
    };
  }
  if (preflight.jetson_tegra) {
    const totalMiB = preflight.mem_total_mib ?? 0;
    if (totalMiB >= JETSON_WORKSTATION_MIB) {
      return {
        profile: "workstation",
        reason: `High-memory NVIDIA Jetson (${roundMiBToGiB(totalMiB)} GiB unified) — selects 4B SFT+DPO workstation preset.`,
      };
    }
    return {
      profile: "edge",
      reason:
        "NVIDIA Jetson detected — bounded 1h wall limit, reference-free ORPO, and Q4_K_M export.",
    };
  }

  const maxVramMiB = preflight.gpus.reduce(
    (best, gpu) => Math.max(best, gpu.vram_total_mib ?? 0),
    0,
  );
  const isRocmHost =
    Boolean(preflight.worker_deps?.rocm_available) ||
    preflight.worker_deps?.accelerator_backend === "rocm" ||
    preflight.gpus.some((gpu) => isAmdRocmGpuName(gpu.name));

  if (isRocmHost) {
    const isApu = preflight.gpus.some((gpu) => gpu.unified_memory || isAmdApuGpuName(gpu.name));
    if (isApu || maxVramMiB === 0) {
      return {
        profile: "apu-rocm",
        reason:
          "AMD APU / ROCm unified memory detected — selects 1.7B reference-free ORPO preset.",
      };
    }
    if (maxVramMiB >= DATACENTER_VRAM_MIB) {
      return {
        profile: "datacenter",
        reason: `Detected ${roundMiBToGiB(maxVramMiB)} GiB ROCm GPU — selects 8B datacenter preset with sequence packing.`,
      };
    }
    if (maxVramMiB >= WORKSTATION_VRAM_MIB) {
      return {
        profile: "workstation",
        reason: `Detected ${roundMiBToGiB(maxVramMiB)} GiB ROCm GPU — selects 4B workstation preset with sequence packing.`,
      };
    }
    return {
      profile: "edge",
      reason: `Detected ${roundMiBToGiB(maxVramMiB)} GiB ROCm GPU — conservative 8–12 GB preset with reference-free ORPO.`,
    };
  }

  if (preflight.gpus.length > 0) {
    if (maxVramMiB >= DATACENTER_VRAM_MIB) {
      return {
        profile: "datacenter",
        reason: `Detected ${roundMiBToGiB(maxVramMiB)} GiB GPU — selects 8B datacenter preset with 4096 context and packing.`,
      };
    }
    if (maxVramMiB >= WORKSTATION_VRAM_MIB) {
      return {
        profile: "workstation",
        reason: `Detected ${roundMiBToGiB(maxVramMiB)} GiB GPU — 2h wall cap, full SFT+DPO, and sequence packing.`,
      };
    }
    return {
      profile: "edge",
      reason: "Conservative 8–12 GB GPU defaults with 1h wall cap and reference-free ORPO.",
    };
  }

  if (preflight.worker_deps?.cuda_available || preflight.worker_deps?.xpu_available) {
    return {
      profile: "edge",
      reason: "PyTorch GPU accelerator detected — conservative 8–12 GB defaults.",
    };
  }

  return {
    profile: "cpu-smoke",
    reason:
      "No AI GPU detected — selects CPU-only 0.5B smoke profile with opt-in CPU fallback.",
  };
}

export function isProfileCustomized(
  profile: DistillProfileConfig,
  current: ProfileEditableValues,
): boolean {
  return (
    current.baseModel.trim() !== profile.base_model ||
    current.recipe !== profile.recipe ||
    current.secretPolicy !== profile.secret_policy ||
    current.recoverVerifiedDrafts !== profile.recover_verified_drafts ||
    current.minExamples !== profile.min_examples ||
    current.exportGguf !== profile.export_gguf ||
    current.maxWallSecs !== profile.max_wall_secs ||
    (current.packing !== undefined && current.packing !== Boolean(profile.packing)) ||
    (current.useLigerKernel !== undefined &&
      current.useLigerKernel !== Boolean(profile.use_liger_kernel)) ||
    (current.allowCpuFallback !== undefined &&
      current.allowCpuFallback !== Boolean(profile.allow_cpu_fallback))
  );
}

export const UI_MODE_STORAGE_KEY = "mesh-distill.ui-mode";

export function loadUiViewMode(): UiViewMode {
  try {
    const raw = window.localStorage.getItem(UI_MODE_STORAGE_KEY);
    return raw === "advanced" ? "advanced" : "simple";
  } catch {
    return "simple";
  }
}

export function saveUiViewMode(mode: UiViewMode): void {
  try {
    window.localStorage.setItem(UI_MODE_STORAGE_KEY, mode);
  } catch {
    // Ignore storage access errors in sandboxed embeds.
  }
}

export function basenameOf(path: string | null | undefined): string {
  if (!path) return "—";
  const parts = path.split(/[\\/]/).filter(Boolean);
  return parts[parts.length - 1] ?? path;
}
