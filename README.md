# AutoShip — Automate. Test. Build. Ship.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel%20Production-10B981?style=for-the-badge&logo=vercel&logoColor=white)](https://autoship-devops-platform.vercel.app)
![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Multi--Stage-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-CI%2FCD-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)
![AWS](https://img.shields.io/badge/AWS-ECR%20%26%20EC2-FF9900?style=for-the-badge&logo=amazonaws&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-Compatible-000000?style=for-the-badge&logo=vercel)

**AutoShip** is a production-quality DevOps automation portfolio platform demonstrating an end-to-end CI/CD engineering workflow across **GitHub Actions**, **Docker**, **GitHub Container Registry (GHCR)**, **AWS ECR / EC2**, and **Vercel-compatible Next.js** delivery.

---

## Live Demo

- **Production Website:** [https://autoship-devops-platform.vercel.app](https://autoship-devops-platform.vercel.app)
- **Deployment Platform:** [Vercel](https://vercel.com) (Next.js App Router, automatic Git integration on `main`, zero AWS runtime dependencies)
- **Live Health Endpoint:** [`/api/health`](https://autoship-devops-platform.vercel.app/api/health)

---

## Table of Contents

- [Live Demo](#live-demo)
- [Project Overview](#project-overview)
- [Dashboard Screenshot](#dashboard-screenshot)
- [Architecture Diagram](#architecture-diagram)
- [CI/CD Pipeline Diagram](#cicd-pipeline-diagram)
- [Docker Multi-Stage Architecture](#docker-multi-stage-architecture)
- [Key Features](#key-features)
- [Project Folder Structure](#project-folder-structure)
- [Local Installation & Development](#local-installation--development)
- [Testing & Quality Verification](#testing--quality-verification)
- [Docker Setup](#docker-setup)
- [GitHub Actions Configuration](#github-actions-configuration)
- [AWS Deployment Setup Guide](#aws-deployment-setup-guide)
- [Environment Variables](#environment-variables)
- [Vercel Deployment Instructions (Future Use)](#vercel-deployment-instructions-future-use)
- [Troubleshooting](#troubleshooting)
- [Future Improvements](#future-improvements)
- [Developer Contact](#developer-contact)
- [License](#license)

---

## Project Overview

Modern engineering teams need fast local feedback, deterministic builds, portable container images, and safe cloud deployment gates. AutoShip showcases and explains how to automate:

- **Code Integration** — Branch concurrency guards and pull request quality enforcement on `main`.
- **Automated Testing** — ESLint static checks, TypeScript strict verification (`tsc --noEmit`), and Vitest test suites.
- **Build Verification** — Full Next.js App Router production builds with zero cloud secret dependencies.
- **Docker Image Creation** — 3-stage `node:22-alpine` build with non-root `nextjs` runtime and `/api/health` probing.
- **Container Management** — Local orchestration via `docker-compose.yml` and OCI publishing to GHCR.
- **AWS Deployment Readiness** — Protected `workflow_dispatch` pipeline for Amazon ECR push and EC2 rollout over SSH.
- **Vercel Compatibility** — Clean separation between Next.js frontend hosting on Vercel and AWS container delivery.

> **Transparency Note:** Pipeline execution metrics, container inventories, and activity log streams inside the dashboard represent curated **sample/demo datasets** clearly labeled in the UI and API responses, paired with a live `/api/health` endpoint probe.

---

## Dashboard Screenshot

![AutoShip Dashboard](public/assets/dashboard-screenshot.png)

---

## Architecture Diagram

![AutoShip Architecture Diagram](public/assets/architecture-diagram.svg)

---

## CI/CD Pipeline Diagram

![AutoShip CI/CD Workflow Diagram](public/assets/cicd-workflow-diagram.svg)

---

## Docker Multi-Stage Architecture

![AutoShip Docker Architecture](public/assets/docker-architecture.svg)

---

## Key Features

- **10 Complete Application Pages**:
  - **Landing Page (`/`)**: Hero, pipeline stages, tech stack, features, how it works, developer & contact sections.
  - **Dashboard (`/dashboard`)**: KPI cards, 7-day execution area chart, stage duration bar chart, status filter & search, recent activity.
  - **CI/CD Pipeline (`/pipeline`)**: Interactive 5-stage pipeline explorer with stage simulator and command/artifact inspector.
  - **GitHub Actions (`/github-actions`)**: Live repository workflow YAML viewers (`ci.yml`, `docker-build.yml`, `aws-deploy.yml`) with copy support.
  - **Docker Management (`/docker`)**: Multi-stage architecture breakdown, container/image registry filters, `Dockerfile` and `docker-compose.yml` viewers.
  - **AWS Deployment (`/aws-deployment`)**: ECR/EC2 architecture, deployment readiness checklist, IAM policy JSON, and required secrets matrix.
  - **Activity Logs (`/logs`)**: Searchable and filterable build, test, Docker, and deployment logs with clipboard copy & JSON export.
  - **Documentation (`/docs`)**: Interactive setup guides for installation, environment variables, Docker, GitHub Actions, AWS, and troubleshooting.
  - **About (`/about`)**: Project objectives, toolchain matrix, and developer profile.
  - **Contact & Support (`/contact`)**: Clickable email/phone contact card and interactive email draft composer.
- **Node.js API Routes**: `/api/health`, `/api/pipelines`, `/api/logs`, `/api/docker`, and `/api/aws-readiness`.
- **Premium Dark UI**: Navy/obsidian glassmorphism cards, electric blue & violet accents, responsive desktop sidebar & mobile drawer.

---

## Project Folder Structure

```text
autoship-devops-platform/
├── .github/
│   └── workflows/
│       ├── ci.yml                 # Secret-free lint, typecheck, test & build
│       ├── docker-build.yml       # Dockerfile validation, smoke check & GHCR push
│       └── aws-deploy.yml         # Manual workflow_dispatch AWS ECR & EC2 rollout
├── public/
│   └── assets/                    # Architecture, CI/CD, Docker diagrams & screenshots
├── src/
│   ├── app/                       # Next.js App Router pages & API routes
│   ├── components/                # Modular UI, layout, chart & page components
│   ├── config/                    # Centralized developer & navigation config
│   ├── lib/                       # Sample datasets & repository config loaders
│   ├── services/                  # Filtering & summary calculation services
│   └── types/                     # Strict TypeScript DevOps domain models
├── tests/                         # Vitest unit, API, component & YAML/Docker tests
├── Dockerfile                     # 3-stage non-root Alpine container build
├── docker-compose.yml             # Local/EC2 Compose service with healthcheck
├── .dockerignore                  # Minimal Docker build context exclusions
├── .env.example                   # Documented environment variable contract
├── LICENSE                        # MIT License
└── README.md
```

---

## Local Installation & Development

```bash
# 1. Clone the repository
git clone https://github.com/prashantkumardeveloper/autoship-devops-platform.git
cd autoship-devops-platform

# 2. Install dependencies
npm install

# 3. Optional: create local environment overrides
cp .env.example .env.local

# 4. Start the development server
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Testing & Quality Verification

Run the full verification suite locally (no AWS or Docker credentials required):

```bash
npm run lint        # ESLint checks
npm run typecheck   # TypeScript strict mode (tsc --noEmit)
npm run test        # Vitest unit, API, component, YAML & Dockerfile checks
npm run build       # Production Next.js build
```

---

## Docker Setup

AutoShip ships a 3-stage `Dockerfile` (`deps` -> `builder` -> `runner`) that compiles Next.js in standalone mode (`DOCKER_BUILD=true`), runs as unprivileged user `nextjs`, and probes `/api/health` using Node.js `fetch`.

```bash
# Build the image
docker build -t autoship-web:local .

# Or run via Docker Compose
docker compose up -d --build

# Verify live container health
curl -fsS http://localhost:3000/api/health
```

---

## GitHub Actions Configuration

| Workflow File | Trigger | Secrets Required | Purpose |
| :--- | :--- | :--- | :--- |
| `.github/workflows/ci.yml` | `push` / `pull_request` to `main` | None | Runs `npm ci`, `lint`, `typecheck`, `test`, `build` |
| `.github/workflows/docker-build.yml` | `push` / `PR` / `workflow_dispatch` | `GITHUB_TOKEN` (built-in) | Checks Dockerfile, smoke-tests PR image, pushes to GHCR on `main` |
| `.github/workflows/aws-deploy.yml` | `workflow_dispatch` (manual) | 7 AWS & EC2 secrets | Pushes image to Amazon ECR and deploys container to EC2 over SSH |

---

## AWS Deployment Setup Guide

1. **Create an Amazon ECR repository** (e.g. `autoship-devops-platform`) in your target AWS region.
2. **Provision an AWS EC2 instance** with Docker installed and attach an IAM Instance Profile containing `AmazonEC2ContainerRegistryReadOnly`.
3. **Configure Required GitHub Repository Secrets** (`Settings -> Secrets and variables -> Actions`):

| Secret Name | Description |
| :--- | :--- |
| `AWS_ACCESS_KEY_ID` | IAM user access key with least-privilege ECR push permissions |
| `AWS_SECRET_ACCESS_KEY` | Paired IAM secret access key |
| `AWS_REGION` | Target AWS region (e.g. `ap-south-1`) |
| `AWS_ECR_REPOSITORY` | Amazon ECR repository name |
| `AWS_EC2_HOST` | Public DNS or Elastic IP of the EC2 host |
| `AWS_EC2_USER` | SSH username (e.g. `ec2-user` or `ubuntu`) |
| `AWS_EC2_SSH_KEY` | Private SSH key for EC2 deployment |

4. Trigger **AutoShip AWS ECR & EC2 Deploy** manually from the GitHub Actions tab (`workflow_dispatch`).

---

## Environment Variables

See [`.env.example`](.env.example) for all documented variables:

- `NEXT_PUBLIC_APP_NAME` — Application display name (`AutoShip`)
- `NEXT_PUBLIC_APP_URL` — Base URL (`http://localhost:3000`)
- `NEXT_PUBLIC_ENVIRONMENT` — Runtime label (`development`, `ci`, `container`, `production`)
- `DOCKER_BUILD` — Set to `"true"` only inside Docker builds to enable `output: "standalone"`
- `PORT` — Server port (default `3000`)

---

## Vercel Deployment Instructions (Future Use)

1. Import `prashantkumardeveloper/autoship-devops-platform` into Vercel.
2. Keep the default **Next.js** framework preset (no custom Docker or AWS variables required).
3. Deploy directly from `main`. AWS workflows in `.github/workflows/aws-deploy.yml` remain isolated from Vercel hosting.

---

## Troubleshooting

- **Docker healthcheck fails on Alpine**: Ensure `/api/health` responds with HTTP `200`. AutoShip uses Node 22's built-in `fetch()` instead of `curl` inside Alpine.
- **`aws-deploy.yml` exits early**: All 7 AWS & EC2 GitHub Secrets must be set before dispatching the manual workflow.
- **CI fails on pull requests**: Run `npm run lint && npm run typecheck && npm run test && npm run build` locally before pushing.

---

## Future Improvements

- Optional GitHub REST API integration (read-only public workflow run viewer via PAT/OAuth).
- Terraform / AWS CDK Infrastructure-as-Code templates for provisioning ECR & EC2 automatically.
- Prometheus `/metrics` endpoint and OpenTelemetry tracing integration.

---

## Developer Contact

- **Developer**: Prashant Kumar
- **Email**: [developer.prashant.kumar@gmail.com](mailto:developer.prashant.kumar@gmail.com)
- **Mobile**: [+91 8102985206](tel:+918102985206)
- **GitHub**: [@prashantkumardeveloper](https://github.com/prashantkumardeveloper)

---

## License

This project is licensed under the [MIT License](LICENSE).
