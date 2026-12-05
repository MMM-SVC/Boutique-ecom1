/**
 * Limiteur de débit en mémoire (fenêtre glissante simple).
 *
 * Suffisant pour une instance unique. Avec plusieurs instances ou en
 * serverless, le remplacer par un stockage partagé (Redis, WAF de
 * l'hébergeur) — voir docs/ARCHITECTURE.md.
 */
const buckets = new Map<string, number[]>();

export function rateLimit(key: string, limit: number, windowMs: number, now = Date.now()): boolean {
  const recent = (buckets.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= limit) {
    buckets.set(key, recent);
    return false;
  }
  recent.push(now);
  buckets.set(key, recent);
  if (buckets.size > 10_000) {
    for (const [bucketKey, times] of buckets) {
      if (times.every((time) => now - time >= windowMs)) buckets.delete(bucketKey);
    }
  }
  return true;
}

export function resetRateLimits() {
  buckets.clear();
}

export function clientIp(headers: Headers): string {
  // En production, ne faire confiance à cet en-tête que s'il est posé par le
  // proxy / l'hébergeur (voir docs/ARCHITECTURE.md).
  return headers.get('x-forwarded-for')?.split(',')[0]?.trim() || headers.get('x-real-ip') || 'unknown';
}
