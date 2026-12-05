import Link from 'next/link';
import { CartLink } from './CartLink';
import { Icon } from './Icon';
import { Wordmark } from './Wordmark';

export const NAV_LINKS = [
  { href: '/boutique', label: 'Boutique' },
  { href: '/#methode', label: 'La Méthode E.S.N™' },
  { href: '/#offres', label: 'Nos offres' },
  { href: '/garantie', label: 'Garantie' },
  { href: '/faq', label: 'FAQ' },
];

export function Header() {
  return (
    <div className="site-header">
      <p className="announcement">
        <Link href="/produits/reset-30-jours">Livraison offerte dès le Reset 30 Jours™ · Garantie Résultat ou Remboursé</Link>
      </p>
      <header className="header container">
        <details className="menu-drawer">
          <summary className="header__icon" aria-label="Ouvrir le menu">
            <Icon name="menu" className="menu-drawer__open" />
            <Icon name="close" className="menu-drawer__close" />
          </summary>
          <nav className="menu-drawer__panel" aria-label="Menu principal">
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </nav>
        </details>

        <Link href="/" className="header__logo" aria-label="Maison Valène Paris — accueil">
          <Wordmark />
        </Link>

        <nav className="header__nav" aria-label="Menu principal">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__icons">
          <Link href="/boutique" className="header__icon" aria-label="Rechercher un produit">
            <Icon name="search" />
          </Link>
          <CartLink />
        </div>
      </header>
    </div>
  );
}
