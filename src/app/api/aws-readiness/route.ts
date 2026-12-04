import { NextResponse } from "next/server";
import { REQUIRED_GITHUB_SECRETS } from "@/lib/devops-data";
import { getDeploymentReadiness } from "@/services/devops-service";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    ...getDeploymentReadiness(),
    requiredSecrets: REQUIRED_GITHUB_SECRETS,
  });
}
