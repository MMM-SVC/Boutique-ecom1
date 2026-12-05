import Image from 'next/image';
import Link from 'next/link';
import { AddToCart } from '@/components/AddToCart';
import { Faq, FAQ_HOME } from '@/components/Faq';
import { Icon } from '@/components/Icon';
import { ProductCard } from '@/components/ProductCard';
import { getProduct, SLUGS, type Product } from '@/lib/catalog';
import { formatPrice } from '@/lib/money';

const STEPS = [
  {
    letter: 'E',
    title: 'Exfolier',
    text: 'La brosse et le sérum exfoliant éliminent résidus et excès de sébum.',
    image: { src: '/images/brosse-02.webp', alt: 'Brosse massante en silicone posée devant une serviette en nid d’abeille' },
  },
  {
    letter: 'S',
    title: 'Stimuler',
    text: 'Le massage quotidien apporte confort et détente.',
    image: { src: '/images/brosse-03.webp', alt: 'Massage du cuir chevelu avec la brosse sur cheveux mouillés' },
  },
  {
    letter: 'N',
    title: 'Nourrir',
    text: 'L’huile fortifiante au romarin prend soin d’un cuir chevelu prêt à la recevoir.',
    image: { src: '/images/lifestyle-main-huile.webp', alt: 'Main tenant le flacon d’huile fortifiante au romarin' },
  },
];

const BONUSES = [
  { title: 'Programme jour par jour', text: 'PDF de 30 ou 60 jours : quoi faire chaque jour, matin et soir.', value: '29 € / 49 €' },
  { title: 'Guide « 7 erreurs »', text: 'Les erreurs courantes qui abîment le cuir chevelu, et comment les corriger.', value: '19 €' },
  { title: 'Checklist routine', text: '1 page imprimable avec cases à cocher pour suivre tes jours.', value: '9 €' },
  { title: 'Check-in photo J15', text: 'Email au jour 15 : conseils d’ajustement, réponse personnalisée avec photo.', value: '19 €' },
];

const OFFER_SLUGS = [SLUGS.brush, SLUGS.reset, SLUGS.transformation, SLUGS.club];

function OfferCard({ product }: { product: Product }) {
  const featured = product.slug === SLUGS.reset;
  return (
    <article className={`offer${featured ? ' offer--featured' : ''}`}>
      {product.badge && <p className="offer__badge">{featured ? '★ ' : ''}{product.badge}</p>}
      <h3 className="offer__title">
        <Link href={`/produits/${product.slug}`}>{product.shortName.replace(' E.S.N™', '')}</Link>
      </h3>
      <p className="offer__price">
        {formatPrice(product.priceCents)}
        {product.priceSuffix && <span> {product.priceSuffix}</span>}
      </p>
      <ul className="checklist">
        {product.includes.map((item) => (
          <li key={item}>
            <Icon name="check" />
            {item}
          </li>
        ))}
      </ul>
      {product.valueNote && <p className="offer__value">{product.valueNote} · Ton prix {formatPrice(product.priceCents)}</p>}
      <div className="offer__actions">
        <AddToCart
          slug={product.slug}
          available={product.available}
          unavailableLabel={product.unavailableLabel}
          showQuantity={false}
          label="Choisir cette offre"
          variant={featured ? 'primary' : 'outline'}
        />
      </div>
    </article>
  );
}

export default function HomePage() {
  const offers = OFFER_SLUGS.map((slug) => getProduct(slug)).filter((p): p is Product => Boolean(p));
  const singles = [SLUGS.serum, SLUGS.oil, SLUGS.brush].map((slug) => getProduct(slug)).filter((p): p is Product => Boolean(p));

  return (
    <>
      <section className="hero">
        <picture className="hero__media">
          <source media="(max-width: 749px)" srcSet="/images/hero-mobile.webp" width={768} height={1376} />
          <img src="/images/hero.webp" alt="" width={2000} height={1116} fetchPriority="high" />
        </picture>
        <div className="hero__content container">
          <p className="eyebrow">Maison Valène Paris · Scalp Care System</p>
          <h1>Un cuir chevelu plus propre, plus confortable, plus équilibré.</h1>
          <p className="hero__lead">En 30 jours, avec la Méthode E.S.N™ : un rituel en 3 gestes, pensé comme un soin de la peau.</p>
          <div className="hero__buttons">
            <Link className="button" href="/produits/reset-30-jours">Démarrer le Reset 30 Jours™</Link>
            <Link className="button button--ghost" href="/#offres">Voir les offres</Link>
          </div>
        </div>
      </section>

      <section className="reassurance" aria-label="Nos engagements">
        <ul className="container reassurance__list">
          <li><Icon name="truck" /><span><strong>Livraison offerte</strong> dès le Reset 30 Jours™</span></li>
          <li><Icon name="globe" /><span><strong>Expédition en 48 h</strong> depuis l’Europe</span></li>
          <li><Icon name="shield" /><span><strong>Résultat ou Remboursé</strong> garantie 30 jours</span></li>
          <li><Icon name="leaf" /><span><strong>Formules vegan</strong> 100 % d’origine naturelle</span></li>
        </ul>
      </section>

      <section id="methode" className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">La Méthode E.S.N™</p>
            <h2>Un rituel en 3 gestes, pensé comme un soin de la peau</h2>
            <p>Ton cuir chevelu, c’est de la peau. Il mérite la même routine que ton visage : nettoyer en profondeur, stimuler, puis nourrir.</p>
          </div>
          <ol className="steps">
            {STEPS.map((step) => (
              <li key={step.letter} className="step">
                <div className="step__media">
                  <Image src={step.image.src} alt={step.image.alt} width={768} height={1376} sizes="(min-width: 750px) 33vw, 100vw" />
                </div>
                <p className="step__letter" aria-hidden="true">{step.letter}</p>
                <h3>{step.letter} · {step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="offres" className="section section--tint">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Nos offres</p>
            <h2>Choisis ton rituel</h2>
            <p>Livraison offerte dès le Reset · Garantie Résultat ou Remboursé</p>
          </div>
          <div className="offers">
            {offers.map((product) => (
              <OfferCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">À l’unité</p>
            <h2>Les produits du rituel</h2>
          </div>
          <div className="product-grid product-grid--3">
            {singles.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
          <p className="section-footer">
            <Link className="button button--outline" href="/boutique">Voir toute la boutique</Link>
          </p>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container split">
          <div className="split__media">
            <Image src="/images/lifestyle-mannequin.webp" alt="Femme tenant le sérum exfoliant Maison Valène" width={1088} height={1445} sizes="(min-width: 990px) 50vw, 100vw" />
          </div>
          <div className="split__content">
            <p className="eyebrow">Maison Valène Paris</p>
            <h2>Le soin du cuir chevelu, avec l’exigence d’un soin visage</h2>
            <p>
              Un beau cheveu commence à la racine. Pourtant, le cuir chevelu est souvent oublié : résidus de produits,
              excès de sébum, inconfort. Nous avons imaginé un rituel simple et sensoriel, avec des formules certifiées
              d’origine naturelle et un accompagnement jour par jour pour t’aider à tenir la routine.
            </p>
            <Link className="button button--outline" href="/#methode">Découvrir la méthode</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Inclus dans le Reset et la Transformation</p>
            <h2>Les bonus qui t’accompagnent</h2>
          </div>
          <ul className="bonuses">
            {BONUSES.map((bonus) => (
              <li key={bonus.title} className="bonus">
                <Icon name="sparkle" />
                <h3>{bonus.title}</h3>
                <p>{bonus.text}</p>
                <p className="bonus__value">Valeur {bonus.value}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="guarantee">
        <div className="container guarantee__inner">
          <Icon name="shield" className="guarantee__icon" />
          <div>
            <p className="eyebrow">Notre garantie</p>
            <h2>« Résultat ou Remboursé »</h2>
            <p>
              Suis le programme pendant 30 jours. Si tu ne constates aucune amélioration du confort et de la propreté de
              ton cuir chevelu, nous te remboursons intégralement, même si le flacon est vide.
            </p>
            <p className="guarantee__terms">
              Une photo au jour 1 et une photo au jour 30 suffisent. Garantie étendue à 60 jours sur la Transformation.{' '}
              <Link href="/garantie">Voir les conditions</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <div className="section-heading">
            <p className="eyebrow">FAQ</p>
            <h2>Questions fréquentes</h2>
          </div>
          <Faq entries={FAQ_HOME} />
          <p className="section-footer">
            <Link className="link" href="/faq">Toutes les questions</Link>
          </p>
        </div>
      </section>
    </>
  );
}
