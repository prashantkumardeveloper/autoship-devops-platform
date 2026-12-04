"use client";

import { useState } from "react";
import { CheckCircle2, Shield, Workflow } from "lucide-react";
import type { PipelineRun } from "@/types/devops";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { DemoNoticeBanner } from "@/components/ui/DemoNoticeBanner";
import { StatusBadge } from "@/components/ui/StatusBadge";

interface WorkflowsClientProps {
  workflows: {
    ci: string;
    dockerBuild: string;
    awsDeploy: string;
  };
  sampleRuns: PipelineRun[];
}

const WORKFLOW_TABS = [
  {
    id: "ci" as const,
    filename: ".github/workflows/ci.yml",
    title: "CI Quality Gate",
    trigger: "push / pull_request -> main",
    secretsRequired: "None (Secret-free)",
    summary:
      "Installs dependencies via npm ci, runs ESLint, TypeScript strict check, Vitest automated tests, and Next.js production build. Fails fast if any check fails.",
  },
  {
    id: "dockerBuild" as const,
    filename: ".github/workflows/docker-build.yml",
    title: "Docker Build & GHCR",
    trigger: "push / pull_request / workflow_dispatch",
    secretsRequired: "Built-in GITHUB_TOKEN only",
    summary:
      "Validates Dockerfile syntax with Buildx, runs container health smoke test on PRs, and publishes OCI images to GitHub Container Registry on main.",
  },
  {
    id: "awsDeploy" as const,
    filename: ".github/workflows/aws-deploy.yml",
    title: "AWS ECR & EC2 Deploy",
    trigger: "workflow_dispatch (Manual Gate)",
    secretsRequired: "7 AWS & EC2 GitHub Secrets",
    summary:
      "Protected manual workflow that validates secrets, authenticates to AWS ECR, pushes the container image, and rolls out to EC2 over SSH.",
  },
];

export function WorkflowsClient({
  workflows,
  sampleRuns,
}: WorkflowsClientProps) {
  const [activeTab, setActiveTab] = useState<"ci" | "dockerBuild" | "awsDeploy">(
    "ci"
  );

  const selectedTab =
    WORKFLOW_TABS.find((t) => t.id === activeTab) ?? WORKFLOW_TABS[0];

  return (
    <div className="space-y-6">
      <DemoNoticeBanner context="Workflow YAML below reflects the actual files in .github/workflows/, while execution history rows are sample/demo records." />

      {/* Overview Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {WORKFLOW_TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`glass-card rounded-2xl p-5 text-left transition ${
                isActive
                  ? "border-blue-500/60 bg-blue-950/30 ring-1 ring-blue-500/40"
                  : "hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between">
                <Workflow className="h-5 w-5 text-blue-400" />
                <span className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-0.5 font-mono text-[10px] text-violet-300">
                  {tab.trigger}
                </span>
              </div>
              <h2 className="mt-3 text-base font-semibold text-white">
                {tab.title}
              </h2>
              <p className="mt-1 font-mono text-xs text-blue-300">
                {tab.filename}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {tab.summary}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Workflow YAML Viewer */}
      <div className="space-y-3">
        <div className="glass-card flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-3">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Shield className="h-4 w-4 text-emerald-400" />
            <span>
              Credential Requirement:{" "}
              <strong className="text-white">
                {selectedTab.secretsRequired}
              </strong>
            </span>
          </div>
          <span className="font-mono text-xs text-slate-400">
            Click Copy to reuse configuration
          </span>
        </div>

        <CodeBlock
          code={workflows[activeTab]}
          filename={selectedTab.filename}
          language="yaml"
          maxHeightClass="max-h-[480px]"
        />
      </div>

      {/* Build & Test Stages Breakdown + Sample Executions */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="glass-card rounded-2xl p-6 lg:col-span-5">
          <h3 className="text-base font-semibold text-white">
            CI Build &amp; Verification Gates
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Every push or pull request to <code className="font-mono">main</code>{" "}
            must pass all sequential steps in{" "}
            <code className="font-mono">ci.yml</code>:
          </p>
          <ul className="mt-4 space-y-2.5 text-xs">
            {[
              { step: "1. npm ci", detail: "Deterministic lockfile install" },
              { step: "2. npm run lint", detail: "ESLint Next.js & TS rules" },
              {
                step: "3. npm run typecheck",
                detail: "tsc --noEmit strict type verification",
              },
              {
                step: "4. npm run test",
                detail: "Vitest API, UI & DevOps config checks",
              },
              {
                step: "5. npm run build",
                detail: "Production Next.js App Router bundle",
              },
            ].map((item) => (
              <li
                key={item.step}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 px-3.5 py-2.5"
              >
                <span className="flex items-center gap-2 font-mono font-medium text-slate-100">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {item.step}
                </span>
                <span className="text-slate-400">{item.detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card rounded-2xl p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-white">
                Sample Workflow Execution Records
              </h3>
              <p className="text-xs text-slate-400">
                Illustrative runs demonstrating pass/fail behavior across
                workflows
              </p>
            </div>
            <StatusBadge variant="demo" label="Demo Data" />
          </div>
          <div className="space-y-2.5">
            {sampleRuns.map((run) => (
              <div
                key={run.id}
                className="flex flex-col justify-between gap-2 rounded-xl border border-slate-800/80 bg-slate-950/60 p-3.5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-slate-400">
                      #{run.runNumber}
                    </span>
                    <span className="text-sm font-medium text-white">
                      {run.name}
                    </span>
                    <StatusBadge variant={run.status} />
                  </div>
                  <div className="mt-1 flex flex-wrap gap-3 font-mono text-[11px] text-slate-400">
                    <span>{run.workflowFile}</span>
                    <span>trigger: {run.trigger}</span>
                    <span>branch: {run.branch}</span>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-xs text-slate-300">
                  {run.durationSec}s
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
