export type PipelineStatus = "success" | "failed" | "running" | "queued";

export type StageKey = "source" | "build" | "test" | "docker" | "deploy";

export type LogCategory = "build" | "test" | "docker" | "deploy";

export type LogLevel = "info" | "success" | "warn" | "error";

export interface PipelineStage {
  key: StageKey;
  name: string;
  status: PipelineStatus;
  durationSec: number;
  summary: string;
  commands: string[];
  artifacts: string[];
}

export interface PipelineRun {
  id: string;
  runNumber: number;
  name: string;
  branch: string;
  commitSha: string;
  commitMessage: string;
  author: string;
  trigger: "push" | "pull_request" | "workflow_dispatch";
  workflowFile: string;
  status: PipelineStatus;
  startedAt: string;
  durationSec: number;
  environment: "ci" | "ghcr" | "aws-staging" | "vercel-preview";
  isDemoData: true;
  stages: PipelineStage[];
}

export interface DockerImageInfo {
  id: string;
  repository: string;
  tag: string;
  registry: "GHCR" | "AWS ECR" | "Local";
  sizeMb: number;
  architecture: string;
  digest: string;
  createdAt: string;
  status: "verified" | "scanned" | "staged";
  isDemoData: true;
}

export interface DockerContainerInfo {
  id: string;
  name: string;
  image: string;
  state: "running" | "healthy" | "exited";
  ports: string;
  uptime: string;
  cpuPercent: number;
  memoryMb: number;
  isDemoData: true;
}

export interface ActivityLogEntry {
  id: string;
  timestamp: string;
  pipelineId: string;
  runNumber: number;
  category: LogCategory;
  level: LogLevel;
  step: string;
  message: string;
  durationMs: number;
  isDemoData: true;
}

export interface ReadinessCheckItem {
  id: string;
  title: string;
  category: "ci" | "docker" | "aws" | "vercel";
  status: "ready" | "requires-secrets" | "manual-gate";
  description: string;
  requiredAction: string;
}

export interface DailyMetricPoint {
  day: string;
  successful: number;
  failed: number;
  avgDurationSec: number;
}

export interface DashboardSummary {
  dataSource: "sample-demo";
  notice: string;
  totalPipelines: number;
  successfulBuilds: number;
  failedBuilds: number;
  dockerImagesCount: number;
  successRatePercent: number;
  deploymentStatus: string;
  activeContainers: number;
  dailyMetrics: DailyMetricPoint[];
  stageDurations: { stage: string; seconds: number }[];
}
