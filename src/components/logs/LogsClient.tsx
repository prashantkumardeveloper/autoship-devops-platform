"use client";

import { useMemo, useState } from "react";
import { Download, RefreshCw, ScrollText, Search } from "lucide-react";
import type { ActivityLogEntry, LogCategory, LogLevel } from "@/types/devops";
import { CopyButton } from "@/components/ui/CopyButton";
import { DemoNoticeBanner } from "@/components/ui/DemoNoticeBanner";
import { StatusBadge } from "@/components/ui/StatusBadge";

export function LogsClient({
  initialLogs,
}: {
  initialLogs: ActivityLogEntry[];
}) {
  const [logs, setLogs] = useState<ActivityLogEntry[]>(initialLogs);
  const [category, setCategory] = useState<LogCategory | "all">("all");
  const [level, setLevel] = useState<LogLevel | "all">("all");
  const [query, setQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const filteredLogs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return logs.filter((entry) => {
      if (category !== "all" && entry.category !== category) return false;
      if (level !== "all" && entry.level !== level) return false;
      if (!q) return true;
      return (
        entry.step.toLowerCase().includes(q) ||
        entry.message.toLowerCase().includes(q) ||
        String(entry.runNumber).includes(q)
      );
    });
  }, [logs, category, level, query]);

  async function refreshFromApi() {
    setRefreshing(true);
    try {
      const res = await fetch("/api/logs", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as { logs: ActivityLogEntry[] };
        setLogs(data.logs);
      }
    } finally {
      setRefreshing(false);
    }
  }

  function exportFilteredJson() {
    const blob = new Blob([JSON.stringify(filteredLogs, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "autoship-activity-logs.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  const plainTextLogs = filteredLogs
    .map(
      (l) =>
        `[${l.timestamp}] [${l.category.toUpperCase()}] [${l.level.toUpperCase()}] Run #${l.runNumber} ${l.step}: ${l.message}`
    )
    .join("\n");

  return (
    <div className="space-y-6">
      <DemoNoticeBanner context="Build, test, Docker, and deployment logs below are sample/demo telemetry entries filterable via /api/logs." />

      <div className="glass-card rounded-2xl p-5">
        <div className="flex flex-col gap-4 border-b border-slate-800/80 pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {(["all", "build", "test", "docker", "deploy"] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium capitalize transition ${
                    category === cat
                      ? "border-blue-500/50 bg-blue-500/20 text-blue-200"
                      : "border-slate-800 bg-slate-900 text-slate-400 hover:text-white"
                  }`}
                >
                  {cat === "all" ? "All Categories" : `${cat} Logs`}
                </button>
              )
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search step or message..."
                aria-label="Search activity logs"
                className="w-56 rounded-lg border border-slate-700 bg-slate-900 py-1.5 pl-8 pr-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <select
              aria-label="Filter log severity"
              value={level}
              onChange={(e) => setLevel(e.target.value as LogLevel | "all")}
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-200 focus:border-blue-500 focus:outline-none"
            >
              <option value="all">All Levels</option>
              <option value="info">Info</option>
              <option value="success">Success</option>
              <option value="warn">Warning</option>
              <option value="error">Error</option>
            </select>

            <CopyButton text={plainTextLogs} label="Copy Logs" />

            <button
              type="button"
              onClick={exportFilteredJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-blue-500/40"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export JSON</span>
            </button>

            <button
              type="button"
              onClick={refreshFromApi}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-blue-500/40 disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              <span>Sync</span>
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-2.5">
          {filteredLogs.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-800 p-8 text-center text-sm text-slate-400">
              No logs match your search or filter.{" "}
              <button
                type="button"
                onClick={() => {
                  setCategory("all");
                  setLevel("all");
                  setQuery("");
                }}
                className="font-semibold text-blue-400 hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            filteredLogs.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-950/70 p-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <ScrollText className="h-3.5 w-3.5 text-blue-400" />
                    <StatusBadge variant={entry.level} />
                    <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] uppercase text-violet-300">
                      {entry.category}
                    </span>
                    <span className="font-mono text-xs font-semibold text-white">
                      {entry.step}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">{entry.message}</p>
                </div>

                <div className="shrink-0 text-right font-mono text-[11px] text-slate-400">
                  <div>Run #{entry.runNumber}</div>
                  <div>{(entry.durationMs / 1000).toFixed(1)}s</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
