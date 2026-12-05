/**
 * Catalogue Maison Valène — source de vérité des produits et des prix.
 *
 * Les prix sont en centimes d'euro, TTC. Le serveur relit TOUJOURS ce fichier
 * pour calculer une commande : un prix envoyé par le navigateur est ignoré.
 *
 * Les éléments marqués « À CONFIRMER » dans docs/A-CONFIRMER.md doivent être
 * validés (fournisseur, juriste) avant la mise en vente.
 */

export type ProductCategory = 'pack' | 'soin' | 'accessoire' | 'abonnement';

export type ProductImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Product = {
  slug: string;
  name: string;
  /** Nom court affiché dans le panier et les cartes. */
  shortName: string;
  category: ProductCategory;
  priceCents: number;
  /** Suffixe de prix, ex. « / recharge ». */
  priceSuffix?: string;
  /** Faux = affiché mais non commandable (ex. bientôt disponible). */
  available: boolean;
  unavailableLabel?: string;
  /** Format, ex. « 30 ml / 1.01 fl oz ». */
  format?: string;
  badge?: string;
  tagline: string;
  description: string[];
  /** Ce qui est inclus (packs) ou points clés (produits). */
  includes: string[];
  /** Mention de valeur affichée sur les packs (voir A-CONFIRMER : prix de référence). */
  valueNote?: string;
  usage?: string[];
  ingredients?: string;
  ingredientNotes?: string[];
  labels?: string[];
  precautions?: string[];
  /** Informations réglementaires (règlement cosmétique, GPSR). */
  regulatory?: string[];
  /** Pack qui déclenche la livraison offerte. */
  freeShipping?: boolean;
  guaranteeDays?: number;
  images: ProductImage[];
  /** Ordre d'affichage par défaut. */
  position: number;
};

const portrait = { width: 768, height: 1376 };
const studio = { width: 1200, height: 1592 };
const wide = { width: 1600, height: 893 };

const RESPONSIBLE_PERSON = 'Personne responsable (UE) : NORD Beauty SIA, Balozu 20a, Riga, LV-1048, Lettonie.';
const MADE_IN = 'Fabriqué en Lettonie.';

export const PRODUCTS: Product[] = [
  {
    slug: 'reset-30-jours',
    name: 'Reset 30 Jours™',
    shortName: 'Reset 30 Jours™',
    category: 'pack',
    priceCents: 4990,
    available: true,
    badge: 'Best-seller · La méthode pour démarrer',
    tagline: 'Brosse + sérum exfoliant + programme jour par jour pour remettre ton cuir chevelu à zéro en 30 jours.',
    description: [
      'Le Reset 30 Jours™ est la façon la plus simple de démarrer la Méthode E.S.N™. Tu exfolies, tu stimules, et tu suis un programme guidé jour par jour pendant un mois.',
      'La brosse massante et le sérum exfoliant éliminent les résidus et l’excès de sébum ; le massage quotidien apporte confort et détente. Résultat : un cuir chevelu plus propre, plus confortable, plus équilibré.',
    ],
    includes: [
      '1 brosse massante en silicone',
      '1 sérum exfoliant pour le cuir chevelu (30 ml)',
      'Programme 30 jours, jour par jour (PDF)',
      'Guide « Les 7 erreurs qui abîment ton cuir chevelu »',
      'Bonus : checklist routine + check-in photo à J15',
      'Livraison offerte',
    ],
    valueNote: 'Valeur totale ~126 €',
    usage: [
      'Suis le programme PDF reçu après ta commande : il t’indique quoi faire chaque jour, matin et soir.',
      'Exfolie 2 à 3 fois par semaine avec le sérum, masse chaque jour avec la brosse.',
    ],
    freeShipping: true,
    guaranteeDays: 30,
    images: [
      { src: '/images/reset-brosse-serum.webp', alt: 'Brosse massante rose et sérum exfoliant Maison Valène posés sur un linge en lin', ...wide },
      { src: '/images/brosse-01.webp', alt: 'Brosse massante pour cuir chevelu en silicone sur un plan de vasque en marbre', ...portrait },
      { src: '/images/serum-01.webp', alt: 'Flacon et étui du sérum exfoliant pour le cuir chevelu Maison Valène', ...studio },
      { src: '/images/brosse-03.webp', alt: 'Massage du cuir chevelu avec la brosse sur cheveux mouillés', ...portrait },
    ],
    position: 1,
  },
  {
    slug: 'transformation-60-jours',
    name: 'Transformation 60 Jours™',
    shortName: 'Transformation 60 Jours™',
    category: 'pack',
    priceCents: 7990,
    available: true,
    badge: 'Le rituel complet E.S.N™',
    tagline: 'Les 3 gestes de la méthode — exfolier, stimuler, nourrir — avec un programme guidé de 60 jours.',
    description: [
      'La Transformation 60 Jours™ réunit tout le rituel E.S.N™ : la brosse, le sérum exfoliant et l’huile fortifiante au romarin, pour aller au bout de la méthode.',
      'Après la phase d’exfoliation, l’huile au romarin prend soin d’un cuir chevelu prêt à la recevoir. Le programme de 60 jours t’accompagne jusqu’à des résultats que tu sais ensuite maintenir.',
    ],
    includes: [
      '1 brosse massante en silicone',
      '1 sérum exfoliant pour le cuir chevelu (30 ml)',
      '1 huile fortifiante pour cheveux et cuir chevelu au romarin (30 ml)',
      'Programme 60 jours, jour par jour (PDF)',
      'Guide « Les 7 erreurs » + guide « Maintenir ses résultats »',
      'Bonus : checklist routine + check-in photo + accès prioritaire aux nouveautés',
      'Livraison offerte · Garantie étendue à 60 jours',
    ],
    valueNote: 'Valeur totale ~190 €',
    usage: [
      'Suis le programme PDF de 60 jours reçu après ta commande.',
      'Exfolie avec le sérum, masse chaque jour avec la brosse, nourris avec l’huile au romarin avant le shampooing.',
    ],
    freeShipping: true,
    guaranteeDays: 60,
    images: [
      { src: '/images/lifestyle-trousse.webp', alt: 'Huile fortifiante au romarin et son étui dans une trousse de toilette en cuir', width: 1200, height: 1608 },
      { src: '/images/huile-01.webp', alt: 'Flacon et étui de l’huile fortifiante au romarin Maison Valène', ...studio },
      { src: '/images/serum-01.webp', alt: 'Flacon et étui du sérum exfoliant pour le cuir chevelu Maison Valène', ...studio },
      { src: '/images/brosse-02.webp', alt: 'Brosse massante pour cuir chevelu posée devant une serviette en nid d’abeille', ...portrait },
    ],
    position: 2,
  },
  {
    slug: 'brosse-massante-cuir-chevelu',
    name: 'Brosse E.S.N™ — brosse massante cuir chevelu',
    shortName: 'Brosse massante E.S.N™',
    category: 'accessoire',
    priceCents: 1990,
    available: true,
    badge: 'Produit d’entrée',
    tagline: 'La brosse en silicone souple pour exfolier et masser ton cuir chevelu, sous la douche ou à sec.',
    description: [
      'Ses picots en silicone souple glissent entre les cheveux jusqu’au cuir chevelu pour déloger résidus de produits et excès de sébum, tout en offrant un massage relaxant.',
      'Sa poignée ergonomique tient dans la paume, même mouillée. C’est le premier geste de la Méthode E.S.N™.',
    ],
    includes: ['1 brosse massante en silicone', 'Mini-guide digital « Les 3 gestes à connaître »'],
    usage: [
      'Sous la douche, pendant le shampooing : effectue de petits mouvements circulaires du front vers la nuque, 1 à 2 minutes.',
      'Sur cheveux secs : masse délicatement pour détendre et stimuler.',
      'Rince la brosse après chaque utilisation et laisse-la sécher à l’air libre.',
    ],
    precautions: ['Ne pas utiliser sur une peau irritée ou lésée.', 'Tenir hors de portée des jeunes enfants.'],
    images: [
      { src: '/images/brosse-01.webp', alt: 'Brosse massante pour cuir chevelu en silicone sur un plan de vasque en marbre', ...portrait },
      { src: '/images/brosse-02.webp', alt: 'Brosse massante pour cuir chevelu posée devant une serviette en nid d’abeille', ...portrait },
      { src: '/images/brosse-03.webp', alt: 'Massage du cuir chevelu avec la brosse sur cheveux mouillés', ...portrait },
      { src: '/images/brosse-04.webp', alt: 'Femme massant son cuir chevelu avec la brosse dans une salle de bain en marbre', ...wide },
    ],
    position: 3,
  },
  {
    slug: 'serum-exfoliant-cuir-chevelu',
    name: 'Sérum exfoliant pour le cuir chevelu',
    shortName: 'Sérum exfoliant',
    category: 'soin',
    priceCents: 2990,
    available: true,
    format: '30 ml / 1.01 fl oz',
    tagline: 'À l’acide lactique et au hyaluronate de sodium : il élimine les résidus, hydrate et apaise le cuir chevelu.',
    description: [
      'Sérum exfoliant pour le cuir chevelu à l’acide lactique et au hyaluronate de sodium. Il élimine les résidus accumulés, hydrate et apaise le cuir chevelu, pour des cheveux à l’aspect plus sain et plus fort.',
      'Enrichi en extrait de feuille d’ortie issu de l’agriculture biologique.',
    ],
    includes: ['Exfolie en douceur', 'Hydrate et apaise', 'Formule 100 % d’origine naturelle, vegan'],
    usage: [
      'Applique quelques gouttes directement sur le cuir chevelu, raie par raie.',
      'Masse du bout des doigts ou avec la brosse E.S.N™.',
      'Utilise 2 à 3 fois par semaine.',
    ],
    ingredients:
      'Aqua/Water, Lactic Acid, Pentylene Glycol, Potassium Hydroxide, Butylene Glycol, Glycerin**, Sodium Hyaluronate, Urtica Dioica (Nettle) Leaf Extract*.',
    ingredientNotes: [
      '*Ingrédients issus de l’agriculture biologique',
      '**Fabriqué à partir d’ingrédients biologiques',
      '100 % du total d’origine naturelle',
    ],
    labels: ['Certifié COSMOS NATURAL par Ecocert Greenlife', 'Vegan', 'Flacon recyclable'],
    precautions: [
      'Usage externe uniquement. Éviter le contact avec les yeux ; en cas de contact, rincer abondamment à l’eau.',
      'Ne pas appliquer sur une peau irritée ou lésée. Cesser l’utilisation en cas de réaction.',
      'Tenir hors de portée des enfants.',
      'À utiliser dans les 4 mois après ouverture.',
    ],
    regulatory: [RESPONSIBLE_PERSON, 'EU CPNP : 5840646 · UKCP : 11296807.', MADE_IN, 'Contenance : 30 ml.'],
    images: [
      { src: '/images/serum-01.webp', alt: 'Flacon et étui du sérum exfoliant pour le cuir chevelu Maison Valène', ...studio },
      { src: '/images/serum-02-dos.webp', alt: 'Dos du flacon et de l’étui du sérum exfoliant avec la liste des ingrédients', ...studio },
      { src: '/images/lifestyle-mannequin.webp', alt: 'Femme tenant le sérum exfoliant Maison Valène près de son visage', width: 1088, height: 1445 },
    ],
    position: 4,
  },
  {
    slug: 'huile-fortifiante-romarin',
    name: 'Huile fortifiante pour cheveux et cuir chevelu au romarin',
    shortName: 'Huile fortifiante au romarin',
    category: 'soin',
    priceCents: 2990,
    available: true,
    format: '30 ml / 1.01 fl oz',
    tagline: 'Huile riche infusée au romarin et à la menthe poivrée : nourrit le cuir chevelu, apporte brillance et éclat.',
    description: [
      'Huile-sérum riche en nutriments, infusée aux huiles de romarin et de menthe poivrée, pour nourrir le cuir chevelu, renforcer la résistance des cheveux et redonner de la brillance aux cheveux secs ou cassants.',
      'Associée à 8 huiles végétales (tournesol, ricin, amande douce, argan, chanvre, olive, avocat…), elle est le troisième geste de la Méthode E.S.N™ : nourrir.',
    ],
    includes: ['Nourrit cheveux et cuir chevelu', 'Brillance et éclat sain', '69 % d’ingrédients biologiques'],
    usage: [
      'Applique sur le cuir chevelu ou sur les longueurs.',
      'Laisse poser au moins 15 minutes avant le shampooing.',
    ],
    ingredients:
      'Helianthus Annuus (Sunflower) Seed Oil*, Decyl Cocoate, Ricinus Communis (Castor) Seed Oil*, Prunus Amygdalus Dulcis (Sweet Almond) Oil*, Argania Spinosa (Argan) Kernel Oil*, Parfum/Fragrance, Cannabis Sativa (Hemp) Seed Oil*, Olea Europaea (Olive) Fruit Oil*, Persea Gratissima (Avocado) Oil*, Mentha Piperita (Peppermint) Oil*, Rosmarinus Officinalis (Rosemary) Leaf Oil*, Urtica Dioica (Nettle) Leaf Extract*, Menthol**, Limonene**, Camphor**, Pinene**, Citrus Aurantium Bergamia Peel Oil, Linalool**, Beta-Caryophyllene**, Vanillin, Linalyl Acetate**, Eugenia Caryophyllus Oil, Eugenol**, Citrus Aurantium Peel Oil, Citrus Limon Peel Oil, Pogostemon Cablin Oil, Santalol**, Coumarin**, Carvone**.',
    ingredientNotes: [
      '*Ingrédients issus de l’agriculture biologique',
      '**Issus d’huiles essentielles naturelles',
      '100 % du total d’origine naturelle · 69 % du total issu de l’agriculture biologique',
    ],
    labels: ['Certifié COSMOS ORGANIC par Ecocert Greenlife', 'Vegan', 'Flacon recyclable'],
    precautions: [
      'Usage externe uniquement. Contient des huiles essentielles : éviter le contact avec les yeux.',
      'Faire un test de tolérance au pli du coude avant la première utilisation.',
      'Tenir hors de portée des enfants.',
      'À utiliser dans les 6 mois après ouverture.',
    ],
    regulatory: [RESPONSIBLE_PERSON, 'EU CPNP : 5132700 · UKCP : 39902922.', MADE_IN, 'Contenance : 30 ml.'],
    images: [
      { src: '/images/huile-01.webp', alt: 'Flacon et étui de l’huile fortifiante au romarin Maison Valène', ...studio },
      { src: '/images/huile-02.webp', alt: 'Flacon compte-gouttes de l’huile fortifiante au romarin, étiquette rose', ...studio },
      { src: '/images/huile-03-dos.webp', alt: 'Dos du flacon et de l’étui de l’huile au romarin avec la liste des ingrédients', ...studio },
      { src: '/images/lifestyle-main-huile.webp', alt: 'Main tenant le flacon d’huile fortifiante au romarin', ...portrait },
    ],
    position: 5,
  },
  {
    slug: 'scalp-club',
    name: 'Scalp Club™ — abonnement recharges',
    shortName: 'Scalp Club™',
    category: 'abonnement',
    priceCents: 1990,
    priceSuffix: '/ recharge',
    available: false,
    unavailableLabel: 'Bientôt disponible',
    badge: 'Abonnement · Sans engagement',
    tagline: 'Ta recharge livrée tous les 45 jours, pour ne jamais interrompre ton rituel.',
    description: [
      'Le Scalp Club™ t’envoie automatiquement une recharge tous les 45 jours : sérum exfoliant ou huile au romarin, au choix.',
      'Sans engagement : pause ou résiliation en 1 clic. L’abonnement ouvre très bientôt.',
    ],
    includes: [
      '1 recharge livrée tous les 45 jours (sérum exfoliant ou huile au romarin, au choix)',
      '1re recharge à 14,90 € pour les nouveaux clients',
      'Pause ou résiliation en 1 clic',
      'Bonus de fidélité offert à la 3e recharge',
    ],
    images: [
      { src: '/images/huile-02.webp', alt: 'Flacon compte-gouttes de l’huile fortifiante au romarin, étiquette rose', ...studio },
      { src: '/images/serum-01.webp', alt: 'Flacon et étui du sérum exfoliant pour le cuir chevelu Maison Valène', ...studio },
    ],
    position: 6,
  },
];

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  pack: 'Packs',
  soin: 'Soins',
  accessoire: 'Accessoires',
  abonnement: 'Abonnement',
};

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getProducts(): Product[] {
  return [...PRODUCTS].sort((a, b) => a.position - b.position);
}

/** Slugs utilisés par les règles commerciales (voir lib/pricing.ts). */
export const SLUGS = {
  brush: 'brosse-massante-cuir-chevelu',
  serum: 'serum-exfoliant-cuir-chevelu',
  oil: 'huile-fortifiante-romarin',
  reset: 'reset-30-jours',
  transformation: 'transformation-60-jours',
  club: 'scalp-club',
} as const;
