import type { Metadata } from "next";
import { Lock, ShieldCheck, Sparkles } from "lucide-react";

import { ScanForm } from "@/components/scan-form";

export const metadata: Metadata = {
  title: "Scan My Data",
  description:
    "Run a DataTrace privacy scan to see where your personal data may be exposed and what to do next.",
};

export default function ScanPage() {
  return (
    <section className="section-shell">
      <div className="container-shell grid gap-8 xl:grid-cols-[0.85fr_1.15fr] xl:items-start">
        <div className="space-y-6">
          <p className="section-label">Scan flow</p>
          <h1 className="font-display text-5xl font-semibold tracking-tight text-[color:var(--foreground)]">
            Start a privacy intelligence scan.
          </h1>
          <p className="text-base leading-8 text-[color:var(--muted)]">
            This page is optimized for a fast, trustworthy workflow: enter your
            email, optionally add a phone number, and let DataTrace translate
            breach intelligence into a clearer picture of your privacy risk.
          </p>
          <div className="grid gap-4">
            {[
              {
                icon: Lock,
                title: "Hashed internal handling",
                description:
                  "Identifiers are hashed before they are used for report storage and internal tracking.",
              },
              {
                icon: ShieldCheck,
                title: "Rate-limited API routes",
                description:
                  "The scan endpoint includes rate limiting and a placeholder bot-protection step for production hardening.",
              },
              {
                icon: Sparkles,
                title: "Polished results dashboard",
                description:
                  "Your next screen includes risk badges, a privacy score, exposed data classes, and a PDF export action.",
              },
            ].map((item) => (
              <div key={item.title} className="surface-card p-5">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[color:var(--accent-soft)] text-[color:var(--accent)]">
                  <item.icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-semibold text-[color:var(--foreground)]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-7 text-[color:var(--muted)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <ScanForm />
      </div>
    </section>
  );
}
