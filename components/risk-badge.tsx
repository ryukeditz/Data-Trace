import type { RiskLevel } from "@/utils/security/types";

const riskTone = {
  Low: "bg-emerald-500/10 text-emerald-300 ring-emerald-500/30",
  Medium: "bg-amber-500/10 text-amber-200 ring-amber-500/30",
  High: "bg-rose-500/10 text-rose-200 ring-rose-500/30",
} satisfies Record<RiskLevel, string>;

export function RiskBadge({ level }: { level: RiskLevel }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] ring-1 ${riskTone[level]}`}
    >
      {level} risk
    </span>
  );
}
