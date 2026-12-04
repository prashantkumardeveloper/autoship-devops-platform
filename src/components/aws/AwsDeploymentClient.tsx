"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  KeyRound,
  Lock,
  Server,
  ShieldCheck,
} from "lucide-react";
import type { ReadinessCheckItem } from "@/types/devops";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { DemoNoticeBanner } from "@/components/ui/DemoNoticeBanner";
import { StatusBadge } from "@/components/ui/StatusBadge";

interface SecretDoc {
  name: string;
  scope: string;
  requiredForCi: boolean;
  description: string;
}

interface AwsDeploymentClientProps {
  checks: ReadinessCheckItem[];
  secrets: SecretDoc[];
  iamPolicy: string;
  awsWorkflowYaml: string;
}

export function AwsDeploymentClient({
  checks,
  secrets,
  iamPolicy,
  awsWorkflowYaml,
}: AwsDeploymentClientProps) {
  const [selectedEnv, setSelectedEnv] = useState<"staging" | "production">(
    "staging"
  );

  return (
    <div className="space-y-6">
      <DemoNoticeBanner context="AutoShip prepares complete AWS ECR & EC2 deployment automation via workflow_dispatch without executing live cloud deployments or requiring local AWS credentials." />

      {/* Architecture Overview */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
              Decoupled Cloud Architecture
            </span>
            <h2 className="mt-1 text-xl font-bold text-white">
              AWS ECR + EC2 Container Rollout Pipeline
            </h2>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 p-1">
            {(["staging", "production"] as const).map((env) => (
              <button
                key={env}
                type="button"
                onClick={() => setSelectedEnv(env)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition ${
                  selectedEnv === env
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {env}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {[
            {
              icon: Lock,
              title: "1. Manual Dispatch Gate",
              desc: `Operator triggers aws-deploy.yml for "${selectedEnv}" via workflow_dispatch.`,
            },
            {
              icon: KeyRound,
              title: "2. Secret Validation",
              desc: "GitHub Actions checks all 7 AWS & SSH secrets before touching cloud APIs.",
            },
            {
              icon: Cloud,
              title: "3. Amazon ECR Push",
              desc: "Multi-stage container is tagged with commit SHA and pushed to private ECR.",
            },
            {
              icon: Server,
              title: "4. EC2 Rollout & Probe",
              desc: "EC2 pulls via IAM Instance Profile, restarts container, and probes /api/health.",
            },
          ].map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-4"
              >
                <Icon className="h-5 w-5 text-blue-400" />
                <h3 className="mt-3 text-sm font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-950/20 px-4 py-3 text-xs text-emerald-200">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>
            <strong>Vercel Independence:</strong> The Next.js frontend and API
            routes never import AWS SDKs or require Docker, so Vercel hosting
            remains completely independent.
          </span>
        </div>
      </div>

      {/* Deployment Readiness Checklist */}
      <div className="glass-card rounded-2xl p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-white">
              Deployment Readiness Status
            </h3>
            <p className="text-xs text-slate-400">
              Verification gates across CI, Vercel, GHCR, and AWS
            </p>
          </div>
          <span className="font-mono text-xs text-blue-300">
            Target: {selectedEnv}
          </span>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {checks.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-white">
                  {item.title}
                </span>
                <StatusBadge variant={item.status} />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {item.description}
              </p>
              <p className="mt-2 flex items-start gap-1.5 text-[11px] text-blue-300">
                <ArrowRight className="mt-0.5 h-3 w-3 shrink-0" />
                <span>{item.requiredAction}</span>
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Required Secrets & IAM Policy */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="glass-card min-w-0 rounded-2xl p-6 lg:col-span-6">
          <div className="mb-4 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-violet-400" />
            <h3 className="text-base font-semibold text-white">
              Required GitHub Repository Secrets
            </h3>
          </div>
          <div className="space-y-2.5">
            {secrets.map((secret) => (
              <div
                key={secret.name}
                className="rounded-xl border border-slate-800 bg-slate-950/60 p-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <code className="font-mono text-xs font-semibold text-blue-300">
                    {secret.name}
                  </code>
                  <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] text-slate-300">
                    CI Required: {secret.requiredForCi ? "Yes" : "No"}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  {secret.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0 space-y-4 lg:col-span-6">
          <CodeBlock
            filename="iam-ecr-push-policy.json"
            language="json"
            code={iamPolicy}
            maxHeightClass="max-h-[300px]"
          />
          <CodeBlock
            filename=".github/workflows/aws-deploy.yml"
            language="yaml"
            code={awsWorkflowYaml}
            maxHeightClass="max-h-[300px]"
          />
        </div>
      </div>
    </div>
  );
}
