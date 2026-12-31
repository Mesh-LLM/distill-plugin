import type { MeshPluginUiAppearance } from "../host-contract";

export function themeStyleVars(appearance: MeshPluginUiAppearance): string {
  const t = appearance.tokens;
  const vars: Record<string, string> = {
    "--md-bg": t.background || "#0f1115",
    "--md-fg": t.foreground || "#eef2f6",
    "--md-panel": t.panel || "rgba(255,255,255,0.04)",
    "--md-panel-strong": t.panelStrong || "rgba(255,255,255,0.07)",
    "--md-border": t.border || "rgba(255,255,255,0.14)",
    "--md-border-soft": t.borderSoft || "rgba(255,255,255,0.08)",
    "--md-accent": t.accent || "#3b82f6",
    "--md-accent-ink": t.accentInk || "#ffffff",
    "--md-good": t.good || "#22c55e",
    "--md-warn": t.warn || "#f59e0b",
    "--md-bad": t.bad || "#ef4444",
    "--md-radius": t.radius || "8px",
    "--md-radius-lg": t.radiusLarge || "12px",
  };
  return Object.entries(vars)
    .map(([k, v]) => `${k}: ${v}`)
    .join("; ");
}
