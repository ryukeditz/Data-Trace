export function StatCard({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: string;
  tone?: "default" | "accent";
}) {
  return (
    <div
      className={`surface-card p-5 ${
        tone === "accent"
          ? "border-[color:var(--accent)]/30 bg-[color:var(--accent-soft)]"
          : ""
      }`}
    >
      <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">
        {label}
      </p>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-[color:var(--foreground)]">
        {value}
      </p>
    </div>
  );
}
