import type { Metadata } from "next";
import { SAMPLE_ACTIVITY_LOGS } from "@/lib/devops-data";
import { LogsClient } from "@/components/logs/LogsClient";

export const metadata: Metadata = {
  title: "Activity Logs",
  description:
    "Searchable build, test, Docker, and deployment activity logs in AutoShip.",
};

export default function LogsPage() {
  return <LogsClient initialLogs={SAMPLE_ACTIVITY_LOGS} />;
}
