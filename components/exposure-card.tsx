import { CalendarDays, Globe2, ShieldAlert } from "lucide-react";

import type { ExposureRecord } from "@/utils/security/types";

export function ExposureCard({ exposure }: { exposure: ExposureRecord }) {
  return (
    <article className="surface-card p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-[color:var(--muted)]">
            Potential data source
          </p>
          <h3 className="mt-2 text-xl font-semibold text-[color:var(--foreground)]">
            {exposure.title}
          </h3>
        </div>
        <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
          {exposure.riskWeight}
        </span>
      </div>

      <div className="mt-5 grid gap-3 text-sm text-[color:var(--muted)] sm:grid-cols-3">
        <div className="flex items-center gap-2">
          <Globe2 className="h-4 w-4 text-[color:var(--accent)]" />
          {exposure.domain}
        </div>
        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-[color:var(--accent)]" />
          {exposure.breachDate}
        </div>
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-[color:var(--accent)]" />
          {exposure.verified ? "Verified dataset" : "Unverified dataset"}
        </div>
      </div>

      <p className="mt-5 text-sm leading-7 text-[color:var(--muted)]">
        {exposure.summary}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {exposure.dataClasses.map((item) => (
          <span
            key={`${exposure.name}-${item}`}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-[color:var(--foreground)]"
          >
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}
