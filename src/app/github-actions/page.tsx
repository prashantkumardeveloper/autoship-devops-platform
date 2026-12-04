import type { Metadata } from "next";
import { SAMPLE_PIPELINES } from "@/lib/devops-data";
import { getWorkflowConfigs } from "@/lib/repo-configs";
import { WorkflowsClient } from "@/components/workflows/WorkflowsClient";

export const metadata: Metadata = {
  title: "GitHub Actions",
  description:
    "AutoShip GitHub Actions workflows for CI verification, Docker GHCR builds, and manual AWS deployment.",
};

export default function GitHubActionsPage() {
  const workflows = getWorkflowConfigs();
  return <WorkflowsClient workflows={workflows} sampleRuns={SAMPLE_PIPELINES} />;
}
