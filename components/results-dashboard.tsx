"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import {
  AlertTriangle,
  Download,
  ExternalLink,
  Link2,
  RefreshCcw,
} from "lucide-react";

import { ExposureCard } from "@/components/exposure-card";
import { PrivacyScoreCircle } from "@/components/privacy-score-circle";
import { RecommendationPanel } from "@/components/recommendation-panel";
import { RiskBadge } from "@/components/risk-badge";
import { StatCard } from "@/components/stat-card";
import {
  clearReport,
  readReport,
  subscribeToReportStorage,
} from "@/hooks/use-report-storage";
import { exportReportPdf } from "@/utils/export-report";

export function ResultsDashboard() {
  const [copied, setCopied] = useState(false);
  const report = useSyncExternalStore(
    subscribeToReportStorage,
    readReport,
    () => null,
  );

  if (!report) {
    return (
      <div className="surface-card mx-auto max-w-3xl p-8 text-center">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[color:var(--accent-soft)] text-[color:var(--accent)]">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <h1 className="mt-6 text-3xl font-semibold text-[color:var(--foreground)]">
          No report found yet
        </h1>
        <p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">
          Run a fresh scan to generate a privacy report. DataTrace only keeps the
          current report in your browser session to avoid retaining raw personal
          identifiers.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/scan" className="button-primary">
            Start a scan
          </Link>
          <Link href="/" className="button-secondary">
            Back to landing page
          </Link>
        </div>
      </div>
    );
  }

  const summaryStats = [
    { label: "Breaches", value: String(report.breachCount) },
    { label: "Password exposure", value: report.passwordExposed ? "Yes" : "No" },
    { label: "Phone exposure", value: report.phoneExposed ? "Yes" : "No" },
    {
      label: "Data source",
      value: report.source === "hibp" ? "Live HIBP" : "Demo mode",
    },
  ];

  return (
    <div className="grid gap-8">
      <section className="surface-card overflow-hidden p-8">
        <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">
          <div className="max-w-2xl space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs uppercase tracking-[0.32em] text-[color:var(--muted)]">
                Exposure report
              </p>
              <RiskBadge level={report.riskLevel} />
            </div>
            <div>
              <h1 className="text-4xl font-semibold tracking-tight text-[color:var(--foreground)]">
                {report.maskedEmail}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[color:var(--muted)]">
                Scanned on {new Date(report.scannedAt).toLocaleString()} using{" "}
                {report.source === "hibp"
                  ? "live Have I Been Pwned intelligence."
                  : "DataTrace demo-mode fallback intelligence."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => exportReportPdf(report)}
                className="button-primary"
              >
                <Download className="h-4 w-4" />
                Export PDF
              </button>
              <button
                type="button"
                onClick={() => {
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 1500);
                }}
                className="button-secondary"
              >
                <Link2 className="h-4 w-4" />
                {copied ? "Share link coming soon" : "Shareable report link"}
              </button>
              <button
                type="button"
                onClick={() => {
                  clearReport();
                }}
                className="button-secondary"
              >
                <RefreshCcw className="h-4 w-4" />
                Clear report
              </button>
            </div>
          </div>
          <PrivacyScoreCircle score={report.privacyScore} />
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {summaryStats.map((stat, index) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            tone={index === 0 ? "accent" : "default"}
          />
        ))}
      </section>

      <section className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-6">
          <div className="surface-card p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-[color:var(--muted)]">
                  Exposure summary
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-[color:var(--foreground)]">
                  {report.breachCount === 0
                    ? "No confirmed breach matches found"
                    : `${report.breachCount} potential breach matches found`}
                </h2>
              </div>
              <a
                href="https://haveibeenpwned.com/API/v3"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[color:var(--accent)]"
              >
                Source docs
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">
              {report.disclaimer}
            </p>
            <div className="mt-4 space-y-2">
              {report.notes.map((note) => (
                <p key={note} className="text-sm text-[color:var(--muted)]">
                  • {note}
                </p>
              ))}
            </div>
          </div>

          <div className="grid gap-5">
            {report.exposures.length > 0 ? (
              report.exposures.map((exposure) => (
                <ExposureCard key={`${report.reportId}-${exposure.name}`} exposure={exposure} />
              ))
            ) : (
              <div className="surface-card p-6">
                <h3 className="text-xl font-semibold text-[color:var(--foreground)]">
                  Looking clean so far
                </h3>
                <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
                  This scan did not return confirmed breach records for the
                  supplied identifier. Continue monitoring future scans and review
                  upcoming modules for broader service presence discovery.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="grid gap-6">
          <RecommendationPanel recommendations={report.recommendations} />

          <div className="surface-card p-6">
            <p className="text-xs uppercase tracking-[0.32em] text-[color:var(--muted)]">
              Next up
            </p>
            <h3 className="mt-2 text-xl font-semibold text-[color:var(--foreground)]">
              Future intelligence modules
            </h3>
            <div className="mt-5 space-y-4">
              {report.futureSignals.map((module) => (
                <div
                  key={module.title}
                  className="rounded-3xl border border-white/10 bg-white/5 p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-semibold text-[color:var(--foreground)]">
                      {module.title}
                    </p>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[color:var(--muted)]">
                      {module.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-[color:var(--muted)]">
                    {module.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
