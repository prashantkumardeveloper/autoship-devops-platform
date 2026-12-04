import type { Metadata } from "next";
import { SAMPLE_PIPELINES } from "@/lib/devops-data";
import { PipelineExplorer } from "@/components/pipeline/PipelineExplorer";

export const metadata: Metadata = {
  title: "CI/CD Pipeline",
  description:
    "Interactive 5-stage CI/CD pipeline explorer covering Source, Build, Test, Docker, and Deployment stages.",
};

export default async function PipelinePage({
  searchParams,
}: {
  searchParams: Promise<{ run?: string }>;
}) {
  const params = await searchParams;
  return (
    <PipelineExplorer runs={SAMPLE_PIPELINES} initialRunId={params.run} />
  );
}
