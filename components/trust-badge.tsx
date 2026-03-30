import type { LucideIcon } from "lucide-react";

export function TrustBadge({
  icon: Icon,
  label,
  description,
}: {
  icon: LucideIcon;
  label: string;
  description: string;
}) {
  return (
    <div className="surface-card flex items-start gap-4 p-4">
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[color:var(--accent-soft)] text-[color:var(--accent)]">
        <Icon className="h-5 w-5" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-semibold text-[color:var(--foreground)]">{label}</p>
        <p className="text-sm text-[color:var(--muted)]">{description}</p>
      </div>
    </div>
  );
}
