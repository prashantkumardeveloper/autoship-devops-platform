"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Cloud,
  Container,
  GitBranch,
  RefreshCw,
  Search,
  XCircle,
} from "lucide-react";
import type {
  ActivityLogEntry,
  DashboardSummary,
  PipelineRun,
  PipelineStatus,
} from "@/types/devops";
import { DemoNoticeBanner } from "@/components/ui/DemoNoticeBanner";
import { StatusBadge } from "@/components/ui/StatusBadge";

interface DashboardClientProps {
  initialSummary: DashboardSummary;
  initialPipelines: PipelineRun[];
  recentLogs: ActivityLogEntry[];
}

export function DashboardClient({
  initialSummary,
  initialPipelines,
  recentLogs,
}: DashboardClientProps) {
  const [summary, setSummary] = useState<DashboardSummary>(initialSummary);
  const [pipelines, setPipelines] = useState<PipelineRun[]>(initialPipelines);
  const [statusFilter, setStatusFilter] = useState<PipelineStatus | "all">(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const filteredPipelines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return pipelines.filter((run) => {
      if (statusFilter !== "all" && run.status !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        run.name.toLowerCase().includes(q) ||
        run.branch.toLowerCase().includes(q) ||
        run.commitSha.toLowerCase().includes(q) ||
        run.workflowFile.toLowerCase().includes(q)
      );
    });
  }, [pipelines, statusFilter, searchQuery]);

  async function handleRefreshFromApi() {
    setRefreshing(true);
    try {
      const res = await fetch("/api/pipelines", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as {
          summary: DashboardSummary;
          pipelines: PipelineRun[];
        };
        setSummary(data.summary);
        setPipelines(data.pipelines);
      }
    } finally {
      setRefreshing(false);
    }
  }

  const statCards = [
    {
      label: "Total Pipelines",
      value: summary.totalPipelines,
      sub: `${summary.successRatePercent}% success rate`,
      icon: GitBranch,
      color: "text-blue-400",
      bg: "bg-blue-500/15",
    },
    {
      label: "Successful Builds",
      value: summary.successfulBuilds,
      sub: "Verified lint, types & tests",
      icon: CheckCircle2,
      color: "text-emerald-400",
      bg: "bg-emerald-500/15",
    },
    {
      label: "Failed Builds",
      value: summary.failedBuilds,
      sub: "Blocked before deploy",
      icon: XCircle,
      color: "text-rose-400",
      bg: "bg-rose-500/15",
    },
    {
      label: "Docker Images",
      value: summary.dockerImagesCount,
      sub: `${summary.activeContainers} active containers`,
      icon: Container,
      color: "text-violet-400",
      bg: "bg-violet-500/15",
    },
    {
      label: "Deployment Status",
      value: summary.deploymentStatus,
      sub: "Protected by workflow_dispatch",
      icon: Cloud,
      color: "text-sky-400",
      bg: "bg-sky-500/15",
      isText: true,
    },
  ];

  return (
    <div className="space-y-6">
      <DemoNoticeBanner context="All pipeline metrics, charts, and build histories below come from AutoShip's curated sample/demo dataset via /api/pipelines." />

      {/* Top KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="glass-card glass-card-hover rounded-2xl p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">
                  {card.label}
                </span>
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-lg ${card.bg} ${card.color}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <div
                className={`mt-3 font-bold text-white ${
                  card.isText ? "text-base leading-snug" : "text-2xl"
                }`}
              >
                {card.value}
              </div>
              <p className="mt-1 text-xs text-slate-400">{card.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="glass-card rounded-2xl p-5 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">
                Pipeline Executions (7-Day Demo Trend)
              </h2>
              <p className="text-xs text-slate-400">
                Successful vs. failed runs across CI &amp; Docker workflows
              </p>
            </div>
            <StatusBadge variant="demo" label="Sample Telemetry" />
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={summary.dailyMetrics}>
                <defs>
                  <linearGradient id="successGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="failGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid #334155",
                    borderRadius: "10px",
                    color: "#f8fafc",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="successful"
                  name="Successful"
                  stroke="#3b82f6"
                  fillOpacity={1}
                  fill="url(#successGrad)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="failed"
                  name="Failed"
                  stroke="#f43f5e"
                  fillOpacity={1}
                  fill="url(#failGrad)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">
                Average Stage Duration (sec)
              </h2>
              <p className="text-xs text-slate-400">
                Breakdown across the 5 CI/CD execution stages
              </p>
            </div>
            <span className="font-mono text-xs text-violet-300">
              {summary.successRatePercent}% pass
            </span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={summary.stageDurations}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="stage" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid #334155",
                    borderRadius: "10px",
                    color: "#f8fafc",
                    fontSize: "12px",
                  }}
                />
                <Bar
                  dataKey="seconds"
                  name="Duration (s)"
                  fill="#8b5cf6"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Pipeline Runs Filter & Table */}
      <div className="glass-card rounded-2xl p-5">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-4 md:flex-row md:items-center">
          <div>
            <h2 className="text-base font-semibold text-white">
              Pipeline Executions
            </h2>
            <p className="text-xs text-slate-400">
              Filter demo runs by status or search commit, branch, and workflow
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search branch, SHA, workflow..."
                aria-label="Search pipelines"
                className="w-56 rounded-lg border border-slate-700/80 bg-slate-900/90 py-1.5 pl-8 pr-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            {(["all", "success", "failed"] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium capitalize transition ${
                  statusFilter === status
                    ? "border-blue-500/50 bg-blue-500/20 text-blue-200"
                    : "border-slate-800 bg-slate-900/70 text-slate-400 hover:text-slate-200"
                }`}
              >
                {status}
              </button>
            ))}

            <button
              type="button"
              onClick={handleRefreshFromApi}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-blue-500/40 disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              <span>Sync API</span>
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {filteredPipelines.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-800 p-8 text-center text-sm text-slate-400">
              No pipeline runs match your current filter.{" "}
              <button
                type="button"
                onClick={() => {
                  setStatusFilter("all");
                  setSearchQuery("");
                }}
                className="font-semibold text-blue-400 hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredPipelines.map((run) => (
              <div
                key={run.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-950/60 p-4 transition hover:border-blue-500/35 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-slate-400">
                      #{run.runNumber}
                    </span>
                    <span className="font-semibold text-white">{run.name}</span>
                    <StatusBadge variant={run.status} />
                  </div>
                  <p className="truncate text-xs text-slate-400">
                    {run.commitMessage}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
                    <span className="font-mono text-blue-300">
                      {run.branch}
                    </span>
                    <span className="font-mono">{run.commitSha}</span>
                    <span>{run.workflowFile}</span>
                    <span>{run.durationSec}s</span>
                  </div>
                </div>

                <Link
                  href={`/pipeline?run=${run.id}`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-blue-500/40 hover:text-white"
                >
                  <span>Inspect Stages</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Recent Activity Preview */}
      <div className="glass-card rounded-2xl p-5">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-blue-400" />
            <h2 className="text-base font-semibold text-white">
              Recent Activity Stream
            </h2>
          </div>
          <Link
            href="/logs"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-300 hover:text-blue-200"
          >
            <span>Open Full Logs</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-4 divide-y divide-slate-800/60">
          {recentLogs.map((log) => (
            <div
              key={log.id}
              className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
            >
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2">
                  <StatusBadge variant={log.level} />
                  <span className="font-mono text-xs font-medium text-slate-200">
                    {log.step}
                  </span>
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] uppercase text-slate-400">
                    {log.category}
                  </span>
                </div>
                <p className="text-xs text-slate-400">{log.message}</p>
              </div>
              <span className="shrink-0 font-mono text-[11px] text-slate-500">
                Run #{log.runNumber} &bull; {(log.durationMs / 1000).toFixed(1)}s
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
