import Link from 'next/link';
import { shopConfig } from '@/lib/shop-config';
import { ManageCookiesButton } from './CookieConsent';
import { Wordmark } from './Wordmark';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Wordmark />
          <p>
            Le Scalp Care System : un rituel en 3 gestes, pensé comme un soin de la peau, pour un cuir chevelu plus
            propre, plus confortable, plus équilibré.
          </p>
        </div>
        <nav aria-label="Boutique">
          <p className="footer__heading">Boutique</p>
          <ul>
            <li><Link href="/produits/reset-30-jours">Reset 30 Jours™</Link></li>
            <li><Link href="/produits/transformation-60-jours">Transformation 60 Jours™</Link></li>
            <li><Link href="/boutique?categorie=soin">Soins</Link></li>
            <li><Link href="/produits/brosse-massante-cuir-chevelu">Brosse E.S.N™</Link></li>
          </ul>
        </nav>
        <nav aria-label="Aide">
          <p className="footer__heading">Aide</p>
          <ul>
            <li><Link href="/faq">FAQ</Link></li>
            <li><Link href="/livraison-retours">Livraison &amp; retours</Link></li>
            <li><Link href="/garantie">Garantie Résultat ou Remboursé</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>
        <nav aria-label="Informations légales">
          <p className="footer__heading">Informations légales</p>
          <ul>
            <li><Link href="/cgv">Conditions générales de vente</Link></li>
            <li><Link href="/mentions-legales">Mentions légales</Link></li>
            <li><Link href="/confidentialite">Politique de confidentialité</Link></li>
            <li><Link href="/cookies">Politique cookies</Link></li>
            <li><ManageCookiesButton /></li>
          </ul>
        </nav>
      </div>
      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} {shopConfig.brand} {shopConfig.brandTagline}. Tous droits réservés.</p>
        <p>Paiement sécurisé par Stripe · Prix TTC en euros</p>
      </div>
    </footer>
  );
}
