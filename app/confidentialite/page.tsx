import type { Metadata } from 'next';
import { LegalDraftNotice } from '@/components/LegalDraftNotice';
import { shopConfig } from '@/lib/shop-config';

export const metadata: Metadata = { title: 'Politique de confidentialité', alternates: { canonical: '/confidentialite' } };

export default function PrivacyPage() {
  const { seller } = shopConfig;
  return (
    <div className="container container--narrow page prose">
      <header className="page-header text-center">
        <h1>Politique de confidentialité</h1>
      </header>
      <LegalDraftNotice />
      <h2>Responsable du traitement</h2>
      <p>{seller.legalName}, {seller.address}. Contact pour vos données : {seller.email}.</p>

      <h2>Données collectées et finalités</h2>
      <table>
        <thead><tr><th>Finalité</th><th>Données</th><th>Base légale</th><th>Durée</th></tr></thead>
        <tbody>
          <tr><td>Traitement et livraison des commandes, SAV</td><td>Nom, e-mail, téléphone, adresse, contenu de la commande</td><td>Exécution du contrat</td><td>Durée de la relation, puis archivage [À CONFIRMER]</td></tr>
          <tr><td>Comptabilité et obligations légales</td><td>Factures, montants, dates</td><td>Obligation légale</td><td>10 ans</td></tr>
          <tr><td>Paiement</td><td>Traité directement par Stripe (nous ne recevons pas les données de carte)</td><td>Exécution du contrat</td><td>Selon Stripe</td></tr>
          <tr><td>Garantie Résultat ou Remboursé</td><td>Photos J1 / J30, échanges e-mail</td><td>Exécution du contrat (garantie commerciale)</td><td>[À COMPLÉTER]</td></tr>
          <tr><td>Réponses aux demandes de contact</td><td>E-mail, message</td><td>Intérêt légitime</td><td>3 ans [À CONFIRMER]</td></tr>
        </tbody>
      </table>

      <h2>Destinataires et sous-traitants</h2>
      <ul>
        <li>Stripe Payments Europe Ltd. (paiement) — <a href="https://stripe.com/fr/privacy" rel="noopener noreferrer">politique de Stripe</a></li>
        <li>[À COMPLÉTER : hébergeur, transporteur, fournisseur/expéditeur, outil d’e-mail]</li>
      </ul>
      <p>Transferts hors Union européenne : [À COMPLÉTER : liste et garanties (clauses contractuelles types, etc.)]</p>

      <h2>Vos droits</h2>
      <p>
        Vous disposez des droits d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité. Écrivez à{' '}
        {seller.email}. Vous pouvez introduire une réclamation auprès de la CNIL (www.cnil.fr).
      </p>

      <h2>Sécurité</h2>
      <p>Connexion chiffrée (HTTPS), paiement externalisé, accès aux données limité aux personnes habilitées.</p>
    </div>
  );
}
