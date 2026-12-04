import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import { DocsClient } from "@/components/docs/DocsClient";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Installation, configuration, Docker, GitHub Actions, AWS setup, and troubleshooting documentation for AutoShip.",
};

function readEnvExample(): string {
  try {
    const filePath = path.join(process.cwd(), ".env.example");
    if (fs.existsSync(filePath)) {
      return fs.readFileSync(filePath, "utf8");
    }
  } catch {
    // Fallback below
  }
  return `NEXT_PUBLIC_APP_NAME=AutoShip\nNEXT_PUBLIC_APP_URL=http://localhost:3000\nNEXT_PUBLIC_ENVIRONMENT=development`;
}

export default function DocsPage() {
  return <DocsClient envExample={readEnvExample()} />;
}
