import type { Metadata } from "next";
import { DEVELOPER_CONFIG } from "@/config/developer";
import { ContactCard } from "@/components/ui/ContactCard";
import { SupportFormClient } from "@/components/contact/SupportFormClient";

export const metadata: Metadata = {
  title: "Contact & Support",
  description:
    "Contact Prashant Kumar for AutoShip DevOps support, CI/CD architecture, or engineering collaboration.",
};

export default function ContactPage() {
  return (
    <div className="space-y-6">
      <div className="glass-card rounded-2xl p-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
          Direct Developer Contact
        </span>
        <h2 className="mt-1 text-2xl font-bold text-white">
          Contact &amp; Support
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Reach out directly to{" "}
          <strong className="text-white">{DEVELOPER_CONFIG.name}</strong> via
          clickable email or phone below for DevOps architecture questions,
          project feedback, or engineering opportunities.
        </p>
      </div>

      <ContactCard />

      <SupportFormClient />
    </div>
  );
}
