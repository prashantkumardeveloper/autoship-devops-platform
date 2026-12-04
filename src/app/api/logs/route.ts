import { NextRequest, NextResponse } from "next/server";
import {
  DEMO_DATA_NOTICE,
  filterActivityLogs,
} from "@/services/devops-service";
import type { LogCategory, LogLevel } from "@/types/devops";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const category = (searchParams.get("category") ?? "all") as
    | LogCategory
    | "all";
  const level = (searchParams.get("level") ?? "all") as LogLevel | "all";
  const query = searchParams.get("q") ?? "";

  const logs = filterActivityLogs({ category, level, query });

  return NextResponse.json({
    dataSource: "sample-demo",
    notice: DEMO_DATA_NOTICE,
    count: logs.length,
    logs,
  });
}
