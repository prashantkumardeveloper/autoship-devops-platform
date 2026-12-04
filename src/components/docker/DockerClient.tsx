"use client";

import { useMemo, useState } from "react";
import { Box, Container, Cpu, HardDrive, Layers, Shield } from "lucide-react";
import type { DockerContainerInfo, DockerImageInfo } from "@/types/devops";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { DemoNoticeBanner } from "@/components/ui/DemoNoticeBanner";
import { StatusBadge } from "@/components/ui/StatusBadge";

interface DockerClientProps {
  configs: {
    dockerfile: string;
    dockerCompose: string;
    dockerignore: string;
  };
  images: DockerImageInfo[];
  containers: DockerContainerInfo[];
}

export function DockerClient({
  configs,
  images,
  containers,
}: DockerClientProps) {
  const [registryFilter, setRegistryFilter] = useState<
    "all" | "GHCR" | "AWS ECR" | "Local"
  >("all");
  const [activeConfigTab, setActiveConfigTab] = useState<
    "dockerfile" | "dockerCompose" | "dockerignore"
  >("dockerfile");

  const filteredImages = useMemo(() => {
    if (registryFilter === "all") return images;
    return images.filter((img) => img.registry === registryFilter);
  }, [images, registryFilter]);

  const configMap = {
    dockerfile: {
      filename: "Dockerfile",
      language: "dockerfile",
      code: configs.dockerfile,
    },
    dockerCompose: {
      filename: "docker-compose.yml",
      language: "yaml",
      code: configs.dockerCompose,
    },
    dockerignore: {
      filename: ".dockerignore",
      language: "text",
      code: configs.dockerignore,
    },
  }[activeConfigTab];

  return (
    <div className="space-y-6">
      <DemoNoticeBanner context="Docker files shown below reflect the actual repository configuration, while container/image inventory rows are sample/demo telemetry." />

      {/* 3-Stage Docker Architecture Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            stage: "Stage 1: deps",
            icon: Layers,
            title: "Deterministic Dependencies",
            detail:
              "Uses node:22-alpine with libc6-compat and runs npm ci from package-lock.json for reproducible builds.",
          },
          {
            stage: "Stage 2: builder",
            icon: Box,
            title: "Standalone Bundle Compile",
            detail:
              "Sets DOCKER_BUILD=true so next.config.ts outputs .next/standalone without affecting Vercel deployments.",
          },
          {
            stage: "Stage 3: runner",
            icon: Shield,
            title: "Non-Root Hardened Runtime",
            detail:
              "Runs as unprivileged user nextjs (UID 1001) and includes a Node.js fetch HEALTHCHECK on /api/health.",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.stage} className="glass-card rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-blue-300">
                  {item.stage}
                </span>
                <Icon className="h-4 w-4 text-violet-400" />
              </div>
              <h2 className="mt-2.5 text-base font-semibold text-white">
                {item.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {item.detail}
              </p>
            </div>
          );
        })}
      </div>

      {/* Containers & Images */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="glass-card min-w-0 rounded-2xl p-5 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Container className="h-4 w-4 text-blue-400" />
              <h3 className="text-base font-semibold text-white">
                Container Status (Sample)
              </h3>
            </div>
            <StatusBadge variant="demo" label="Demo Inventory" />
          </div>

          <div className="space-y-3">
            {containers.map((c) => (
              <div
                key={c.id}
                className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-sm font-semibold text-white">
                    {c.name}
                  </span>
                  <StatusBadge variant={c.state} />
                </div>
                <p className="mt-1 truncate font-mono text-xs text-blue-300">
                  {c.image}
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2 text-[11px] text-slate-400">
                  <div className="flex items-center gap-1">
                    <Cpu className="h-3.5 w-3.5 text-slate-500" />
                    <span>CPU: {c.cpuPercent}%</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <HardDrive className="h-3.5 w-3.5 text-slate-500" />
                    <span>RAM: {c.memoryMb} MB</span>
                  </div>
                  <div className="truncate font-mono">{c.uptime}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card min-w-0 rounded-2xl p-5 lg:col-span-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-white">
              Image Registry Artifacts
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(["all", "GHCR", "AWS ECR", "Local"] as const).map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setRegistryFilter(reg)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                    registryFilter === reg
                      ? "border-blue-500/50 bg-blue-500/20 text-blue-200"
                      : "border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredImages.map((img) => (
              <div
                key={img.id}
                className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded bg-violet-500/15 px-2 py-0.5 font-mono text-[11px] text-violet-300">
                    {img.registry}
                  </span>
                  <span className="font-mono text-xs text-slate-300">
                    {img.sizeMb} MB &bull; {img.architecture}
                  </span>
                </div>
                <div className="mt-2 truncate font-mono text-xs font-medium text-white">
                  {img.repository}:{img.tag}
                </div>
                <div className="mt-1 truncate font-mono text-[11px] text-slate-500">
                  {img.digest}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dockerfile & Docker Compose Viewer */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-semibold text-white">
            Repository Docker Configurations
          </h3>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "dockerfile", label: "Dockerfile" },
                { id: "dockerCompose", label: "docker-compose.yml" },
                { id: "dockerignore", label: ".dockerignore" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveConfigTab(tab.id)}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition ${
                  activeConfigTab === tab.id
                    ? "border-blue-500/50 bg-blue-500/20 text-blue-200"
                    : "border-slate-800 bg-slate-900 text-slate-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <CodeBlock
          code={configMap.code}
          filename={configMap.filename}
          language={configMap.language}
        />

        <CodeBlock
          filename="Local Docker Commands"
          language="bash"
          code={`# Build production container image locally
docker build -t autoship-web:local .

# Start with Docker Compose and healthcheck
docker compose up -d --build

# Verify live container health endpoint
curl -f http://localhost:3000/api/health`}
        />
      </div>
    </div>
  );
}
