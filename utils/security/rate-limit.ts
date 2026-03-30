type RateLimitState = {
  count: number;
  resetAt: number;
};

const WINDOW_MS = 60_000;
const LIMIT = 8;
const store = new Map<string, RateLimitState>();

export function getClientIp(headers: Headers) {
  const forwardedFor = headers.get("x-forwarded-for");

  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "local";
  }

  return headers.get("x-real-ip") ?? "local";
}

export function applyRateLimit(key: string) {
  const now = Date.now();
  const current = store.get(key);

  if (!current || current.resetAt <= now) {
    const nextState = { count: 1, resetAt: now + WINDOW_MS };
    store.set(key, nextState);

    return {
      allowed: true,
      remaining: LIMIT - 1,
      resetAt: nextState.resetAt,
    };
  }

  if (current.count >= LIMIT) {
    return {
      allowed: false,
      remaining: 0,
      resetAt: current.resetAt,
    };
  }

  current.count += 1;
  store.set(key, current);

  return {
    allowed: true,
    remaining: LIMIT - current.count,
    resetAt: current.resetAt,
  };
}
