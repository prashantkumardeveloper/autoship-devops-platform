import fs from "fs";
import path from "path";
import yaml from "js-yaml";
import { describe, expect, it } from "vitest";
import { DEVELOPER_CONFIG } from "@/config/developer";

const ROOT = process.cwd();

function readRoot(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

describe("DevOps Configuration & Security Validation", () => {
  it("parses all GitHub Actions workflow YAML files cleanly", () => {
    const workflows = [
      ".github/workflows/ci.yml",
      ".github/workflows/docker-build.yml",
      ".github/workflows/aws-deploy.yml",
    ];

    for (const wf of workflows) {
      const content = readRoot(wf);
      const parsed = yaml.load(content) as Record<string, unknown>;
      expect(parsed).toBeTruthy();
      expect(parsed.name).toBeTypeOf("string");
      expect(parsed.jobs).toBeTruthy();
    }
  });

  it("keeps ci.yml secret-free and aws-deploy.yml manual via workflow_dispatch", () => {
    const ciYaml = yaml.load(readRoot(".github/workflows/ci.yml")) as Record<
      string,
      unknown
    >;
    const ciRaw = readRoot(".github/workflows/ci.yml");
    expect(ciRaw).not.toContain("AWS_ACCESS_KEY_ID");
    expect(ciYaml.on).toHaveProperty("push");
    expect(ciYaml.on).toHaveProperty("pull_request");

    const awsYaml = yaml.load(
      readRoot(".github/workflows/aws-deploy.yml")
    ) as Record<string, unknown>;
    expect(awsYaml.on).toHaveProperty("workflow_dispatch");
    expect(awsYaml.on).not.toHaveProperty("push");
  });

  it("validates Dockerfile multi-stage non-root configuration and docker-compose.yml", () => {
    const dockerfile = readRoot("Dockerfile");
    expect(dockerfile).toContain("AS deps");
    expect(dockerfile).toContain("AS builder");
    expect(dockerfile).toContain("AS runner");
    expect(dockerfile).toContain("USER nextjs");
    expect(dockerfile).toContain("HEALTHCHECK");
    expect(dockerfile).toContain("EXPOSE 3000");

    const compose = yaml.load(readRoot("docker-compose.yml")) as {
      services: { "autoship-web": { ports: string[]; healthcheck: unknown } };
    };
    expect(compose.services["autoship-web"]).toBeTruthy();
    expect(compose.services["autoship-web"].healthcheck).toBeTruthy();
  });

  it("verifies centralized developer branding and README asset links", () => {
    expect(DEVELOPER_CONFIG.name).toBe("Prashant Kumar");
    expect(DEVELOPER_CONFIG.email).toBe("developer.prashant.kumar@gmail.com");
    expect(DEVELOPER_CONFIG.mailtoHref).toBe(
      "mailto:developer.prashant.kumar@gmail.com"
    );
    expect(DEVELOPER_CONFIG.telHref).toBe("tel:+918102985206");
    expect(DEVELOPER_CONFIG.footerCredit).toBe(
      "Designed & Developed by Prashant Kumar"
    );

    const readme = readRoot("README.md");
    const matches = [...readme.matchAll(/!\[[^\]]*\]\((public\/assets\/[^)]+)\)/g)];
    expect(matches.length).toBeGreaterThanOrEqual(3);
    for (const match of matches) {
      const assetPath = path.join(ROOT, match[1]);
      expect(fs.existsSync(assetPath)).toBe(true);
    }
  });
});
