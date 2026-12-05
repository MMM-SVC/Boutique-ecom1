const formatter = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });

/** Formate un montant en centimes : 4990 → « 49,90 € ». */
export function formatPrice(cents: number): string {
  return formatter.format(cents / 100);
}
