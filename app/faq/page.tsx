import type { Metadata } from 'next';
import Link from 'next/link';
import { Faq, FAQ_HOME, type FaqEntry } from '@/components/Faq';

export const metadata: Metadata = { title: 'Questions fréquentes', alternates: { canonical: '/faq' } };

const MORE: FaqEntry[] = [
  {
    question: 'À quelle fréquence utiliser le sérum exfoliant ?',
    answer: 'En général 2 à 3 fois par semaine, en suivant le programme. Si ton cuir chevelu tiraille ou rougit, espace les applications.',
  },
  {
    question: 'Combien de temps laisser poser l’huile au romarin ?',
    answer: 'Au moins 15 minutes avant le shampooing. Tu peux l’appliquer sur le cuir chevelu ou sur les longueurs.',
  },
  {
    question: 'Comment recevoir le programme et les guides PDF ?',
    answer: 'Ils sont envoyés par e-mail après la confirmation de ta commande, à l’adresse indiquée lors du paiement.',
  },
  {
    question: 'Quels moyens de paiement acceptez-vous ?',
    answer: 'Le paiement est réalisé sur la page sécurisée de notre prestataire Stripe (cartes bancaires et autres moyens proposés à l’écran). Nous n’avons jamais accès à tes données bancaires.',
  },
  {
    question: 'Puis-je retourner un produit ?',
    answer: 'Oui, dans les conditions prévues par la loi et nos CGV. Consulte la page Livraison & retours pour le détail, ainsi que notre garantie Résultat ou Remboursé.',
  },
];

export default function FaqPage() {
  return (
    <div className="container container--narrow page">
      <header className="page-header text-center">
        <p className="eyebrow">Aide</p>
        <h1>Questions fréquentes</h1>
      </header>
      <Faq entries={[...FAQ_HOME, ...MORE]} />
      <p className="section-footer text-center">
        Tu ne trouves pas ta réponse ? <Link href="/contact">Écris-nous</Link>.
      </p>
    </div>
  );
}
