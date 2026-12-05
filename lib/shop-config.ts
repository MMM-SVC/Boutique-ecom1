/**
 * Paramètres commerciaux et identité du vendeur.
 *
 * Tout ce qui est entre crochets « [À COMPLÉTER …] » doit être renseigné avant
 * la mise en ligne (voir docs/A-CONFIRMER.md). Ces valeurs alimentent les
 * pages légales et le pied de page.
 */
export const shopConfig = {
  brand: 'Maison Valène',
  brandTagline: 'Paris',
  currency: 'eur',
  locale: 'fr-FR',

  /** Livraison offerte dès ce sous-total (centimes), ou avec un pack. À CONFIRMER. */
  freeShippingThresholdCents: 4990,
  /** Frais de livraison standard sous le seuil (centimes). À CONFIRMER. */
  standardShippingCents: 490,
  shippingLabel: 'Livraison standard suivie',
  /** Délai d'expédition annoncé (offre : « expédition depuis l'Europe en 48 h »). */
  shippingDelay: 'Expédition sous 48 h depuis l’Europe',
  /** Pays de livraison acceptés au paiement (codes ISO). À CONFIRMER. */
  shippingCountries: ['FR', 'BE', 'LU', 'MC', 'DE', 'ES', 'IT', 'NL', 'PT', 'AT', 'IE'] as const,

  /** Offre duo : sérum à 24,90 € au lieu de 29,90 € avec la brosse. */
  duoDiscountCents: 500,
  maxQuantityPerLine: 10,

  /** Garantie commerciale « Résultat ou Remboursé ». */
  guaranteeDays: 30,
  guaranteeDaysExtended: 60,

  seller: {
    legalName: '[À COMPLÉTER : raison sociale]',
    legalForm: '[À COMPLÉTER : forme juridique et capital social]',
    address: '[À COMPLÉTER : adresse du siège]',
    registration: '[À COMPLÉTER : RCS / SIREN]',
    vatNumber: '[À COMPLÉTER : n° de TVA intracommunautaire]',
    publicationDirector: '[À COMPLÉTER : directeur de la publication]',
    email: '[À COMPLÉTER : contact@votre-domaine.fr]',
    phone: '[À COMPLÉTER : téléphone (facultatif)]',
    host: '[À COMPLÉTER : hébergeur — nom, adresse, téléphone]',
    mediator: '[À COMPLÉTER : médiateur de la consommation — nom, site web, adresse]',
  },

  social: {
    instagram: '',
    tiktok: '',
  },

  /** Version de la politique cookies : la changer redemande le consentement. */
  consentVersion: '2026-12-05',
} as const;

export type ShopConfig = typeof shopConfig;
