import type { Metadata } from 'next';
import { LegalDraftNotice } from '@/components/LegalDraftNotice';
import { shopConfig } from '@/lib/shop-config';

export const metadata: Metadata = { title: 'Mentions légales', alternates: { canonical: '/mentions-legales' } };

export default function LegalNoticePage() {
  const { seller } = shopConfig;
  return (
    <div className="container container--narrow page prose">
      <header className="page-header text-center">
        <h1>Mentions légales</h1>
      </header>
      <LegalDraftNotice />
      <h2>Éditeur du site</h2>
      <ul>
        <li>{seller.legalName} — {seller.legalForm}</li>
        <li>Siège : {seller.address}</li>
        <li>{seller.registration}</li>
        <li>TVA intracommunautaire : {seller.vatNumber}</li>
        <li>Contact : {seller.email} · {seller.phone}</li>
        <li>Directeur de la publication : {seller.publicationDirector}</li>
      </ul>
      <h2>Hébergement</h2>
      <p>{seller.host}</p>
      <h2>Produits cosmétiques</h2>
      <p>Personne responsable au sens du règlement (CE) n° 1223/2009 : NORD Beauty SIA, Balozu 20a, Riga, LV-1048, Lettonie. [À CONFIRMER avec le fournisseur]</p>
      <h2>Propriété intellectuelle</h2>
      <p>La marque Maison Valène, les textes, visuels et logos de ce site sont protégés. Toute reproduction sans autorisation est interdite. [À CONFIRMER : dépôt de marque, marques E.S.N™, Reset 30 Jours™…]</p>
      <h2>Médiation de la consommation</h2>
      <p>{seller.mediator}</p>
    </div>
  );
}
