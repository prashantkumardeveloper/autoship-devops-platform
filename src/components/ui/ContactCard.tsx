import { Github, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { DEVELOPER_CONFIG } from "@/config/developer";
import { CopyButton } from "@/components/ui/CopyButton";

interface ContactCardProps {
  compact?: boolean;
}

export function ContactCard({ compact = false }: ContactCardProps) {
  return (
    <div className="glass-card rounded-2xl border border-blue-500/25 p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-lg font-bold text-white shadow-lg shadow-blue-500/20">
            PK
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">
              {DEVELOPER_CONFIG.name}
            </h3>
            <p className="text-sm text-blue-300">{DEVELOPER_CONFIG.role}</p>
            {!compact && (
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
                {DEVELOPER_CONFIG.bio}
              </p>
            )}
          </div>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          Available for DevOps &amp; Full-Stack
        </span>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
          <a
            href={DEVELOPER_CONFIG.mailtoHref}
            className="flex min-w-0 flex-1 items-center gap-3 text-left transition hover:text-blue-300"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400">
              <Mail className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] uppercase tracking-wider text-slate-400">
                Email
              </div>
              <div className="truncate text-sm font-medium text-slate-100">
                {DEVELOPER_CONFIG.email}
              </div>
            </div>
          </a>
          <CopyButton text={DEVELOPER_CONFIG.email} label="Copy" className="shrink-0" />
        </div>

        <div className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
          <a
            href={DEVELOPER_CONFIG.telHref}
            className="flex min-w-0 flex-1 items-center gap-3 text-left transition hover:text-violet-300"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-violet-400">
              <Phone className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] uppercase tracking-wider text-slate-400">
                Mobile
              </div>
              <div className="truncate text-sm font-medium text-slate-100">
                {DEVELOPER_CONFIG.phoneDisplay}
              </div>
            </div>
          </a>
          <CopyButton text={DEVELOPER_CONFIG.phoneDisplay} label="Copy" className="shrink-0" />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5 text-slate-400" />
          <span>{DEVELOPER_CONFIG.location}</span>
          <span>&bull;</span>
          <span>{DEVELOPER_CONFIG.availability}</span>
        </div>
        <a
          href={DEVELOPER_CONFIG.repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1.5 font-medium text-slate-200 transition hover:border-blue-500/40 hover:text-white"
        >
          <Github className="h-3.5 w-3.5" />
          <span>github.com/{DEVELOPER_CONFIG.githubUsername}</span>
        </a>
      </div>
    </div>
  );
}
