"use client";

import { useEffect, useState } from "react";

const loaderSteps = [
  "Hashing identifiers",
  "Querying breach intelligence",
  "Scoring privacy exposure",
  "Building your report",
];

export function ScanLoader() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStep((current) => (current + 1) % loaderSteps.length);
    }, 1200);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="surface-card relative overflow-hidden p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(96,165,250,0.22),transparent_55%)]" />
      <div className="relative flex flex-col items-center text-center">
        <div className="radar-loader mb-6">
          <span className="radar-loader__pulse" />
          <span className="radar-loader__pulse radar-loader__pulse--delayed" />
          <span className="radar-loader__core" />
        </div>
        <p className="text-xs uppercase tracking-[0.32em] text-[color:var(--muted)]">
          Secure scan in progress
        </p>
        <h3 className="mt-3 text-2xl font-semibold text-[color:var(--foreground)]">
          {loaderSteps[step]}
        </h3>
        <p className="mt-3 max-w-md text-sm leading-7 text-[color:var(--muted)]">
          Your identifiers are processed server-side and never saved in raw form
          to the report.
        </p>
      </div>
    </div>
  );
}
