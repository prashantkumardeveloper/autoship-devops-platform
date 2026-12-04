import { NextRequest, NextResponse } from "next/server";
import {
  DEMO_DATA_NOTICE,
  filterPipelines,
  getDashboardSummary,
} from "@/services/devops-service";
import type { PipelineRun, PipelineStatus } from "@/types/devops";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const status = (searchParams.get("status") ?? "all") as
    | PipelineStatus
    | "all";
  const trigger = (searchParams.get("trigger") ?? "all") as
    | PipelineRun["trigger"]
    | "all";
  const query = searchParams.get("q") ?? "";

  const pipelines = filterPipelines({ status, trigger, query });
  const summary = getDashboardSummary();

  return NextResponse.json({
    dataSource: "sample-demo",
    notice: DEMO_DATA_NOTICE,
    count: pipelines.length,
    summary,
    pipelines,
  });
}
