import type { Metadata } from "next";
import "./globals.css";
import { BRAND_CONFIG, DEVELOPER_CONFIG } from "@/config/developer";
import { AppShell } from "@/components/layout/AppShell";

export const metadata: Metadata = {
  title: {
    default: `${BRAND_CONFIG.name} — ${BRAND_CONFIG.tagline}`,
    template: `%s | ${BRAND_CONFIG.name}`,
  },
  description: BRAND_CONFIG.description,
  authors: [{ name: DEVELOPER_CONFIG.name, url: DEVELOPER_CONFIG.githubUrl }],
  keywords: [
    "DevOps",
    "CI/CD",
    "GitHub Actions",
    "Docker",
    "AWS EC2",
    "AWS ECR",
    "Next.js",
    "AutoShip",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased selection:bg-blue-500/30 selection:text-blue-100">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
