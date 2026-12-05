import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalDraftNotice } from '@/components/LegalDraftNotice';
import { shopConfig } from '@/lib/shop-config';

export const metadata: Metadata = { title: 'Conditions générales de vente', alternates: { canonical: '/cgv' } };

export default function TermsPage() {
  const { seller } = shopConfig;
  return (
    <div className="container container--narrow page prose">
      <header className="page-header text-center">
        <h1>Conditions générales de vente</h1>
        <p className="muted">Version du [À COMPLÉTER : date]</p>
      </header>
      <LegalDraftNotice />

      <h2>1. Vendeur</h2>
      <p>
        {seller.legalName}, {seller.legalForm}, {seller.address}, {seller.registration}, TVA {seller.vatNumber}. Contact :{' '}
        {seller.email}.
      </p>

      <h2>2. Champ d’application</h2>
      <p>Les présentes CGV s’appliquent aux ventes conclues sur ce site avec des consommateurs. Elles sont acceptées avant chaque commande.</p>

      <h2>3. Produits</h2>
      <p>Les caractéristiques essentielles (composition, contenance, précautions) figurent sur chaque fiche produit. Les packs incluent des contenus numériques (PDF) envoyés par e-mail.</p>

      <h2>4. Prix</h2>
      <p>Les prix sont indiqués en euros, toutes taxes comprises. Les frais de livraison sont indiqués avant la validation de la commande. [À CONFIRMER : régime de TVA, ventes hors France / OSS]</p>

      <h2>5. Commande</h2>
      <p>Le client sélectionne ses produits, vérifie son panier, accepte les CGV puis valide le paiement sur la page sécurisée. Un récapitulatif permet de corriger les erreurs avant validation. La commande est confirmée par e-mail.</p>

      <h2>6. Paiement</h2>
      <p>Paiement en ligne via le prestataire Stripe. Le vendeur n’a jamais accès aux données bancaires. La commande est traitée après confirmation du paiement par le prestataire.</p>

      <h2>7. Livraison</h2>
      <p>Voir la page <Link href="/livraison-retours">Livraison &amp; retours</Link>. En cas de retard supérieur à [À COMPLÉTER] jours, le client peut résoudre le contrat dans les conditions légales.</p>

      <h2>8. Droit de rétractation</h2>
      <p>14 jours à compter de la réception, sauf exceptions légales (produits descellés pour raisons d’hygiène, contenus numériques fournis avec renonciation expresse). Détails et formulaire : <Link href="/livraison-retours">Livraison &amp; retours</Link>.</p>

      <h2>9. Garanties légales</h2>
      <p>
        Le vendeur est tenu de la garantie légale de conformité (articles L217-3 et suivants du Code de la consommation,
        2 ans à compter de la délivrance) et de la garantie des vices cachés (articles 1641 et suivants du Code civil).
        [À COMPLÉTER : reproduction des articles et encadré d’information obligatoire]
      </p>

      <h2>10. Garantie commerciale « Résultat ou Remboursé »</h2>
      <p>Voir les <Link href="/garantie">conditions de la garantie</Link>. Elle s’ajoute aux garanties légales.</p>

      <h2>11. Abonnement Scalp Club™</h2>
      <p>[À COMPLÉTER avant l’ouverture de l’abonnement : périodicité, prix, reconduction, résiliation en ligne, information préalable.]</p>

      <h2>12. Réclamations et médiation</h2>
      <p>Réclamations : {seller.email}. En cas de litige non résolu, le client peut recourir gratuitement au médiateur de la consommation : {seller.mediator}.</p>

      <h2>13. Données personnelles</h2>
      <p>Voir la <Link href="/confidentialite">politique de confidentialité</Link>.</p>

      <h2>14. Droit applicable</h2>
      <p>Droit français. Le consommateur conserve la protection des dispositions impératives de son pays de résidence.</p>
    </div>
  );
}
