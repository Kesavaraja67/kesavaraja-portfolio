// Sliding-window in-memory rate limiter for /api/contact (ADR-0003).
// Allows up to 3 messages per minute per client IP.
export const RATE_LIMIT_WINDOW_MS = 60 * 1000;
export const RATE_LIMIT_MAX_REQUESTS = 3;
const MAX_TRACKED_KEYS = 2000;

const requestBuckets = new Map<string, number[]>();

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSeconds: number;
}

export function checkRateLimit(key: string, now = Date.now()): RateLimitResult {
  const cutoff = now - RATE_LIMIT_WINDOW_MS;

  if (requestBuckets.size > MAX_TRACKED_KEYS) {
    for (const [bucketKey, timestamps] of requestBuckets.entries()) {
      const fresh = timestamps.filter((t) => t > cutoff);
      if (fresh.length === 0) {
        requestBuckets.delete(bucketKey);
      } else {
        requestBuckets.set(bucketKey, fresh);
      }
    }
  }

  const existing = (requestBuckets.get(key) ?? []).filter((t) => t > cutoff);

  if (existing.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = existing[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    requestBuckets.set(key, existing);
    return {
      allowed: false,
      limit: RATE_LIMIT_MAX_REQUESTS,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  existing.push(now);
  requestBuckets.set(key, existing);
  return {
    allowed: true,
    limit: RATE_LIMIT_MAX_REQUESTS,
    remaining: Math.max(0, RATE_LIMIT_MAX_REQUESTS - existing.length),
    retryAfterSeconds: 0,
  };
}
