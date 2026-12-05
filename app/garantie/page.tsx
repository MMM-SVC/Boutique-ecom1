import type { Metadata } from 'next';
import { LegalDraftNotice } from '@/components/LegalDraftNotice';
import { shopConfig } from '@/lib/shop-config';

export const metadata: Metadata = { title: 'Garantie Résultat ou Remboursé', alternates: { canonical: '/garantie' } };

export default function GuaranteePage() {
  return (
    <div className="container container--narrow page prose">
      <header className="page-header text-center">
        <p className="eyebrow">Notre engagement</p>
        <h1>Garantie « Résultat ou Remboursé »</h1>
      </header>
      <LegalDraftNotice />
      <p>
        Suis le programme pendant {shopConfig.guaranteeDays} jours. Si tu ne constates aucune amélioration du confort et de
        la propreté de ton cuir chevelu, nous te remboursons intégralement, même si le flacon est vide.
      </p>
      <h2>Conditions</h2>
      <ul>
        <li>Offre concernée : Reset 30 Jours™ ({shopConfig.guaranteeDays} jours) et Transformation 60 Jours™ ({shopConfig.guaranteeDaysExtended} jours). [À CONFIRMER : la Brosse seule et les produits à l’unité sont-ils couverts ?]</li>
        <li>Envoyer une photo du cuir chevelu au jour 1 et une photo au jour {shopConfig.guaranteeDays} (ou {shopConfig.guaranteeDaysExtended} pour la Transformation).</li>
        <li>Faire la demande par e-mail au plus tard [À COMPLÉTER : X] jours après la fin de la période, avec le numéro de commande.</li>
        <li>Remboursement sur le moyen de paiement utilisé, sous [À COMPLÉTER : X] jours après validation de la demande. Une seule demande par client et par foyer. [À CONFIRMER]</li>
        <li>Aucun retour de produit n’est exigé. [À CONFIRMER]</li>
      </ul>
      <h2>Tes droits légaux restent intacts</h2>
      <p>
        Cette garantie commerciale s’ajoute, sans les remplacer, à ton droit de rétractation et aux garanties légales de
        conformité et des vices cachés décrites dans nos conditions générales de vente.
      </p>
    </div>
  );
}
