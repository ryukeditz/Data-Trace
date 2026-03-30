export function HeroRadar() {
  return (
    <div className="signal-stage relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-[color:var(--card)] p-6 shadow-[0_30px_120px_rgba(3,7,18,0.45)]">
      <div className="signal-stage__halo" />
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-5">
          <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.32em] text-[color:var(--muted)]">
            Privacy Intelligence Preview
          </div>
          <div className="surface-card space-y-4 p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[color:var(--muted)]">
                Exposure status
              </span>
              <span className="rounded-full bg-rose-500/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-rose-200">
                Medium risk
              </span>
            </div>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-5xl font-semibold tracking-tight text-[color:var(--foreground)]">
                  72
                </p>
                <p className="mt-2 text-sm text-[color:var(--muted)]">
                  Privacy score after 2 confirmed exposures
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-black/20 px-4 py-3 text-right">
                <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">
                  Password leak
                </p>
                <p className="mt-2 text-lg font-semibold text-[color:var(--foreground)]">
                  Detected
                </p>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <div className="flex items-center justify-between text-sm text-[color:var(--muted)]">
              <span>Upcoming modules</span>
              <span>3 queued</span>
            </div>
            <div className="mt-4 space-y-3">
              {[
                "Google account exposure scan",
                "Social media footprint scan",
                "Data broker presence detection",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  <span className="text-sm text-[color:var(--foreground)]">{item}</span>
                  <span className="text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
                    queued
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <div className="radar-visual">
            <div className="radar-visual__ring radar-visual__ring--outer" />
            <div className="radar-visual__ring radar-visual__ring--middle" />
            <div className="radar-visual__ring radar-visual__ring--inner" />
            <div className="radar-visual__sweep" />
            <div className="radar-visual__blip radar-visual__blip--one" />
            <div className="radar-visual__blip radar-visual__blip--two" />
            <div className="radar-visual__blip radar-visual__blip--three" />
            <div className="radar-visual__core" />
          </div>
        </div>
      </div>
    </div>
  );
}
