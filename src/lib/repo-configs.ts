import fs from "fs";
import path from "path";

function readRepoFile(relativePath: string, fallback: string): string {
  try {
    const fullPath = path.join(process.cwd(), relativePath);
    if (fs.existsSync(fullPath)) {
      return fs.readFileSync(fullPath, "utf8");
    }
  } catch {
    // Fallback used if running in an environment where repo root files are not bundled
  }
  return fallback;
}

export function getWorkflowConfigs() {
  return {
    ci: readRepoFile(
      ".github/workflows/ci.yml",
      `name: AutoShip CI Pipeline
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "22"
          cache: "npm"
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm run test
      - run: npm run build`
    ),
    dockerBuild: readRepoFile(
      ".github/workflows/docker-build.yml",
      `name: AutoShip Docker Build & GHCR
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  packages: write`
    ),
    awsDeploy: readRepoFile(
      ".github/workflows/aws-deploy.yml",
      `name: AutoShip AWS ECR & EC2 Deploy
on:
  workflow_dispatch:
    inputs:
      target_environment:
        type: choice
        options: [staging, production]`
    ),
  };
}

export function getDockerConfigs() {
  return {
    dockerfile: readRepoFile(
      "Dockerfile",
      `FROM node:22-alpine AS runner
USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]`
    ),
    dockerCompose: readRepoFile(
      "docker-compose.yml",
      `services:
  autoship-web:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "3000:3000"`
    ),
    dockerignore: readRepoFile(
      ".dockerignore",
      `node_modules
.next
.git`
    ),
  };
}
