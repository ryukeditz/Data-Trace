import Link from "next/link";

import { siteConfig } from "@/utils/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-white/10 py-10">
      <div className="container-shell grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          <p className="font-display text-2xl font-semibold text-[color:var(--foreground)]">
            DataTrace
          </p>
          <p className="max-w-2xl text-sm leading-7 text-[color:var(--muted)]">
            Privacy intelligence for people who want a clearer view of where
            their data may be exposed online. Results are directional, not a
            guarantee of total discovery.
          </p>
          <p className="text-sm text-[color:var(--muted)]">
            Support:{" "}
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="text-[color:var(--accent)]"
            >
              {siteConfig.supportEmail}
            </a>
          </p>
        </div>

        <div className="grid gap-3 text-sm text-[color:var(--muted)] sm:grid-cols-2">
          <Link href="/scan">Scan</Link>
          <Link href="/results">Results</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/#faq">FAQ</Link>
        </div>
      </div>
    </footer>
  );
}
