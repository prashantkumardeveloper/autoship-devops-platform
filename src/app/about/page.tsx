import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  Cloud,
  Container,
  GitBranch,
  Layers,
  Target,
  Workflow,
} from "lucide-react";
import { BRAND_CONFIG, DEVELOPER_CONFIG } from "@/config/developer";
import { ContactCard } from "@/components/ui/ContactCard";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about AutoShip's DevOps engineering objectives, architecture, and developer Prashant Kumar.",
};

const OBJECTIVES = [
  "Automate continuous integration with strict linting, TypeScript checks, unit tests, and build gates.",
  "Standardize portable container delivery using multi-stage non-root Docker builds and GHCR.",
  "Provide an explicit, manual-gated AWS ECR and EC2 deployment workflow with zero hardcoded secrets.",
  "Maintain complete compatibility with Vercel hosting without tying the Next.js app to AWS SDKs.",
  "Present transparent telemetry that clearly distinguishes sample demo runs from live runtime health checks.",
];

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <section className="glass-card rounded-3xl p-6 sm:p-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
          About {BRAND_CONFIG.name}
        </span>
        <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
          {BRAND_CONFIG.name} &mdash; {BRAND_CONFIG.tagline}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300">
          {BRAND_CONFIG.description} Built from scratch as a production-quality
          DevOps engineering portfolio platform, AutoShip brings together
          software delivery automation, containerization, cloud deployment
          discipline, and a responsive SaaS monitoring interface.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
            <Workflow className="h-5 w-5 text-blue-400" />
            <h3 className="mt-2.5 text-sm font-semibold text-white">
              GitHub Actions CI/CD
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Modular CI, Docker GHCR, and manual AWS EC2/ECR deployment
              workflows.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
            <Container className="h-5 w-5 text-violet-400" />
            <h3 className="mt-2.5 text-sm font-semibold text-white">
              Docker &amp; Compose
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Multi-stage Alpine images with non-root execution and live health
              checks.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
            <Cloud className="h-5 w-5 text-sky-400" />
            <h3 className="mt-2.5 text-sm font-semibold text-white">
              Cloud &amp; Vercel Decoupled
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Frontend works natively on Vercel while AWS container workflows run
              independently.
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-12">
        <div className="glass-card rounded-2xl p-6 lg:col-span-7">
          <div className="flex items-center gap-2">
            <Target className="h-5 w-5 text-blue-400" />
            <h3 className="text-lg font-bold text-white">Project Objectives</h3>
          </div>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {OBJECTIVES.map((obj) => (
              <li key={obj} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card rounded-2xl p-6 lg:col-span-5">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-violet-400" />
            <h3 className="text-lg font-bold text-white">Core Technologies</h3>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "Next.js App Router",
              "TypeScript",
              "Tailwind CSS",
              "Lucide React",
              "Recharts",
              "Node.js API Routes",
              "Vitest",
              "ESLint",
              "Docker",
              "Docker Compose",
              "GitHub Actions",
              "GHCR",
              "AWS ECR",
              "AWS EC2",
              "Vercel Compatible",
            ].map((item) => (
              <span
                key={item}
                className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200"
              >
                {item}
              </span>
            ))}
          </div>
          <div className="mt-5 flex gap-3">
            <Link
              href="/pipeline"
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/15 px-3 py-2 text-xs font-semibold text-blue-200 hover:bg-blue-500/25"
            >
              <GitBranch className="h-3.5 w-3.5" />
              <span>Explore Pipeline</span>
            </Link>
            <Link
              href="/docs"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 hover:border-slate-600"
            >
              <span>Read Docs</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-lg font-bold text-white">
          Developer Profile &mdash; {DEVELOPER_CONFIG.name}
        </h3>
        <ContactCard />
      </section>
    </div>
  );
}
