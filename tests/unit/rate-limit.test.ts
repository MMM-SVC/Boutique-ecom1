import { beforeEach, describe, expect, it } from 'vitest';
import { rateLimit, resetRateLimits } from '@/lib/rate-limit';

describe('rateLimit', () => {
  beforeEach(() => resetRateLimits());

  it('bloque au-delà de la limite puis libère après la fenêtre', () => {
    const now = 1_000_000;
    for (let i = 0; i < 3; i++) expect(rateLimit('ip', 3, 60_000, now)).toBe(true);
    expect(rateLimit('ip', 3, 60_000, now)).toBe(false);
    expect(rateLimit('autre-ip', 3, 60_000, now)).toBe(true);
    expect(rateLimit('ip', 3, 60_000, now + 60_001)).toBe(true);
  });
});
