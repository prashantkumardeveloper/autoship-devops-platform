"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Cloud,
  Code2,
  Container,
  GitBranch,
  Play,
  RotateCcw,
  Terminal,
} from "lucide-react";
import type { PipelineRun, PipelineStage, StageKey } from "@/types/devops";
import { DemoNoticeBanner } from "@/components/ui/DemoNoticeBanner";
import { StatusBadge } from "@/components/ui/StatusBadge";

const STAGE_META: Record<
  StageKey,
  {
    title: string;
    explanation: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  source: {
    title: "Source Stage",
    explanation:
      "Checks out repository code on push or pull_request to main, captures commit SHA metadata, and applies workflow concurrency cancellation.",
    icon: GitBranch,
  },
  build: {
    title: "Build Stage",
    explanation:
      "Installs dependencies cleanly via npm ci, runs ESLint static analysis, and validates TypeScript strict compilation with tsc --noEmit.",
    icon: Code2,
  },
  test: {
    title: "Test Stage",
    explanation:
      "Executes Vitest automated unit/integration tests and verifies the Next.js production build succeeds without AWS secrets.",
    icon: CheckCircle2,
  },
  docker: {
    title: "Docker Stage",
    explanation:
      "Validates Dockerfile syntax, compiles the multi-stage Node 22 Alpine image as non-root user nextjs, and tags OCI images for GHCR.",
    icon: Container,
  },
  deploy: {
    title: "Deployment Stage",
    explanation:
      "Prepares Vercel-ready frontend artifacts independently while gating AWS ECR/EC2 container rollout behind manual workflow_dispatch.",
    icon: Cloud,
  },
};

export function PipelineExplorer({
  runs,
  initialRunId,
}: {
  runs: PipelineRun[];
  initialRunId?: string;
}) {
  const [selectedRunId, setSelectedRunId] = useState(
    initialRunId && runs.some((r) => r.id === initialRunId)
      ? initialRunId
      : runs[0].id
  );
  const [selectedStageKey, setSelectedStageKey] = useState<StageKey>("source");
  const [simulating, setSimulating] = useState(false);
  const [simStep, setSimStep] = useState<number | null>(null);

  const selectedRun = runs.find((r) => r.id === selectedRunId) ?? runs[0];

  useEffect(() => {
    if (!simulating || simStep === null) return;
    if (simStep >= 5) {
      const doneTimer = setTimeout(() => {
        setSimulating(false);
      }, 600);
      return () => clearTimeout(doneTimer);
    }

    const keys: StageKey[] = ["source", "build", "test", "docker", "deploy"];
    setSelectedStageKey(keys[simStep]);

    const timer = setTimeout(() => {
      setSimStep((prev) => (prev === null ? null : prev + 1));
    }, 850);
    return () => clearTimeout(timer);
  }, [simulating, simStep]);

  function getDisplayedStageStatus(
    stage: PipelineStage,
    index: number
  ): PipelineStage["status"] {
    if (simStep === null) return stage.status;
    if (index < simStep) return "success";
    if (index === simStep && simulating) return "running";
    if (simStep >= 5) return "success";
    return "queued";
  }

  const activeStage =
    selectedRun.stages.find((s) => s.key === selectedStageKey) ??
    selectedRun.stages[0];
  const activeIndex = selectedRun.stages.findIndex(
    (s) => s.key === activeStage.key
  );
  const activeStageMeta = STAGE_META[activeStage.key];

  return (
    <div className="space-y-6">
      <DemoNoticeBanner context="Select any sample pipeline run below or run a local interactive stage simulation to inspect commands and artifacts." />

      {/* Run Selector & Local Interactive Simulation */}
      <div className="glass-card flex flex-col justify-between gap-4 rounded-2xl p-5 md:flex-row md:items-center">
        <div className="space-y-1">
          <label
            htmlFor="pipeline-run-select"
            className="text-xs font-medium text-slate-400"
          >
            Select Sample Pipeline Execution
          </label>
          <select
            id="pipeline-run-select"
            value={selectedRunId}
            onChange={(e) => {
              setSelectedRunId(e.target.value);
              setSimulating(false);
              setSimStep(null);
            }}
            className="block w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm font-medium text-white focus:border-blue-500 focus:outline-none md:w-96"
          >
            {runs.map((run) => (
              <option key={run.id} value={run.id}>
                #{run.runNumber} &mdash; {run.name} ({run.status.toUpperCase()})
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSimStep(0);
              setSimulating(true);
            }}
            disabled={simulating}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:from-blue-500 hover:to-violet-500 disabled:opacity-60"
          >
            <Play className="h-3.5 w-3.5" />
            <span>
              {simulating ? "Simulating Stages..." : "Simulate Local Pipeline"}
            </span>
          </button>

          {simStep !== null && (
            <button
              type="button"
              onClick={() => {
                setSimulating(false);
                setSimStep(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 hover:border-blue-500/40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset to Record</span>
            </button>
          )}
        </div>
      </div>

      {/* Visual 5-Stage Pipeline Representation */}
      <div className="grid gap-3 md:grid-cols-5">
        {selectedRun.stages.map((stage, idx) => {
          const MetaIcon = STAGE_META[stage.key].icon;
          const displayStatus = getDisplayedStageStatus(stage, idx);
          const isSelected = stage.key === activeStage.key;

          return (
            <button
              key={stage.key}
              type="button"
              onClick={() => setSelectedStageKey(stage.key)}
              className={`glass-card flex flex-col justify-between rounded-2xl p-4 text-left transition ${
                isSelected
                  ? "border-blue-500/70 bg-blue-950/30 ring-1 ring-blue-500/40"
                  : "hover:border-slate-600"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-slate-400">
                    0{idx + 1}
                  </span>
                  <MetaIcon className="h-4 w-4 text-blue-400" />
                </div>
                <div className="mt-2.5 text-sm font-semibold text-white">
                  {stage.name}
                </div>
                <div className="mt-2">
                  <StatusBadge variant={displayStatus} />
                </div>
              </div>
              <div className="mt-3 font-mono text-[11px] text-slate-400">
                Duration: {stage.durationSec}s
              </div>
            </button>
          );
        })}
      </div>

      {/* Stage-by-Stage Inspector */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="glass-card space-y-4 rounded-2xl p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
            <div>
              <span className="font-mono text-xs text-blue-400">
                {activeStageMeta.title}
              </span>
              <h2 className="text-lg font-bold text-white">
                {activeStage.name}
              </h2>
            </div>
            <StatusBadge
              variant={getDisplayedStageStatus(activeStage, activeIndex)}
            />
          </div>

          <p className="text-sm leading-relaxed text-slate-300">
            {activeStageMeta.explanation}
          </p>

          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Execution Summary (Run #{selectedRun.runNumber})
            </div>
            <p className="mt-1.5 text-sm text-slate-200">
              {activeStage.summary}
            </p>
          </div>

          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <Terminal className="h-3.5 w-3.5 text-blue-400" />
              <span>Executed Commands &amp; Actions</span>
            </div>
            {activeStage.commands.length === 0 ? (
              <p className="text-xs text-slate-500">
                No commands executed (stage halted or skipped).
              </p>
            ) : (
              <ul className="space-y-1.5">
                {activeStage.commands.map((cmd) => (
                  <li
                    key={cmd}
                    className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 font-mono text-xs text-blue-200"
                  >
                    $ {cmd}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="glass-card space-y-4 rounded-2xl p-6 lg:col-span-5">
          <h3 className="text-base font-semibold text-white">
            Run Metadata &amp; Stage Artifacts
          </h3>
          <dl className="space-y-2.5 text-xs">
            <div className="flex justify-between border-b border-slate-800/70 pb-2">
              <dt className="text-slate-400">Workflow File</dt>
              <dd className="font-mono text-slate-200">
                {selectedRun.workflowFile}
              </dd>
            </div>
            <div className="flex justify-between border-b border-slate-800/70 pb-2">
              <dt className="text-slate-400">Branch / Commit</dt>
              <dd className="font-mono text-blue-300">
                {selectedRun.branch} @ {selectedRun.commitSha}
              </dd>
            </div>
            <div className="flex justify-between border-b border-slate-800/70 pb-2">
              <dt className="text-slate-400">Trigger Event</dt>
              <dd className="font-mono text-violet-300">
                {selectedRun.trigger}
              </dd>
            </div>
            <div className="flex justify-between border-b border-slate-800/70 pb-2">
              <dt className="text-slate-400">Target Scope</dt>
              <dd className="font-mono text-slate-200">
                {selectedRun.environment}
              </dd>
            </div>
          </dl>

          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Produced Artifacts
            </div>
            {activeStage.artifacts.length === 0 ? (
              <p className="text-xs text-slate-500">
                No artifacts produced in this stage.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {activeStage.artifacts.map((art) => (
                  <span
                    key={art}
                    className="rounded-lg border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 font-mono text-xs text-violet-200"
                  >
                    {art}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
