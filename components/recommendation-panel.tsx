import { ArrowUpRight, ShieldCheck } from "lucide-react";

import type { Recommendation } from "@/utils/security/types";

export function RecommendationPanel({
  recommendations,
}: {
  recommendations: Recommendation[];
}) {
  return (
    <div className="surface-card p-6">
      <div className="flex items-center gap-3">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[color:var(--accent-soft)] text-[color:var(--accent)]">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-[color:var(--foreground)]">
            Recommended actions
          </h3>
          <p className="text-sm text-[color:var(--muted)]">
            Turn exposure findings into a concrete cleanup plan.
          </p>
        </div>
      </div>
      <div className="mt-6 space-y-4">
        {recommendations.map((recommendation) => (
          <div
            key={recommendation.title}
            className="rounded-3xl border border-white/10 bg-white/5 p-4"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="text-base font-semibold text-[color:var(--foreground)]">
                {recommendation.title}
              </p>
              <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[color:var(--muted)]">
                {recommendation.priority}
              </span>
            </div>
            <p className="mt-2 text-sm leading-7 text-[color:var(--muted)]">
              {recommendation.description}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-sm text-[color:var(--accent)]">
              Address this item
              <ArrowUpRight className="h-4 w-4" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
