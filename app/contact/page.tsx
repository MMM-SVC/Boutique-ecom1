import type { Metadata } from 'next';
import { shopConfig } from '@/lib/shop-config';

export const metadata: Metadata = { title: 'Contact', alternates: { canonical: '/contact' } };

export default function ContactPage() {
  const { seller } = shopConfig;
  const emailReady = !seller.email.startsWith('[');
  return (
    <div className="container container--narrow page prose">
      <header className="page-header text-center">
        <p className="eyebrow">Service client</p>
        <h1>Nous contacter</h1>
      </header>
      <p>Une question sur ta commande, la méthode ou un produit ? Notre équipe te répond sous 48 h ouvrées.</p>
      <ul>
        <li>
          E-mail : {emailReady ? <a href={`mailto:${seller.email}`}>{seller.email}</a> : seller.email}
        </li>
        <li>Adresse : {seller.address}</li>
      </ul>
      <p>Pour une réclamation concernant une commande, indique ton numéro de commande (format MV-XXXXXX).</p>
      <p className="small muted">
        Les informations que tu nous transmets servent uniquement à répondre à ta demande. Voir notre politique de
        confidentialité.
      </p>
    </div>
  );
}
