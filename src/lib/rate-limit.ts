/**
 * A minimal in-memory fixed-window rate limiter for public POST routes (§8).
 * Scope is one server instance — fine for a single self-hosted container; a
 * multi-instance deploy would move this to Redis. Not a security boundary on
 * its own, just abuse friction on top of the honeypot and validation.
 */
const hits = new Map<string, { count: number; resetAt: number }>()

export function rateLimit(
  key: string,
  { limit = 5, windowMs = 60_000 }: { limit?: number; windowMs?: number } = {},
): { ok: boolean; retryAfterSec: number } {
  const now = Date.now()
  const entry = hits.get(key)

  if (!entry || now > entry.resetAt) {
    hits.set(key, { count: 1, resetAt: now + windowMs })
    return { ok: true, retryAfterSec: 0 }
  }

  if (entry.count >= limit) {
    return { ok: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) }
  }

  entry.count += 1
  return { ok: true, retryAfterSec: 0 }
}
