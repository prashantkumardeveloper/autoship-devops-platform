import { NextResponse } from "next/server";
import { BRAND_CONFIG } from "@/config/developer";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      app: BRAND_CONFIG.name,
      tagline: BRAND_CONFIG.tagline,
      version: BRAND_CONFIG.version,
      environment: process.env.NEXT_PUBLIC_ENVIRONMENT ?? "development",
      runtime: "nodejs",
      vercelCompatible: true,
      awsCredentialsRequired: false,
      uptimeSec: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
