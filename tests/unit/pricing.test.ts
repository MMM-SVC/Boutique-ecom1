import { describe, expect, it } from 'vitest';
import { getProduct, SLUGS } from '@/lib/catalog';
import { priceCart } from '@/lib/pricing';

describe('priceCart', () => {
  it('calcule un panier simple avec frais de livraison', () => {
    const cart = priceCart([{ slug: SLUGS.brush, quantity: 1 }]);
    expect(cart.subtotalCents).toBe(1990);
    expect(cart.shippingCents).toBe(490);
    expect(cart.totalCents).toBe(2480);
    expect(cart.errors).toEqual([]);
  });

  it('offre la livraison avec un pack, quel que soit le montant', () => {
    const cart = priceCart([{ slug: SLUGS.reset, quantity: 1 }]);
    expect(cart.freeShipping).toBe(true);
    expect(cart.totalCents).toBe(4990);
  });

  it('offre la livraison dès le seuil de 49,90 €', () => {
    const cart = priceCart([{ slug: SLUGS.serum, quantity: 1 }, { slug: SLUGS.oil, quantity: 1 }]);
    expect(cart.subtotalCents).toBe(5980);
    expect(cart.shippingCents).toBe(0);
  });

  it('applique l’offre duo : sérum à 24,90 € avec la brosse', () => {
    const cart = priceCart([{ slug: SLUGS.brush, quantity: 1 }, { slug: SLUGS.serum, quantity: 2 }]);
    const serumLines = cart.lines.filter((line) => line.slug === SLUGS.serum);
    expect(serumLines).toHaveLength(2);
    expect(serumLines.find((line) => line.promo === 'duo')).toMatchObject({ unitPriceCents: 2490, quantity: 1 });
    expect(serumLines.find((line) => !line.promo)).toMatchObject({ unitPriceCents: 2990, quantity: 1 });
    expect(cart.savingsCents).toBe(500);
    expect(cart.subtotalCents).toBe(1990 + 2490 + 2990);
  });

  it('limite l’offre duo au nombre de brosses', () => {
    const cart = priceCart([{ slug: SLUGS.brush, quantity: 2 }, { slug: SLUGS.serum, quantity: 1 }]);
    expect(cart.savingsCents).toBe(500);
  });

  it('regroupe les lignes en double', () => {
    const cart = priceCart([{ slug: SLUGS.oil, quantity: 1 }, { slug: SLUGS.oil, quantity: 2 }]);
    expect(cart.lines).toEqual([expect.objectContaining({ slug: SLUGS.oil, quantity: 3 })]);
  });

  it('refuse un produit inconnu ou indisponible', () => {
    const cart = priceCart([{ slug: 'inconnu', quantity: 1 }, { slug: SLUGS.club, quantity: 1 }]);
    expect(cart.errors).toEqual(
      expect.arrayContaining([
        { slug: 'inconnu', reason: 'unknown' },
        { slug: SLUGS.club, reason: 'unavailable' },
      ]),
    );
    expect(cart.lines).toHaveLength(0);
    expect(cart.totalCents).toBe(0);
  });

  it('refuse les quantités invalides ou excessives', () => {
    const cart = priceCart([
      { slug: SLUGS.brush, quantity: 0 },
      { slug: SLUGS.serum, quantity: 1.5 },
      { slug: SLUGS.oil, quantity: 11 },
    ]);
    expect(cart.errors).toHaveLength(3);
    expect(cart.lines).toHaveLength(0);
  });

  it('un panier vide ne coûte rien', () => {
    expect(priceCart([])).toMatchObject({ totalCents: 0, shippingCents: 0, itemCount: 0 });
  });

  it('les prix du catalogue correspondent à la grille tarifaire', () => {
    expect(getProduct(SLUGS.brush)?.priceCents).toBe(1990);
    expect(getProduct(SLUGS.serum)?.priceCents).toBe(2990);
    expect(getProduct(SLUGS.oil)?.priceCents).toBe(2990);
    expect(getProduct(SLUGS.reset)?.priceCents).toBe(4990);
    expect(getProduct(SLUGS.transformation)?.priceCents).toBe(7990);
  });
});
