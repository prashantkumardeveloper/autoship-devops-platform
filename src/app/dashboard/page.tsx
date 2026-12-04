import type { Metadata } from "next";
import { SAMPLE_ACTIVITY_LOGS, SAMPLE_PIPELINES } from "@/lib/devops-data";
import { getDashboardSummary } from "@/services/devops-service";
import { DashboardClient } from "@/components/dashboard/DashboardClient";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "AutoShip DevOps telemetry dashboard with pipeline metrics, Recharts visualizations, and recent activity.",
};

export default function DashboardPage() {
  const summary = getDashboardSummary();

  return (
    <DashboardClient
      initialSummary={summary}
      initialPipelines={SAMPLE_PIPELINES}
      recentLogs={SAMPLE_ACTIVITY_LOGS.slice(0, 5)}
    />
  );
}
