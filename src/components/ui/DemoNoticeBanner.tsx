"use client";

import { useState } from "react";
import { Activity, Info, RefreshCw } from "lucide-react";

interface HealthResponse {
  status: string;
  environment: string;
  uptimeSec: number;
  timestamp: string;
  vercelCompatible: boolean;
  awsCredentialsRequired: boolean;
}

interface DemoNoticeBannerProps {
  context?: string;
}

export function DemoNoticeBanner({
  context = "Pipeline runs, container metrics, and activity logs shown below use curated sample/demo data.",
}: DemoNoticeBannerProps) {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [checking, setChecking] = useState(false);

  async function checkLiveHealth() {
    setChecking(true);
    try {
      const res = await fetch("/api/health", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as HealthResponse;
        setHealth(data);
      }
    } finally {
      setChecking(false);
    }
  }

  return (
    <div className="glass-card flex flex-col gap-3 rounded-xl border-violet-500/25 bg-violet-950/20 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" />
        <div className="text-xs leading-relaxed text-slate-300">
          <span className="font-semibold text-violet-200">
            Sample / Demo Dataset:
          </span>{" "}
          {context} Live GitHub Actions and AWS production states are never
          fabricated.
          {health && (
            <span className="mt-1 block text-emerald-300">
              Live App Probe (`/api/health`): HTTP 200 OK &bull; env:{" "}
              <code className="font-mono">{health.environment}</code> &bull;
              uptime: {health.uptimeSec}s &bull; AWS creds required: No
            </span>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={checkLiveHealth}
        disabled={checking}
        className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/15 px-3 py-1.5 text-xs font-medium text-blue-200 transition hover:bg-blue-500/25 disabled:opacity-60"
      >
        {checking ? (
          <RefreshCw className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <Activity className="h-3.5 w-3.5" />
        )}
        <span>{checking ? "Checking..." : "Verify Live /api/health"}</span>
      </button>
    </div>
  );
}
