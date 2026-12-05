import { shopConfig } from '@/lib/shop-config';

/** Logo texte en attendant le fichier logo officiel (voir docs/A-CONFIRMER.md). */
export function Wordmark() {
  return (
    <span className="wordmark">
      <span className="wordmark__monogram" aria-hidden="true">MV</span>
      <span className="wordmark__name">{shopConfig.brand}</span>
      <span className="wordmark__tagline">{shopConfig.brandTagline}</span>
    </span>
  );
}
