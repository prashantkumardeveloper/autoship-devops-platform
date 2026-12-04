import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { GET as healthGet } from "@/app/api/health/route";
import { GET as pipelinesGet } from "@/app/api/pipelines/route";
import { GET as logsGet } from "@/app/api/logs/route";
import { GET as dockerGet } from "@/app/api/docker/route";
import { GET as awsReadinessGet } from "@/app/api/aws-readiness/route";

describe("Next.js API Routes", () => {
  it("GET /api/health returns live runtime status without AWS credentials", async () => {
    const res = await healthGet();
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.status).toBe("ok");
    expect(body.app).toBe("AutoShip");
    expect(body.vercelCompatible).toBe(true);
    expect(body.awsCredentialsRequired).toBe(false);
  });

  it("GET /api/pipelines filters by status query param", async () => {
    const req = new NextRequest(
      "http://localhost:3000/api/pipelines?status=failed"
    );
    const res = await pipelinesGet(req);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.dataSource).toBe("sample-demo");
    expect(body.pipelines.length).toBeGreaterThan(0);
    expect(
      body.pipelines.every((p: { status: string }) => p.status === "failed")
    ).toBe(true);
  });

  it("GET /api/logs filters by category", async () => {
    const req = new NextRequest(
      "http://localhost:3000/api/logs?category=deploy"
    );
    const res = await logsGet(req);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.dataSource).toBe("sample-demo");
    expect(
      body.logs.every((l: { category: string }) => l.category === "deploy")
    ).toBe(true);
  });

  it("GET /api/docker and /api/aws-readiness return valid JSON payloads", async () => {
    const dockerRes = await dockerGet();
    expect(dockerRes.status).toBe(200);
    const dockerBody = await dockerRes.json();
    expect(dockerBody.images.length).toBeGreaterThan(0);

    const awsRes = await awsReadinessGet();
    expect(awsRes.status).toBe(200);
    const awsBody = await awsRes.json();
    expect(awsBody.awsCredentialsRequiredLocally).toBe(false);
    expect(awsBody.requiredSecrets.length).toBeGreaterThan(0);
  });
});
