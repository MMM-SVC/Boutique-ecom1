import type { Metadata } from 'next';
import { LegalDraftNotice } from '@/components/LegalDraftNotice';
import { formatPrice } from '@/lib/money';
import { shopConfig } from '@/lib/shop-config';

export const metadata: Metadata = { title: 'Livraison & retours', alternates: { canonical: '/livraison-retours' } };

export default function ShippingPage() {
  const { seller } = shopConfig;
  return (
    <div className="container container--narrow page prose">
      <header className="page-header text-center">
        <h1>Livraison &amp; retours</h1>
      </header>
      <LegalDraftNotice />

      <h2>Livraison</h2>
      <ul>
        <li>{shopConfig.shippingDelay}. Délai de livraison estimé : [À COMPLÉTER : X à Y jours ouvrés selon le pays].</li>
        <li>Livraison offerte avec le Reset 30 Jours™, la Transformation 60 Jours™ et dès {formatPrice(shopConfig.freeShippingThresholdCents)} d’achat.</li>
        <li>Sinon : {formatPrice(shopConfig.standardShippingCents)} ({shopConfig.shippingLabel.toLowerCase()}, avec numéro de suivi). [À CONFIRMER : transporteur, tarifs par pays]</li>
        <li>Pays livrés : France métropolitaine, Monaco et pays de l’Union européenne listés au paiement. [À CONFIRMER]</li>
        <li>Les programmes et guides PDF sont envoyés par e-mail après confirmation du paiement.</li>
      </ul>

      <h2>Droit de rétractation (14 jours)</h2>
      <p>
        Conformément au Code de la consommation, tu disposes de 14 jours à compter de la réception de ta commande pour
        exercer ton droit de rétractation, sans avoir à te justifier. Pour cela, envoie-nous une déclaration claire (par
        exemple le formulaire ci-dessous) à {seller.email}.
      </p>
      <p>
        Exception : les produits cosmétiques descellés après la livraison, qui ne peuvent être renvoyés pour des raisons
        d’hygiène ou de protection de la santé, ne peuvent pas faire l’objet d’une rétractation (article L221-28 du Code de
        la consommation). Les contenus numériques (PDF) fournis immédiatement avec ton accord exprès et ta renonciation à la
        rétractation sont également exclus. [À VALIDER par un juriste, ainsi que la mention à faire accepter au paiement]
      </p>
      <p>
        Remboursement de l’intégralité des sommes versées, y compris les frais de livraison standard, au plus tard 14 jours
        après réception de ta demande ; nous pouvons différer le remboursement jusqu’à réception des produits. Les frais de
        retour sont à ta charge. [À CONFIRMER]
      </p>

      <h2>Formulaire de rétractation</h2>
      <blockquote>
        <p>À l’attention de {seller.legalName}, {seller.address}, {seller.email} :</p>
        <p>
          Je vous notifie par la présente ma rétractation du contrat portant sur la vente du bien ci-dessous :<br />
          Commandé le / reçu le : …<br />
          Numéro de commande : …<br />
          Nom et adresse du consommateur : …<br />
          Date et signature (en cas d’envoi papier) : …
        </p>
      </blockquote>

      <h2>Produit endommagé ou non conforme</h2>
      <p>Écris-nous avec ton numéro de commande et une photo : nous te proposerons un remplacement ou un remboursement, conformément à la garantie légale de conformité.</p>
    </div>
  );
}
