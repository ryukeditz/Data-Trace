export function PrivacyScoreCircle({
  score,
  size = "large",
}: {
  score: number;
  size?: "small" | "large";
}) {
  const dimension = size === "large" ? "h-44 w-44" : "h-32 w-32";
  const inner = size === "large" ? "h-34 w-34" : "h-24 w-24";

  return (
    <div
      className={`relative inline-flex ${dimension} items-center justify-center rounded-full border border-white/10 bg-[color:var(--card)]`}
      style={{
        background: `conic-gradient(var(--accent) ${score}%, rgba(148, 163, 184, 0.14) ${score}% 100%)`,
      }}
      aria-label={`Privacy score ${score} out of 100`}
    >
      <div
        className={`absolute ${inner} rounded-full border border-white/10 bg-[color:var(--card)]`}
      />
      <div className="relative z-10 text-center">
        <p className="text-4xl font-semibold tracking-tight text-[color:var(--foreground)]">
          {score}
        </p>
        <p className="mt-1 text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">
          Privacy score
        </p>
      </div>
    </div>
  );
}
