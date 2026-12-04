import Link from "next/link";
import { Github, Mail, Phone, Rocket } from "lucide-react";
import { BRAND_CONFIG, DEVELOPER_CONFIG } from "@/config/developer";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800/80 bg-slate-950/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Rocket className="h-4 w-4 text-blue-400" />
              <span className="font-semibold text-white">
                {BRAND_CONFIG.name}
              </span>
              <span className="text-xs text-slate-400">
                &mdash; {BRAND_CONFIG.tagline}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {DEVELOPER_CONFIG.footerCredit}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <a
              href={DEVELOPER_CONFIG.mailtoHref}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-slate-300 transition hover:border-blue-500/40 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-blue-400" />
              <span>{DEVELOPER_CONFIG.email}</span>
            </a>
            <a
              href={DEVELOPER_CONFIG.telHref}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-slate-300 transition hover:border-violet-500/40 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-violet-400" />
              <span>{DEVELOPER_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={DEVELOPER_CONFIG.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-slate-300 transition hover:border-blue-500/40 hover:text-white"
            >
              <Github className="h-3.5 w-3.5 text-slate-300" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/70 pt-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/dashboard" className="hover:text-slate-300">
              Dashboard
            </Link>
            <Link href="/pipeline" className="hover:text-slate-300">
              CI/CD Pipeline
            </Link>
            <Link href="/docs" className="hover:text-slate-300">
              Documentation
            </Link>
            <Link href="/about" className="hover:text-slate-300">
              About
            </Link>
            <Link href="/contact" className="hover:text-slate-300">
              Contact &amp; Support
            </Link>
          </div>
          <span>
            Vercel-Compatible Next.js &bull; Independent AWS &amp; Docker CD
          </span>
        </div>
      </div>
    </footer>
  );
}
