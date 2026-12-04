"use client";

import { useState } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import { DEVELOPER_CONFIG } from "@/config/developer";

export function SupportFormClient() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("DevOps / CI-CD Consultation");
  const [message, setMessage] = useState("");
  const [copiedSummary, setCopiedSummary] = useState(false);

  const formattedBody = `Hello ${DEVELOPER_CONFIG.name},\n\nSender: ${
    name || "Not specified"
  }\nTopic: ${topic}\n\nMessage:\n${
    message || "I would like to discuss AutoShip / DevOps engineering."
  }`;

  const mailtoUrl = `${DEVELOPER_CONFIG.mailtoHref}?subject=${encodeURIComponent(
    `[AutoShip] ${topic}`
  )}&body=${encodeURIComponent(formattedBody)}`;

  async function handleCopyMessage() {
    await navigator.clipboard.writeText(
      `To: ${DEVELOPER_CONFIG.email}\nSubject: [AutoShip] ${topic}\n\n${formattedBody}`
    );
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 1800);
  }

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg font-bold text-white">
          Compose Support or Inquiry Draft
        </h3>
        <p className="mt-1 text-xs text-slate-400">
          Prepare a pre-formatted email draft to open in your mail client or
          copy directly to your clipboard.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          window.location.href = mailtoUrl;
        }}
        className="mt-5 space-y-4"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="support-name"
              className="block text-xs font-medium text-slate-300"
            >
              Your Name
            </label>
            <input
              id="support-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Morgan"
              className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="support-topic"
              className="block text-xs font-medium text-slate-300"
            >
              Topic
            </label>
            <select
              id="support-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
            >
              <option>DevOps / CI-CD Consultation</option>
              <option>Docker &amp; Container Architecture</option>
              <option>AWS ECR / EC2 Automation</option>
              <option>Hiring / Portfolio Inquiry</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="support-message"
            className="block text-xs font-medium text-slate-300"
          >
            Message
          </label>
          <textarea
            id="support-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share details about your pipeline, question, or opportunity..."
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="inline-flex max-w-full items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-left text-xs font-semibold text-white transition hover:from-blue-500 hover:to-violet-500"
          >
            <Send className="h-3.5 w-3.5 shrink-0" />
            <span className="break-all">Open Email Client ({DEVELOPER_CONFIG.email})</span>
          </button>

          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-blue-500/40"
          >
            {copiedSummary ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300">Draft Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-slate-400" />
                <span>Copy Draft to Clipboard</span>
              </>
            )}
          </button>

          <a
            href={DEVELOPER_CONFIG.telHref}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-xs font-medium text-slate-300 hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 text-violet-400" />
            <span>Or Call {DEVELOPER_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </form>
    </div>
  );
}
