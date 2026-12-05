export type FaqEntry = { question: string; answer: string };

export const FAQ_HOME: FaqEntry[] = [
  {
    question: 'Qu’est-ce que la Méthode E.S.N™ ?',
    answer:
      'Un rituel en 3 gestes, pensé comme un soin de la peau : Exfolier (brosse + sérum exfoliant), Stimuler (massage quotidien) et Nourrir (huile fortifiante au romarin). Le programme jour par jour te dit exactement quoi faire, matin et soir.',
  },
  {
    question: 'Par quelle offre commencer ?',
    answer:
      'Le Reset 30 Jours™ est la façon la plus simple de démarrer : brosse, sérum exfoliant et programme de 30 jours. Si tu veux le rituel complet avec l’huile au romarin et un programme de 60 jours, choisis la Transformation 60 Jours™.',
  },
  {
    question: 'Comment fonctionne la garantie « Résultat ou Remboursé » ?',
    answer:
      'Suis le programme pendant 30 jours. Si tu ne constates aucune amélioration du confort et de la propreté de ton cuir chevelu, nous te remboursons intégralement, même si le flacon est vide. Il suffit d’une photo au jour 1 et d’une photo au jour 30. Garantie étendue à 60 jours sur la Transformation.',
  },
  {
    question: 'Les produits conviennent-ils à tous les types de cheveux ?',
    answer:
      'Le rituel s’adresse à tous les cuirs chevelus et à toutes les textures de cheveux. En cas de cuir chevelu irrité, lésé ou d’affection dermatologique, demande d’abord l’avis d’un professionnel de santé.',
  },
  {
    question: 'Quels sont les délais et frais de livraison ?',
    answer:
      'Les commandes sont expédiées sous 48 h depuis l’Europe. La livraison est offerte dès le Reset 30 Jours™ (et dès 49,90 € d’achat). Le détail des tarifs et délais est indiqué avant le paiement.',
  },
  {
    question: 'Les formules sont-elles naturelles ?',
    answer:
      'Le sérum exfoliant et l’huile au romarin sont des formules 100 % d’origine naturelle et vegan, certifiées COSMOS par Ecocert Greenlife. La liste complète des ingrédients figure sur chaque fiche produit.',
  },
];

export function Faq({ entries }: { entries: FaqEntry[] }) {
  return (
    <div className="faq">
      {entries.map((entry) => (
        <details key={entry.question} className="accordion">
          <summary className="accordion__summary">{entry.question}</summary>
          <div className="accordion__content">
            <p>{entry.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
