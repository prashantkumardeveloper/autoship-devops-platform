import { NextResponse } from "next/server";
import { getDockerInventory } from "@/services/devops-service";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(getDockerInventory());
}
