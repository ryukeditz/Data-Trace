import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read how DataTrace handles identifiers, fallback scan data, and privacy-oriented product safeguards.",
};

export default function PrivacyPage() {
  return (
    <section className="section-shell">
      <div className="container-shell max-w-4xl space-y-8">
        <div className="space-y-4">
          <p className="section-label">Privacy policy</p>
          <h1 className="font-display text-5xl font-semibold tracking-tight text-[color:var(--foreground)]">
            DataTrace privacy commitments
          </h1>
          <p className="text-base leading-8 text-[color:var(--muted)]">
            DataTrace is designed to minimize retained sensitive information. Raw
            identifiers are used only for the active scan request and are not
            stored in generated reports.
          </p>
        </div>

        <div className="surface-card space-y-6 p-8">
          <div>
            <h2 className="text-2xl font-semibold text-[color:var(--foreground)]">
              What we process
            </h2>
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
              The scan flow processes an email address and an optional phone
              number. Report data keeps a masked email and hashed identifiers so
              the dashboard can be rendered without persisting raw contact details.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-[color:var(--foreground)]">
              External breach intelligence
            </h2>
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
              When a live Have I Been Pwned API key is configured, the server sends
              the email address over HTTPS because that provider requires a direct
              email lookup and does not support hashed identifiers for account
              breach searches.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-[color:var(--foreground)]">
              Storage and retention
            </h2>
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
              The MVP stores the latest report in the browser session so users can
              move from the scan page to the dashboard without creating an account.
              Closing the session or clearing the report removes that local copy.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-[color:var(--foreground)]">
              Product limitation
            </h2>
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
              DataTrace does not guarantee complete discovery of every place your
              data exists online. It is a privacy intelligence tool, not a legal
              certification, monitoring contract, or promise of full internet
              coverage.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
