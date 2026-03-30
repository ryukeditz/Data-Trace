import type { Metadata } from "next";
import { Clock3, LifeBuoy, ShieldAlert } from "lucide-react";

import { siteConfig } from "@/utils/site";

export const metadata: Metadata = {
  title: "Contact & Support",
  description:
    "Contact the DataTrace team for support, security disclosures, and product questions.",
};

export default function ContactPage() {
  return (
    <section className="section-shell">
      <div className="container-shell max-w-5xl space-y-8">
        <div className="space-y-4">
          <p className="section-label">Support</p>
          <h1 className="font-display text-5xl font-semibold tracking-tight text-[color:var(--foreground)]">
            Contact the DataTrace team
          </h1>
          <p className="text-base leading-8 text-[color:var(--muted)]">
            Need help with the product, a deployment question, or a responsible
            disclosure? Reach out through the channels below.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <div className="surface-card p-6">
            <LifeBuoy className="h-7 w-7 text-[color:var(--accent)]" />
            <h2 className="mt-4 text-xl font-semibold text-[color:var(--foreground)]">
              Product support
            </h2>
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
              Questions about the dashboard, export flow, or deployment setup.
            </p>
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="mt-4 inline-block text-sm text-[color:var(--accent)]"
            >
              {siteConfig.supportEmail}
            </a>
          </div>
          <div className="surface-card p-6">
            <ShieldAlert className="h-7 w-7 text-[color:var(--accent)]" />
            <h2 className="mt-4 text-xl font-semibold text-[color:var(--foreground)]">
              Security disclosures
            </h2>
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
              Share sensitive findings privately before public disclosure.
            </p>
            <a
              href="mailto:security@datatrace.app"
              className="mt-4 inline-block text-sm text-[color:var(--accent)]"
            >
              security@datatrace.app
            </a>
          </div>
          <div className="surface-card p-6">
            <Clock3 className="h-7 w-7 text-[color:var(--accent)]" />
            <h2 className="mt-4 text-xl font-semibold text-[color:var(--foreground)]">
              Response window
            </h2>
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
              Initial responses are targeted within two business days for support
              and one business day for security issues.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
