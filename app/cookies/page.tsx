import type { Metadata } from 'next';
import { ManageCookiesButton } from '@/components/CookieConsent';
import { LegalDraftNotice } from '@/components/LegalDraftNotice';

export const metadata: Metadata = { title: 'Politique cookies', alternates: { canonical: '/cookies' } };

export default function CookiesPage() {
  return (
    <div className="container container--narrow page prose">
      <header className="page-header text-center">
        <h1>Politique cookies</h1>
      </header>
      <LegalDraftNotice />
      <p>Ce site n’utilise aujourd’hui aucun cookie publicitaire ni outil de mesure d’audience. Seuls des éléments strictement nécessaires sont enregistrés dans votre navigateur :</p>
      <table>
        <thead><tr><th>Nom</th><th>Rôle</th><th>Durée</th></tr></thead>
        <tbody>
          <tr><td>mv-cart (stockage local)</td><td>Mémoriser le contenu de votre panier</td><td>Jusqu’à suppression ou commande</td></tr>
          <tr><td>mv-consent (stockage local)</td><td>Mémoriser vos choix en matière de cookies</td><td>6 mois [À CONFIRMER]</td></tr>
          <tr><td>Cookies Stripe (sur la page de paiement)</td><td>Sécurité et prévention de la fraude lors du paiement</td><td>Voir la politique de Stripe</td></tr>
        </tbody>
      </table>
      <p>Si nous ajoutons un jour des outils soumis à consentement, ils ne seront activés qu’après votre accord, et vous pourrez le retirer à tout moment.</p>
      <p><ManageCookiesButton /></p>
    </div>
  );
}
