import Link from "next/link";
import {
  ArrowRight,
  DatabaseZap,
  LockKeyhole,
  Radar,
  ShieldCheck,
  Waypoints,
} from "lucide-react";

import { HeroRadar } from "@/components/hero-radar";
import { PrivacyScoreCircle } from "@/components/privacy-score-circle";
import { RiskBadge } from "@/components/risk-badge";
import { StatCard } from "@/components/stat-card";
import { TrustBadge } from "@/components/trust-badge";
import { siteConfig } from "@/utils/site";

export default function HomePage() {
  const howItWorks = [
    {
      title: "Submit your identifiers",
      description:
        "Enter your email and optionally a phone number. DataTrace normalizes the input and keeps raw identifiers out of the generated report.",
    },
    {
      title: "Query breach intelligence",
      description:
        "The platform checks live Have I Been Pwned data when available, then falls back to deterministic demo responses if the provider is offline or not configured.",
    },
    {
      title: "Act on the report",
      description:
        "You get a privacy score, risk level, exposed data classes, and clear recommendations you can turn into action immediately.",
    },
  ];

  return (
    <>
      <section className="section-shell">
        <div className="container-shell grid gap-14 xl:grid-cols-[0.9fr_1.1fr] xl:items-center">
          <div className="space-y-8">
            <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.32em] text-[color:var(--muted)]">
              Privacy-first SaaS website
            </div>
            <div className="space-y-5">
              <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight text-[color:var(--foreground)] sm:text-6xl">
                Find where your personal data may be exposed online.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-[color:var(--muted)]">
                DataTrace turns breach intelligence into a clean, readable privacy
                report so you can see which services may hold your data, how risky
                that exposure looks, and what to do next.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/scan" className="button-primary">
                Scan My Data
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/results" className="button-secondary">
                View dashboard shell
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <TrustBadge
                icon={ShieldCheck}
                label="No raw report storage"
                description="Reports keep hashed identifiers, not your original email."
              />
              <TrustBadge
                icon={DatabaseZap}
                label="Live + fallback scan modes"
                description="HIBP for live results, deterministic mock mode for demos and outages."
              />
              <TrustBadge
                icon={LockKeyhole}
                label="Secure by design"
                description="Server-side API routes, rate limiting, and privacy disclaimers out of the box."
              />
            </div>
          </div>
          <HeroRadar />
        </div>
      </section>

      <section className="pb-8">
        <div className="container-shell grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Live breach source" value="HIBP" tone="accent" />
          <StatCard label="Future modules" value="3 queued" />
          <StatCard label="Stored raw emails" value="0" />
          <StatCard label="API shield" value="8 scans/min" />
        </div>
      </section>

      <section id="how-it-works" className="section-shell">
        <div className="container-shell space-y-10">
          <div className="max-w-3xl space-y-4">
            <p className="section-label">How it works</p>
            <h2 className="font-display text-4xl font-semibold tracking-tight text-[color:var(--foreground)]">
              A privacy workflow that feels more like a clear briefing than a
              security chore.
            </h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {howItWorks.map((step, index) => (
              <div key={step.title} className="surface-card p-6">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[color:var(--accent-soft)] text-lg font-semibold text-[color:var(--accent)]">
                  0{index + 1}
                </span>
                <h3 className="mt-5 text-xl font-semibold text-[color:var(--foreground)]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="intelligence" className="section-shell">
        <div className="container-shell grid gap-8 xl:grid-cols-[0.95fr_1.05fr] xl:items-center">
          <div className="space-y-5">
            <p className="section-label">Intelligence layers</p>
            <h2 className="font-display text-4xl font-semibold tracking-tight text-[color:var(--foreground)]">
              Built for today’s breach intelligence, with room for broader privacy
              discovery next.
            </h2>
            <p className="text-sm leading-7 text-[color:var(--muted)]">
              The MVP ships with breach lookups, risk scoring, recommendations,
              and a dashboard-ready report. Placeholder modules are already
              designed for broader account exposure, social footprint, and data
              broker detection.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {siteConfig.futureModules.map((module) => (
                <div key={module.title} className="surface-card p-5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-semibold text-[color:var(--foreground)]">
                      {module.title}
                    </p>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[color:var(--muted)]">
                      {module.status}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
                    {module.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-[color:var(--muted)]">
                  Dashboard preview
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-[color:var(--foreground)]">
                  The scan output users can actually understand
                </h3>
              </div>
              <RiskBadge level="Medium" />
            </div>
            <div className="mt-8 grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
              <div className="space-y-4">
                <PrivacyScoreCircle score={72} size="small" />
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">
                    Top findings
                  </p>
                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between text-sm text-[color:var(--foreground)]">
                      <span>2 confirmed breach records</span>
                      <span className="text-[color:var(--muted)]">2021 latest</span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-[color:var(--foreground)]">
                      <span>Password data exposed</span>
                      <span className="text-rose-200">Yes</span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-[color:var(--foreground)]">
                      <span>Phone data exposed</span>
                      <span className="text-amber-200">Possible</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  "LinkedIn records may expose profile metadata and phone history.",
                  "Canva account data includes passwords and names.",
                  "Recommended next step: rotate reused credentials and enable MFA.",
                ].map((line) => (
                  <div
                    key={line}
                    className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-[color:var(--foreground)]"
                  >
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr] xl:items-center">
          <div className="space-y-5">
            <p className="section-label">Why it feels trustworthy</p>
            <h2 className="font-display text-4xl font-semibold tracking-tight text-[color:var(--foreground)]">
              DataTrace is opinionated about privacy, not just aesthetics.
            </h2>
            <p className="text-sm leading-7 text-[color:var(--muted)]">
              The website is built to be browser-first, responsive, shareable, and
              honest about its limits. It uses secure environment configuration,
              rate-limited API routes, hashed report identifiers, and clear
              disclaimers about what privacy intelligence can and cannot promise.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="surface-card p-6">
              <Radar className="h-8 w-8 text-[color:var(--accent)]" />
              <h3 className="mt-5 text-xl font-semibold text-[color:var(--foreground)]">
                Browser-based by design
              </h3>
              <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
                No desktop install, no extension requirement, and no mobile-only
                compromises. Users can visit, scan, and share the website directly.
              </p>
            </div>
            <div className="surface-card p-6">
              <Waypoints className="h-8 w-8 text-[color:var(--accent)]" />
              <h3 className="mt-5 text-xl font-semibold text-[color:var(--foreground)]">
                Built for expansion
              </h3>
              <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
                The current MVP already reserves space for richer account scans,
                social signals, and broker detection in future releases.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="section-shell">
        <div className="container-shell grid gap-8 xl:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-4">
            <p className="section-label">FAQ</p>
            <h2 className="font-display text-4xl font-semibold tracking-tight text-[color:var(--foreground)]">
              Straight answers for a privacy product.
            </h2>
          </div>
          <div className="space-y-4">
            {siteConfig.faq.map((item) => (
              <details key={item.question} className="surface-card group p-6">
                <summary className="cursor-pointer list-none text-lg font-semibold text-[color:var(--foreground)]">
                  {item.question}
                </summary>
                <p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="container-shell">
          <div className="surface-card relative overflow-hidden p-8 sm:p-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(96,165,250,0.22),transparent_50%)]" />
            <div className="relative grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div className="space-y-4">
                <p className="section-label">Ready to check your privacy trail?</p>
                <h2 className="font-display text-4xl font-semibold tracking-tight text-[color:var(--foreground)]">
                  Run a scan, get a report, and start hardening the services that
                  matter most.
                </h2>
              </div>
              <Link href="/scan" className="button-primary">
                Launch scan
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
