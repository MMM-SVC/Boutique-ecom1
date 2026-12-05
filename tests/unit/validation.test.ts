import { describe, expect, it } from 'vitest';
import { checkoutRequestSchema } from '@/lib/validation';

describe('checkoutRequestSchema', () => {
  const valid = { items: [{ slug: 'reset-30-jours', quantity: 1 }], acceptTerms: true };

  it('accepte une requête valide', () => {
    expect(checkoutRequestSchema.safeParse(valid).success).toBe(true);
  });

  it('refuse un prix envoyé par le navigateur', () => {
    const tampered = { items: [{ slug: 'reset-30-jours', quantity: 1, priceCents: 1 }], acceptTerms: true };
    expect(checkoutRequestSchema.safeParse(tampered).success).toBe(false);
    expect(checkoutRequestSchema.safeParse({ ...valid, totalCents: 1 }).success).toBe(false);
  });

  it('exige l’acceptation des CGV', () => {
    expect(checkoutRequestSchema.safeParse({ ...valid, acceptTerms: false }).success).toBe(false);
    expect(checkoutRequestSchema.safeParse({ items: valid.items }).success).toBe(false);
  });

  it('refuse les identifiants et quantités suspects', () => {
    for (const item of [
      { slug: '../etc/passwd', quantity: 1 },
      { slug: '<script>', quantity: 1 },
      { slug: 'reset-30-jours', quantity: 0 },
      { slug: 'reset-30-jours', quantity: 999 },
      { slug: 'reset-30-jours', quantity: '1' },
    ]) {
      expect(checkoutRequestSchema.safeParse({ items: [item], acceptTerms: true }).success).toBe(false);
    }
  });

  it('refuse un panier vide ou trop long', () => {
    expect(checkoutRequestSchema.safeParse({ items: [], acceptTerms: true }).success).toBe(false);
    const many = Array.from({ length: 21 }, () => ({ slug: 'reset-30-jours', quantity: 1 }));
    expect(checkoutRequestSchema.safeParse({ items: many, acceptTerms: true }).success).toBe(false);
  });
});
