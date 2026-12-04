"use client";

import { useState } from "react";
import {
  BookOpen,
  Cloud,
  Container,
  Settings,
  Terminal,
  Wrench,
  Workflow,
} from "lucide-react";
import { CodeBlock } from "@/components/ui/CodeBlock";

type DocSectionId =
  | "installation"
  | "configuration"
  | "docker"
  | "github-actions"
  | "aws"
  | "troubleshooting";

const SECTIONS: {
  id: DocSectionId;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "installation", title: "Installation", icon: Terminal },
  { id: "configuration", title: "Configuration", icon: Settings },
  { id: "docker", title: "Docker Setup", icon: Container },
  { id: "github-actions", title: "GitHub Actions Setup", icon: Workflow },
  { id: "aws", title: "AWS Setup", icon: Cloud },
  { id: "troubleshooting", title: "Troubleshooting", icon: Wrench },
];

export function DocsClient({ envExample }: { envExample: string }) {
  const [active, setActive] = useState<DocSectionId>("installation");

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Docs Sidebar Navigation */}
      <aside className="lg:col-span-4 xl:col-span-3">
        <div className="glass-card sticky top-24 rounded-2xl p-4">
          <div className="mb-3 flex items-center gap-2 border-b border-slate-800 pb-3">
            <BookOpen className="h-4 w-4 text-blue-400" />
            <h2 className="text-sm font-semibold text-white">
              Documentation Guide
            </h2>
          </div>
          <nav aria-label="Documentation sections" className="space-y-1">
            {SECTIONS.map((sec) => {
              const Icon = sec.icon;
              const isSelected = active === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActive(sec.id)}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium transition ${
                    isSelected
                      ? "border border-blue-500/40 bg-blue-500/15 text-white"
                      : "border border-transparent text-slate-400 hover:bg-slate-900 hover:text-slate-100"
                  }`}
                >
                  <Icon className="h-4 w-4 text-blue-400" />
                  <span>{sec.title}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Docs Content */}
      <div className="min-w-0 space-y-6 lg:col-span-8 xl:col-span-9">
        {active === "installation" && (
          <section className="glass-card space-y-4 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white">
              1. Local Installation &amp; Verification
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              AutoShip runs cleanly on Node.js 20+ without requiring Docker or
              AWS credentials for local development or CI tests.
            </p>
            <CodeBlock
              filename="terminal"
              language="bash"
              code={`git clone https://github.com/prashantkumardeveloper/autoship-devops-platform.git
cd autoship-devops-platform

# Install dependencies
npm install

# Run local development server
npm run dev

# Run full verification suite
npm run lint
npm run typecheck
npm run test
npm run build`}
            />
          </section>
        )}

        {active === "configuration" && (
          <section className="glass-card space-y-4 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white">
              2. Environment Configuration
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Copy <code className="font-mono text-blue-300">.env.example</code>{" "}
              to <code className="font-mono text-blue-300">.env.local</code> for
              optional overrides. For future Vercel hosting, import the
              repository on Vercel and configure only the{" "}
              <code className="font-mono">NEXT_PUBLIC_*</code> variables if
              desired.
            </p>
            <CodeBlock
              filename=".env.example"
              language="dotenv"
              code={envExample}
            />
          </section>
        )}

        {active === "docker" && (
          <section className="glass-card space-y-4 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white">
              3. Docker &amp; Docker Compose Setup
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              The multi-stage <code className="font-mono">Dockerfile</code>{" "}
              enables <code className="font-mono">DOCKER_BUILD=true</code> so
              Next.js builds a minimal standalone server, running as non-root
              user <code className="font-mono">nextjs</code> with a built-in
              health check probing <code className="font-mono">/api/health</code>.
            </p>
            <CodeBlock
              filename="docker-commands.sh"
              language="bash"
              code={`# Build and start container with Docker Compose
docker compose up -d --build

# Check container health status
docker compose ps
curl -fsS http://localhost:3000/api/health

# View logs and tear down
docker compose logs -f autoship-web
docker compose down`}
            />
          </section>
        )}

        {active === "github-actions" && (
          <section className="glass-card space-y-4 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white">
              4. GitHub Actions Setup
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Three modular workflows reside in{" "}
              <code className="font-mono">.github/workflows/</code>:
            </p>
            <ul className="list-disc space-y-2 pl-5 text-sm text-slate-300">
              <li>
                <strong className="text-white">ci.yml:</strong> Runs on every
                push and pull request to <code className="font-mono">main</code>
                . Executes lint, TypeScript check, Vitest, and production build
                with zero secrets.
              </li>
              <li>
                <strong className="text-white">docker-build.yml:</strong>{" "}
                Validates Dockerfile syntax with Buildx, runs a smoke container
                check on PRs, and publishes OCI images to GHCR on{" "}
                <code className="font-mono">main</code> using{" "}
                <code className="font-mono">GITHUB_TOKEN</code>.
              </li>
              <li>
                <strong className="text-white">aws-deploy.yml:</strong> Manual{" "}
                <code className="font-mono">workflow_dispatch</code> deployment
                for ECR and EC2.
              </li>
            </ul>
          </section>
        )}

        {active === "aws" && (
          <section className="glass-card space-y-4 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white">
              5. AWS ECR &amp; EC2 Setup
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Before triggering{" "}
              <code className="font-mono">aws-deploy.yml</code> manually in
              GitHub Actions:
            </p>
            <ol className="list-decimal space-y-2 pl-5 text-sm text-slate-300">
              <li>
                Create a private Amazon ECR repository (e.g.{" "}
                <code className="font-mono">autoship-devops-platform</code>).
              </li>
              <li>
                Provision an EC2 Linux host with Docker installed and attach an
                IAM Instance Profile granting{" "}
                <code className="break-all font-mono">
                  AmazonEC2ContainerRegistryReadOnly
                </code>
                .
              </li>
              <li>
                Configure GitHub Repository Secrets:{" "}
                <code className="font-mono">AWS_ACCESS_KEY_ID</code>,{" "}
                <code className="font-mono">AWS_SECRET_ACCESS_KEY</code>,{" "}
                <code className="font-mono">AWS_REGION</code>,{" "}
                <code className="font-mono">AWS_ECR_REPOSITORY</code>,{" "}
                <code className="font-mono">AWS_EC2_HOST</code>,{" "}
                <code className="font-mono">AWS_EC2_USER</code>, and{" "}
                <code className="font-mono">AWS_EC2_SSH_KEY</code>.
              </li>
              <li>
                Run <strong className="text-white">AutoShip AWS ECR &amp; EC2 Deploy</strong>{" "}
                from the GitHub Actions tab when ready.
              </li>
            </ol>
          </section>
        )}

        {active === "troubleshooting" && (
          <section className="glass-card space-y-4 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white">
              6. Troubleshooting Guide
            </h3>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                <h4 className="font-semibold text-white">
                  Docker healthcheck fails on Alpine
                </h4>
                <p className="mt-1 text-xs text-slate-400">
                  Alpine images do not ship curl by default. AutoShip uses Node
                  22&apos;s built-in <code className="font-mono">fetch()</code>{" "}
                  against <code className="font-mono">/api/health</code> so no
                  extra OS packages are needed.
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                <h4 className="font-semibold text-white">
                  Vercel build vs. Docker standalone output
                </h4>
                <p className="mt-1 text-xs text-slate-400">
                  <code className="font-mono">next.config.ts</code> activates{" "}
                  <code className="font-mono">output: &quot;standalone&quot;</code>{" "}
                  only when <code className="font-mono">DOCKER_BUILD=true</code>,
                  preserving native zero-config Vercel builds.
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                <h4 className="font-semibold text-white">
                  AWS workflow fails immediately on secret check
                </h4>
                <p className="mt-1 text-xs text-slate-400">
                  By design, <code className="font-mono">aws-deploy.yml</code>{" "}
                  validates all 7 AWS/EC2 secrets up front and exits cleanly if
                  any secret is unset.
                </p>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
