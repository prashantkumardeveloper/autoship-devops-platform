import { describe, expect, it } from "vitest";
import {
  filterActivityLogs,
  filterPipelines,
  getDashboardSummary,
  getDeploymentReadiness,
  getDockerInventory,
} from "@/services/devops-service";

describe("devops-service", () => {
  it("computes dashboard summary from sample demo pipelines", () => {
    const summary = getDashboardSummary();
    expect(summary.dataSource).toBe("sample-demo");
    expect(summary.totalPipelines).toBeGreaterThan(0);
    expect(summary.successfulBuilds + summary.failedBuilds).toBeLessThanOrEqual(
      summary.totalPipelines
    );
    expect(summary.successRatePercent).toBeGreaterThan(0);
    expect(summary.dailyMetrics.length).toBeGreaterThan(0);
  });

  it("filters pipelines by status and search query", () => {
    const failed = filterPipelines({ status: "failed" });
    expect(failed.length).toBeGreaterThan(0);
    expect(failed.every((p) => p.status === "failed")).toBe(true);

    const byBranch = filterPipelines({ query: "feat/pipeline-metrics" });
    expect(byBranch.length).toBeGreaterThan(0);
    expect(byBranch.every((p) => p.branch === "feat/pipeline-metrics")).toBe(
      true
    );
  });

  it("filters activity logs by category, level, and query", () => {
    const dockerLogs = filterActivityLogs({ category: "docker" });
    expect(dockerLogs.length).toBeGreaterThan(0);
    expect(dockerLogs.every((l) => l.category === "docker")).toBe(true);

    const errorLogs = filterActivityLogs({ level: "error" });
    expect(errorLogs.length).toBeGreaterThan(0);
    expect(errorLogs.every((l) => l.level === "error")).toBe(true);
  });

  it("returns docker inventory and aws readiness without requiring local AWS creds", () => {
    const docker = getDockerInventory();
    expect(docker.dataSource).toBe("sample-demo");
    expect(docker.images.length).toBeGreaterThan(0);
    expect(docker.containers.length).toBeGreaterThan(0);

    const readiness = getDeploymentReadiness();
    expect(readiness.awsCredentialsRequiredLocally).toBe(false);
    expect(readiness.checks.length).toBeGreaterThanOrEqual(4);
  });
});
