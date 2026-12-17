// Sliding-window in-memory rate limiter for /api/contact (ADR-0003).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_TRACKED_KEYS = 2000;

const requestBuckets = new Map<string, number[]>();

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

export function checkRateLimit(key: string, now = Date.now()): RateLimitResult {
  if (requestBuckets.size > MAX_TRACKED_KEYS) {
    const cutoff = now - WINDOW_MS;
    for (const [bucketKey, timestamps] of requestBuckets.entries()) {
      const fresh = timestamps.filter((t) => t > cutoff);
      if (fresh.length === 0) {
        requestBuckets.delete(bucketKey);
      } else {
        requestBuckets.set(bucketKey, fresh);
      }
    }
  }

  const cutoff = now - WINDOW_MS;
  const existing = (requestBuckets.get(key) ?? []).filter((t) => t > cutoff);

  if (existing.length >= MAX_REQUESTS) {
    const oldest = existing[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + WINDOW_MS - now) / 1000));
    requestBuckets.set(key, existing);
    return { allowed: false, retryAfterSeconds };
  }

  existing.push(now);
  requestBuckets.set(key, existing);
  return { allowed: true, retryAfterSeconds: 0 };
}
