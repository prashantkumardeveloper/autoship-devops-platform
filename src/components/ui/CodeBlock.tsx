import { FileCode2 } from "lucide-react";
import { CopyButton } from "@/components/ui/CopyButton";

interface CodeBlockProps {
  code: string;
  filename: string;
  language?: string;
  maxHeightClass?: string;
}

export function CodeBlock({
  code,
  filename,
  language = "yaml",
  maxHeightClass = "max-h-[420px]",
}: CodeBlockProps) {
  return (
    <div className="min-w-0 w-full max-w-full overflow-hidden rounded-xl border border-slate-800/90 bg-slate-950/90 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 bg-slate-900/80 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2 text-xs text-slate-300">
          <FileCode2 className="h-4 w-4 shrink-0 text-blue-400" />
          <span className="truncate font-mono font-medium text-slate-100">
            {filename}
          </span>
          <span className="shrink-0 rounded bg-slate-800 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-violet-300">
            {language}
          </span>
        </div>
        <CopyButton text={code} label="Copy" className="shrink-0" />
      </div>
      <pre
        className={`w-full max-w-full overflow-x-auto overflow-y-auto p-4 text-xs leading-relaxed text-slate-200 ${maxHeightClass}`}
      >
        <code className="font-mono">{code}</code>
      </pre>
    </div>
  );
}
