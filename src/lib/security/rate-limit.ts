interface RateWindow {
  timestamps: number[];
  dailyTimestamps: number[];
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  limit: number;
  resetAt: number;
  retryAfterSeconds: number;
  reason?: string;
}

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

// Persist across hot reloads in dev without leaking unbounded memory
const globalForRateLimit = globalThis as unknown as {
  __skillwickRateLimitStore?: Map<string, RateWindow>;
};

const store =
  globalForRateLimit.__skillwickRateLimitStore ??
  (globalForRateLimit.__skillwickRateLimitStore = new Map<string, RateWindow>());

function parsePositiveInt(raw: string | undefined, fallback: number): number {
  if (!raw) return fallback;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export function checkRateLimit(identifier: string): RateLimitResult {
  const now = Date.now();
  const windowMs = parsePositiveInt(process.env.RATE_LIMIT_WINDOW_MS, 60_000);
  const maxRequests = parsePositiveInt(process.env.RATE_LIMIT_MAX_REQUESTS, 15);
  const dailyMax = parsePositiveInt(process.env.RATE_LIMIT_DAILY_MAX, 120);

  const MAX_STORE_ENTRIES = 5_000;

  // Prune stale buckets occasionally when map grows
  if (store.size > 1000) {
    for (const [key, entry] of store.entries()) {
      const latest = entry.dailyTimestamps[entry.dailyTimestamps.length - 1] ?? 0;
      if (now - latest > ONE_DAY_MS) {
        store.delete(key);
      }
    }
    if (store.size >= MAX_STORE_ENTRIES) {
      const oldestKey = store.keys().next().value;
      if (oldestKey !== undefined) store.delete(oldestKey);
    }
  }

  const current = store.get(identifier) ?? { timestamps: [], dailyTimestamps: [] };
  const recentWindow = current.timestamps.filter((ts) => now - ts < windowMs);
  const recentDaily = current.dailyTimestamps.filter((ts) => now - ts < ONE_DAY_MS);

  if (recentWindow.length >= maxRequests) {
    const oldest = recentWindow[0] ?? now;
    const resetAt = oldest + windowMs;
    const retryAfterSeconds = Math.max(1, Math.ceil((resetAt - now) / 1000));
    store.set(identifier, { timestamps: recentWindow, dailyTimestamps: recentDaily });
    return {
      allowed: false,
      remaining: 0,
      limit: maxRequests,
      resetAt,
      retryAfterSeconds,
      reason: `Rate limit exceeded (${maxRequests} requests per ${Math.round(windowMs / 1000)}s). Please wait ${retryAfterSeconds}s before trying again.`,
    };
  }

  if (recentDaily.length >= dailyMax) {
    const oldestDaily = recentDaily[0] ?? now;
    const resetAt = oldestDaily + ONE_DAY_MS;
    const retryAfterSeconds = Math.max(60, Math.ceil((resetAt - now) / 1000));
    store.set(identifier, { timestamps: recentWindow, dailyTimestamps: recentDaily });
    return {
      allowed: false,
      remaining: 0,
      limit: dailyMax,
      resetAt,
      retryAfterSeconds,
      reason: `Daily usage cap reached (${dailyMax} enhancements/24h) to prevent excessive API usage.`,
    };
  }

  recentWindow.push(now);
  recentDaily.push(now);
  store.set(identifier, { timestamps: recentWindow, dailyTimestamps: recentDaily });

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - recentWindow.length),
    limit: maxRequests,
    resetAt: now + windowMs,
    retryAfterSeconds: 0,
  };
}
