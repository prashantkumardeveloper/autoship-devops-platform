import {
  DEPLOYMENT_READINESS_CHECKS,
  SAMPLE_ACTIVITY_LOGS,
  SAMPLE_CONTAINERS,
  SAMPLE_DAILY_METRICS,
  SAMPLE_DOCKER_IMAGES,
  SAMPLE_PIPELINES,
  STAGE_AVERAGE_DURATIONS,
} from "@/lib/devops-data";
import type {
  ActivityLogEntry,
  DashboardSummary,
  DockerContainerInfo,
  DockerImageInfo,
  LogCategory,
  LogLevel,
  PipelineRun,
  PipelineStatus,
  ReadinessCheckItem,
} from "@/types/devops";

export const DEMO_DATA_NOTICE =
  "Sample / demo dataset for architectural demonstration. Live GitHub Actions and AWS execution status are never fabricated.";

export function getDashboardSummary(): DashboardSummary {
  const totalPipelines = SAMPLE_PIPELINES.length;
  const successfulBuilds = SAMPLE_PIPELINES.filter(
    (run) => run.status === "success"
  ).length;
  const failedBuilds = SAMPLE_PIPELINES.filter(
    (run) => run.status === "failed"
  ).length;
  const successRatePercent =
    totalPipelines > 0
      ? Math.round((successfulBuilds / totalPipelines) * 100)
      : 0;
  const activeContainers = SAMPLE_CONTAINERS.filter(
    (c) => c.state === "running" || c.state === "healthy"
  ).length;

  return {
    dataSource: "sample-demo",
    notice: DEMO_DATA_NOTICE,
    totalPipelines,
    successfulBuilds,
    failedBuilds,
    dockerImagesCount: SAMPLE_DOCKER_IMAGES.length,
    successRatePercent,
    deploymentStatus: "Ready (Manual AWS Gate)",
    activeContainers,
    dailyMetrics: SAMPLE_DAILY_METRICS,
    stageDurations: STAGE_AVERAGE_DURATIONS,
  };
}

export function filterPipelines(params: {
  status?: PipelineStatus | "all";
  query?: string;
  trigger?: PipelineRun["trigger"] | "all";
}): PipelineRun[] {
  const status = params.status ?? "all";
  const trigger = params.trigger ?? "all";
  const q = (params.query ?? "").trim().toLowerCase();

  return SAMPLE_PIPELINES.filter((run) => {
    if (status !== "all" && run.status !== status) {
      return false;
    }
    if (trigger !== "all" && run.trigger !== trigger) {
      return false;
    }
    if (!q) {
      return true;
    }
    const searchable = [
      run.name,
      run.branch,
      run.commitSha,
      run.commitMessage,
      run.workflowFile,
      String(run.runNumber),
    ]
      .join(" ")
      .toLowerCase();
    return searchable.includes(q);
  });
}

export function filterActivityLogs(params: {
  category?: LogCategory | "all";
  level?: LogLevel | "all";
  query?: string;
}): ActivityLogEntry[] {
  const category = params.category ?? "all";
  const level = params.level ?? "all";
  const q = (params.query ?? "").trim().toLowerCase();

  return SAMPLE_ACTIVITY_LOGS.filter((entry) => {
    if (category !== "all" && entry.category !== category) {
      return false;
    }
    if (level !== "all" && entry.level !== level) {
      return false;
    }
    if (!q) {
      return true;
    }
    const searchable = [
      entry.step,
      entry.message,
      entry.pipelineId,
      entry.category,
      String(entry.runNumber),
    ]
      .join(" ")
      .toLowerCase();
    return searchable.includes(q);
  });
}

export function getDockerInventory(): {
  dataSource: "sample-demo";
  notice: string;
  images: DockerImageInfo[];
  containers: DockerContainerInfo[];
} {
  return {
    dataSource: "sample-demo",
    notice: DEMO_DATA_NOTICE,
    images: SAMPLE_DOCKER_IMAGES,
    containers: SAMPLE_CONTAINERS,
  };
}

export function getDeploymentReadiness(): {
  dataSource: "sample-demo";
  awsCredentialsRequiredLocally: boolean;
  checks: ReadinessCheckItem[];
} {
  return {
    dataSource: "sample-demo",
    awsCredentialsRequiredLocally: false,
    checks: DEPLOYMENT_READINESS_CHECKS,
  };
}
