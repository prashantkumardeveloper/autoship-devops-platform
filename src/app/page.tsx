import Link from "next/link";
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Cloud,
  Code2,
  Container,
  GitBranch,
  Layers,
  Lock,
  Play,
  Rocket,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
  Zap,
} from "lucide-react";
import { BRAND_CONFIG, DEVELOPER_CONFIG } from "@/config/developer";
import { ContactCard } from "@/components/ui/ContactCard";

const PIPELINE_STAGES = [
  {
    step: "01",
    title: "Source",
    subtitle: "Push / PR to main",
    detail: "GitHub webhook triggers CI with SHA metadata and concurrency guards.",
    icon: GitBranch,
    accent: "from-blue-500/20 to-blue-600/5 border-blue-500/30 text-blue-300",
  },
  {
    step: "02",
    title: "Build",
    subtitle: "Lint & Typecheck",
    detail: "ESLint + TypeScript strict mode verify code quality and contracts.",
    icon: Code2,
    accent: "from-indigo-500/20 to-indigo-600/5 border-indigo-500/30 text-indigo-300",
  },
  {
    step: "03",
    title: "Test",
    subtitle: "Vitest + Next Build",
    detail: "Automated unit tests and production bundle verification execute.",
    icon: CheckCircle2,
    accent: "from-emerald-500/20 to-emerald-600/5 border-emerald-500/30 text-emerald-300",
  },
  {
    step: "04",
    title: "Docker",
    subtitle: "Multi-stage & GHCR",
    detail: "Non-root Alpine container built, health-probed, and tagged for GHCR.",
    icon: Container,
    accent: "from-violet-500/20 to-violet-600/5 border-violet-500/30 text-violet-300",
  },
  {
    step: "05",
    title: "Deploy",
    subtitle: "AWS ECR / EC2 Gate",
    detail: "Manual workflow_dispatch pushes to ECR and rolls out to EC2.",
    icon: Cloud,
    accent: "from-sky-500/20 to-sky-600/5 border-sky-500/30 text-sky-300",
  },
];

const TECH_STACK = [
  { name: "Next.js App Router", category: "Frontend & API" },
  { name: "TypeScript (Strict)", category: "Type Safety" },
  { name: "Tailwind CSS v4", category: "UI System" },
  { name: "Recharts & Lucide", category: "Telemetry UI" },
  { name: "GitHub Actions", category: "CI/CD Engine" },
  { name: "Docker & Compose", category: "Containers" },
  { name: "GHCR & AWS ECR", category: "Image Registries" },
  { name: "AWS EC2 + IAM", category: "Cloud Target" },
  { name: "Vitest & ESLint", category: "Quality Gates" },
  { name: "Vercel Compatible", category: "Zero-Config Web" },
];

const FEATURES = [
  {
    icon: Workflow,
    title: "Real CI/CD Workflow Automation",
    description:
      "Production-grade ci.yml, docker-build.yml, and manual-gated aws-deploy.yml workflows enforcing lint, types, tests, and builds.",
  },
  {
    icon: Container,
    title: "Multi-Stage Non-Root Docker",
    description:
      "Three-stage Dockerfile producing a slim Node 22 Alpine standalone runtime running as non-root user nextjs with built-in /api/health checks.",
  },
  {
    icon: Cloud,
    title: "Decoupled AWS & Vercel Architecture",
    description:
      "Frontend deploys cleanly on Vercel with zero AWS runtime dependencies, while AWS ECR/EC2 container delivery stays isolated in GitHub Actions.",
  },
  {
    icon: Lock,
    title: "Secret-Free Local & CI Execution",
    description:
      "Local development and main CI run with zero cloud credentials. AWS secrets are validated only inside manual workflow_dispatch runs.",
  },
  {
    icon: Terminal,
    title: "Searchable Logs & Stage Telemetry",
    description:
      "Filter build, test, Docker, and deployment logs, inspect stage commands, and test live Next.js /api/health endpoints directly in the UI.",
  },
  {
    icon: ShieldCheck,
    title: "Honest Observability Boundaries",
    description:
      "Clearly separates curated sample/demo pipeline records from live application health checks—never fabricating live GitHub or AWS states.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Commit & Push to GitHub",
    text: "Developers push feature branches or open pull requests targeting main. Concurrency rules cancel redundant runs automatically.",
  },
  {
    step: "2",
    title: "Automated CI Quality Gates",
    text: "GitHub Actions installs locked dependencies and enforces ESLint, TypeScript strict checks, Vitest tests, and Next.js production builds.",
  },
  {
    step: "3",
    title: "Container Build & Registry Push",
    text: "Docker Buildx validates the multi-stage Dockerfile, verifies the health probe, and publishes OCI-tagged images to GHCR.",
  },
  {
    step: "4",
    title: "Controlled AWS or Vercel Delivery",
    text: "Vercel serves the Next.js dashboard directly from main, while operators trigger workflow_dispatch when ready to roll containers to AWS ECR & EC2.",
  },
];

export default function LandingPage() {
  return (
    <div className="space-y-14">
      {/* Hero Section */}
      <section className="glass-card relative overflow-hidden rounded-3xl border border-blue-500/25 p-6 sm:p-10 lg:p-12">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl" />

        <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/35 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-blue-200">
              <Zap className="h-3.5 w-3.5 text-blue-400" />
              <span>{BRAND_CONFIG.tagline}</span>
              <span className="text-slate-500">|</span>
              <span className="text-violet-300">DevOps Automation Platform</span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              End-to-End CI/CD Delivery with{" "}
              <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-violet-400 bg-clip-text text-transparent">
                GitHub Actions, Docker &amp; AWS
              </span>
            </h2>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300">
              {BRAND_CONFIG.description} Explore interactive pipeline stages,
              container architecture, workflow YAML definitions, and AWS
              deployment readiness in one unified engineering console.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:from-blue-500 hover:to-violet-500"
              >
                <Play className="h-4 w-4" />
                <span>Open Dashboard</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/pipeline"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-blue-500/50 hover:bg-slate-900"
              >
                <GitBranch className="h-4 w-4 text-blue-400" />
                <span>Inspect CI/CD Pipeline</span>
              </Link>
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
              >
                <span>Read Documentation</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800/90 bg-slate-950/85 p-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                  <Rocket className="h-4 w-4 text-blue-400" />
                  <span>AutoShip Automation Scope</span>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                  Production Blueprint
                </span>
              </div>
              <ul className="mt-4 space-y-2.5 text-xs text-slate-300">
                {[
                  "Code integration & branch concurrency protection",
                  "Automated ESLint, TypeScript & Vitest verification",
                  "Next.js production build & Vercel compatibility",
                  "Multi-stage Docker image creation (non-root Alpine)",
                  "Container management via Docker Compose & GHCR",
                  "Manual-gated AWS ECR push & EC2 rollout workflow",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CI/CD Pipeline Illustration */}
      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
              Delivery Architecture
            </span>
            <h2 className="mt-1 text-2xl font-bold text-white">
              5-Stage CI/CD Pipeline Flow
            </h2>
          </div>
          <Link
            href="/pipeline"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300 hover:text-blue-200"
          >
            <span>Simulate pipeline interactively</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-5">
          {PIPELINE_STAGES.map((stage) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.step}
                className={`glass-card glass-card-hover relative flex flex-col justify-between rounded-2xl border bg-gradient-to-b p-5 ${stage.accent}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold opacity-80">
                      STAGE {stage.step}
                    </span>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 text-base font-bold text-white">
                    {stage.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-300">
                    {stage.subtitle}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                    {stage.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Technology Stack */}
      <section className="space-y-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">
            Engineering Stack
          </span>
          <h2 className="mt-1 text-2xl font-bold text-white">
            Modern Full-Stack &amp; Cloud Toolchain
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {TECH_STACK.map((tech) => (
            <div
              key={tech.name}
              className="glass-card glass-card-hover rounded-xl p-4"
            >
              <div className="flex items-center gap-2 text-xs text-blue-300">
                <Layers className="h-3.5 w-3.5" />
                <span>{tech.category}</span>
              </div>
              <div className="mt-1.5 text-sm font-semibold text-white">
                {tech.name}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="space-y-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
            Platform Capabilities
          </span>
          <h2 className="mt-1 text-2xl font-bold text-white">
            Designed for Production DevOps Workflows
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="glass-card glass-card-hover rounded-2xl p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-blue-300 ring-1 ring-blue-500/30">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="glass-card rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">
              Execution Lifecycle
            </span>
            <h2 className="mt-1 text-2xl font-bold text-white">
              How AutoShip Works
            </h2>
          </div>
          <div className="flex gap-2">
            <Link
              href="/github-actions"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-blue-500/50"
            >
              <Box className="h-3.5 w-3.5 text-blue-400" />
              <span>View Workflows</span>
            </Link>
            <Link
              href="/aws-deployment"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-violet-500/50"
            >
              <Server className="h-3.5 w-3.5 text-violet-400" />
              <span>AWS Architecture</span>
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-5"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/15 font-mono text-sm font-bold text-blue-300">
                {item.step}
              </div>
              <h3 className="mt-3 text-sm font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Developer & Contact Section */}
      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
              Developer &amp; Support
            </span>
            <h2 className="mt-1 text-2xl font-bold text-white">
              Built &amp; Maintained by {DEVELOPER_CONFIG.name}
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300 hover:text-blue-200"
          >
            <span>Open Contact &amp; Support Page</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <ContactCard />
      </section>
    </div>
  );
}
