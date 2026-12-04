"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Cloud,
  Container,
  GitBranch,
  Github,
  Home,
  Info,
  LayoutDashboard,
  Mail,
  Menu,
  Phone,
  Rocket,
  ScrollText,
  Workflow,
  X,
} from "lucide-react";
import { BRAND_CONFIG, DEVELOPER_CONFIG } from "@/config/developer";
import { NAV_ITEMS, type NavItem } from "@/config/navigation";
import { Footer } from "@/components/layout/Footer";

const ICONS: Record<NavItem["iconName"], React.ComponentType<{ className?: string }>> = {
  Home,
  LayoutDashboard,
  GitBranch,
  Workflow,
  Container,
  Cloud,
  ScrollText,
  BookOpen,
  Info,
  Mail,
};

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeItem =
    NAV_ITEMS.find((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
    ) ?? NAV_ITEMS[0];

  return (
    <div className="flex min-h-screen bg-grid-pattern">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-68 flex-col border-r border-slate-800/80 bg-slate-950/90 backdrop-blur-xl lg:flex">
        <div className="flex h-16 items-center gap-3 border-b border-slate-800/80 px-5">
          <Link
            href="/"
            className="flex items-center gap-3 focus:outline-none"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 shadow-lg shadow-blue-500/25">
              <Rocket className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="text-sm font-bold tracking-tight text-white">
                {BRAND_CONFIG.name}
              </div>
              <div className="text-[11px] text-blue-300/90">
                {BRAND_CONFIG.tagline}
              </div>
            </div>
          </Link>
        </div>

        <nav
          aria-label="Primary Sidebar Navigation"
          className="flex-1 space-y-1 overflow-y-auto px-3 py-4"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = ICONS[item.iconName];
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "border border-blue-500/35 bg-gradient-to-r from-blue-500/20 to-violet-500/15 text-white shadow-sm"
                    : "border border-transparent text-slate-400 hover:border-slate-800 hover:bg-slate-900/70 hover:text-slate-100"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 transition ${
                      isActive
                        ? "text-blue-400"
                        : "text-slate-500 group-hover:text-blue-300"
                    }`}
                  />
                  <span>{item.label}</span>
                </span>
                {item.badge && (
                  <span className="rounded-full bg-violet-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-violet-300">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-slate-800/80 p-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/75 p-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-white">
                {DEVELOPER_CONFIG.name}
              </span>
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
            </div>
            <p className="mt-0.5 text-[11px] text-slate-400">
              DevOps &amp; Full-Stack Engineer
            </p>
            <div className="mt-2.5 flex items-center gap-2">
              <a
                href={DEVELOPER_CONFIG.mailtoHref}
                aria-label="Email Developer"
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-800/80 text-slate-300 transition hover:border-blue-500/50 hover:text-blue-300"
              >
                <Mail className="h-3.5 w-3.5" />
              </a>
              <a
                href={DEVELOPER_CONFIG.telHref}
                aria-label="Call Developer"
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-800/80 text-slate-300 transition hover:border-violet-500/50 hover:text-violet-300"
              >
                <Phone className="h-3.5 w-3.5" />
              </a>
              <a
                href={DEVELOPER_CONFIG.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Repository"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/80 px-2 py-1 text-[11px] font-medium text-slate-200 transition hover:border-blue-500/50 hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                <span>Repository</span>
              </a>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />
          <aside className="fixed inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col border-r border-slate-800 bg-slate-950 p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-violet-600">
                  <Rocket className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">
                    {BRAND_CONFIG.name}
                  </div>
                  <div className="text-[11px] text-blue-300">
                    {BRAND_CONFIG.tagline}
                  </div>
                </div>
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg border border-slate-800 p-1.5 text-slate-300 hover:bg-slate-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav
              aria-label="Mobile Navigation"
              className="mt-4 flex-1 space-y-1 overflow-y-auto"
            >
              {NAV_ITEMS.map((item) => {
                const Icon = ICONS[item.iconName];
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium ${
                      isActive
                        ? "border border-blue-500/35 bg-blue-500/15 text-white"
                        : "text-slate-300 hover:bg-slate-900"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-blue-400" />
                      <span>{item.label}</span>
                    </span>
                  </Link>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-68">
        <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/75 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                aria-label="Open navigation menu"
                onClick={() => setMobileMenuOpen(true)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-200 hover:border-blue-500/40 lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="truncate text-sm font-semibold text-white sm:text-base">
                    {activeItem.label}
                  </h1>
                  <span className="hidden rounded-full border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 text-[11px] font-medium text-blue-300 sm:inline-flex">
                    Vercel-Ready
                  </span>
                </div>
                <p className="hidden truncate text-xs text-slate-400 sm:block">
                  {activeItem.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/dashboard"
                className="hidden rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-blue-500/40 hover:text-white sm:inline-flex"
              >
                Dashboard
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:from-blue-500 hover:to-violet-500"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Contact</span>
              </Link>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full min-w-0 max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {children}
        </main>

        <Footer />
      </div>
    </div>
  );
}
