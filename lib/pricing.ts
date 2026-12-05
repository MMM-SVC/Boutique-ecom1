import { getProduct, SLUGS, type Product } from './catalog';
import { shopConfig } from './shop-config';

/**
 * Calcul du panier — fonction pure, partagée entre l'affichage (navigateur)
 * et le serveur. Seul le résultat calculé par le serveur fait foi pour la
 * commande et le paiement.
 */

export type CartLineInput = { slug: string; quantity: number };

export type PricedLine = {
  slug: string;
  name: string;
  unitPriceCents: number;
  quantity: number;
  lineTotalCents: number;
  /** Ligne issue d'une règle promotionnelle (ex. offre duo). */
  promo?: string;
};

export type CartError = { slug: string; reason: 'unknown' | 'unavailable' | 'quantity' };

export type PricedCart = {
  lines: PricedLine[];
  subtotalCents: number;
  /** Économie réalisée grâce aux offres, pour information. */
  savingsCents: number;
  shippingCents: number;
  freeShipping: boolean;
  totalCents: number;
  itemCount: number;
  errors: CartError[];
};

type Config = Pick<
  typeof shopConfig,
  'freeShippingThresholdCents' | 'standardShippingCents' | 'duoDiscountCents' | 'maxQuantityPerLine'
>;

/** Regroupe les lignes d'un même produit et écarte les entrées invalides. */
export function normalizeLines(lines: CartLineInput[], maxQuantity = shopConfig.maxQuantityPerLine) {
  const quantities = new Map<string, number>();
  const errors: CartError[] = [];
  for (const line of lines) {
    if (!Number.isInteger(line.quantity) || line.quantity < 1) {
      errors.push({ slug: line.slug, reason: 'quantity' });
      continue;
    }
    quantities.set(line.slug, (quantities.get(line.slug) ?? 0) + line.quantity);
  }
  for (const [slug, quantity] of quantities) {
    if (quantity > maxQuantity) {
      errors.push({ slug, reason: 'quantity' });
      quantities.delete(slug);
    }
  }
  return { quantities, errors };
}

export function priceCart(
  input: CartLineInput[],
  lookup: (slug: string) => Product | undefined = getProduct,
  config: Config = shopConfig,
): PricedCart {
  const { quantities, errors } = normalizeLines(input, config.maxQuantityPerLine);
  const lines: PricedLine[] = [];
  let savingsCents = 0;
  let packWithFreeShipping = false;

  // Offre duo : chaque brosse achetée à l'unité donne droit à un sérum remisé.
  const duoCount = Math.min(quantities.get(SLUGS.brush) ?? 0, quantities.get(SLUGS.serum) ?? 0);

  for (const [slug, quantity] of quantities) {
    const product = lookup(slug);
    if (!product) {
      errors.push({ slug, reason: 'unknown' });
      continue;
    }
    if (!product.available) {
      errors.push({ slug, reason: 'unavailable' });
      continue;
    }
    if (product.freeShipping) packWithFreeShipping = true;

    let regularQuantity = quantity;
    if (slug === SLUGS.serum && duoCount > 0) {
      const unit = product.priceCents - config.duoDiscountCents;
      lines.push({
        slug,
        name: `${product.shortName} — offre duo avec la brosse`,
        unitPriceCents: unit,
        quantity: duoCount,
        lineTotalCents: unit * duoCount,
        promo: 'duo',
      });
      savingsCents += config.duoDiscountCents * duoCount;
      regularQuantity -= duoCount;
    }
    if (regularQuantity > 0) {
      lines.push({
        slug,
        name: product.shortName,
        unitPriceCents: product.priceCents,
        quantity: regularQuantity,
        lineTotalCents: product.priceCents * regularQuantity,
      });
    }
  }

  const subtotalCents = lines.reduce((sum, line) => sum + line.lineTotalCents, 0);
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  const freeShipping =
    itemCount > 0 && (packWithFreeShipping || subtotalCents >= config.freeShippingThresholdCents);
  const shippingCents = itemCount === 0 || freeShipping ? 0 : config.standardShippingCents;

  return {
    lines,
    subtotalCents,
    savingsCents,
    shippingCents,
    freeShipping,
    totalCents: subtotalCents + shippingCents,
    itemCount,
    errors,
  };
}
