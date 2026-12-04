import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Loader2,
  ShieldAlert,
  XCircle,
} from "lucide-react";

type BadgeVariant =
  | "success"
  | "failed"
  | "running"
  | "queued"
  | "ready"
  | "manual-gate"
  | "requires-secrets"
  | "healthy"
  | "exited"
  | "demo"
  | "info"
  | "warn"
  | "error";

const VARIANT_STYLES: Record<BadgeVariant, string> = {
  success:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  healthy:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  ready:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  failed:
    "border-rose-500/30 bg-rose-500/10 text-rose-300",
  error:
    "border-rose-500/30 bg-rose-500/10 text-rose-300",
  running:
    "border-blue-500/35 bg-blue-500/15 text-blue-300",
  info:
    "border-blue-500/35 bg-blue-500/15 text-blue-300",
  queued:
    "border-slate-600/50 bg-slate-800/60 text-slate-300",
  exited:
    "border-slate-600/50 bg-slate-800/60 text-slate-300",
  "manual-gate":
    "border-amber-500/35 bg-amber-500/10 text-amber-300",
  "requires-secrets":
    "border-amber-500/35 bg-amber-500/10 text-amber-300",
  warn:
    "border-amber-500/35 bg-amber-500/10 text-amber-300",
  demo:
    "border-violet-500/35 bg-violet-500/15 text-violet-300",
};

interface StatusBadgeProps {
  variant: BadgeVariant;
  label?: string;
}

export function StatusBadge({ variant, label }: StatusBadgeProps) {
  const display =
    label ??
    variant
      .replace("-", " ")
      .replace(/\b\w/g, (ch) => ch.toUpperCase());

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${VARIANT_STYLES[variant]}`}
    >
      {(variant === "success" ||
        variant === "healthy" ||
        variant === "ready") && <CheckCircle2 className="h-3.5 w-3.5" />}
      {(variant === "failed" || variant === "error") && (
        <XCircle className="h-3.5 w-3.5" />
      )}
      {variant === "running" && (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      )}
      {(variant === "queued" || variant === "exited") && (
        <Clock className="h-3.5 w-3.5" />
      )}
      {(variant === "manual-gate" ||
        variant === "requires-secrets" ||
        variant === "warn") && <AlertTriangle className="h-3.5 w-3.5" />}
      {(variant === "demo" || variant === "info") && (
        <ShieldAlert className="h-3.5 w-3.5" />
      )}
      <span>{display}</span>
    </span>
  );
}
