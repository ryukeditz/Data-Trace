import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Review the terms, limitations, and intended use guidelines for the DataTrace website.",
};

export default function TermsPage() {
  return (
    <section className="section-shell">
      <div className="container-shell max-w-4xl space-y-8">
        <div className="space-y-4">
          <p className="section-label">Terms of use</p>
          <h1 className="font-display text-5xl font-semibold tracking-tight text-[color:var(--foreground)]">
            Terms for using DataTrace
          </h1>
          <p className="text-base leading-8 text-[color:var(--muted)]">
            These terms explain how the DataTrace MVP should be used and what it
            does not promise.
          </p>
        </div>

        <div className="surface-card space-y-6 p-8">
          <div>
            <h2 className="text-2xl font-semibold text-[color:var(--foreground)]">
              Informational use
            </h2>
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
              DataTrace is an informational privacy intelligence product. It helps
              users interpret breach exposure signals and prioritize next steps,
              but it does not replace legal, compliance, or incident-response
              advice.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-[color:var(--foreground)]">
              Availability and fallback mode
            </h2>
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
              The website may use mock fallback data when live breach providers are
              not available. Demo-mode results are labeled clearly and should not
              be treated as live breach verification.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-[color:var(--foreground)]">
              No guarantee of total discovery
            </h2>
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
              DataTrace does not guarantee that every service, broker, or exposed
              dataset connected to an identifier will be discovered. Any risk score
              or badge is directional rather than absolute.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-[color:var(--foreground)]">
              Acceptable use
            </h2>
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
              Only scan identifiers that you control or are authorized to assess.
              Do not use the product for harassment, stalking, or unauthorized
              surveillance of third parties.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
