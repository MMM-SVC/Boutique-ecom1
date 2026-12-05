import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AddToCart } from '@/components/AddToCart';
import { Gallery } from '@/components/Gallery';
import { Icon } from '@/components/Icon';
import { ProductCard } from '@/components/ProductCard';
import { getProduct, getProducts, PRODUCTS, SLUGS } from '@/lib/catalog';
import { siteUrl } from '@/lib/env';
import { formatPrice } from '@/lib/money';
import { shopConfig } from '@/lib/shop-config';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.tagline,
    alternates: { canonical: `/produits/${product.slug}` },
    openGraph: { images: [{ url: product.images[0].src }] },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const serum = getProduct(SLUGS.serum);
  const related = getProducts().filter((p) => p.slug !== product.slug && p.available).slice(0, 3);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.tagline,
    image: product.images.map((image) => `${siteUrl()}${image.src}`),
    brand: { '@type': 'Brand', name: 'Maison Valène' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      price: (product.priceCents / 100).toFixed(2),
      availability: product.available ? 'https://schema.org/InStock' : 'https://schema.org/PreOrder',
      url: `${siteUrl()}/produits/${product.slug}`,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <div className="container product">
        <nav className="breadcrumb" aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link> / <Link href="/boutique">Boutique</Link> / <span aria-current="page">{product.shortName}</span>
        </nav>
        <div className="product__grid">
          <Gallery images={product.images} />

          <div className="product__info">
            {product.badge && <p className="eyebrow">{product.badge}</p>}
            <h1 className="product__title">{product.name}</h1>
            {product.format && <p className="muted">{product.format}</p>}
            <p className="product__price">
              {formatPrice(product.priceCents)}
              {product.priceSuffix && <span className="muted"> {product.priceSuffix}</span>}
            </p>
            <p className="product__tax">
              Prix TTC. {product.freeShipping ? 'Livraison offerte.' : 'Frais de livraison calculés dans le panier, offerts dès 49,90 €.'}
            </p>
            <p className="product__tagline">{product.tagline}</p>

            {product.valueNote && <p className="product__value">{product.valueNote} · Ton prix {formatPrice(product.priceCents)}</p>}

            <ul className="checklist">
              {product.includes.map((item) => (
                <li key={item}>
                  <Icon name="check" />
                  {item}
                </li>
              ))}
            </ul>

            <AddToCart slug={product.slug} available={product.available} unavailableLabel={product.unavailableLabel} />

            {product.slug === SLUGS.brush && serum && (
              <aside className="upsell">
                <p className="upsell__title">Offre duo</p>
                <p>
                  Ajoute le sérum exfoliant pour <strong>{formatPrice(serum.priceCents - shopConfig.duoDiscountCents)}</strong> au lieu de{' '}
                  {formatPrice(serum.priceCents)}. La remise s’applique automatiquement dans le panier.
                </p>
                <AddToCart slug={serum.slug} available={serum.available} showQuantity={false} label="Ajouter le sérum" variant="outline" />
              </aside>
            )}
            {product.slug === SLUGS.reset && (
              <aside className="upsell">
                <p className="upsell__title">Passe au rituel complet</p>
                <p>
                  Pour +30 €, la <strong>Transformation 60 Jours™</strong> ajoute l’huile fortifiante au romarin, le programme 60 jours et
                  une garantie étendue à 60 jours.
                </p>
                <Link className="button button--outline button--full" href="/produits/transformation-60-jours">
                  Découvrir la Transformation
                </Link>
              </aside>
            )}

            <ul className="product__trust">
              <li><Icon name="truck" /> {shopConfig.shippingDelay}</li>
              <li><Icon name="shield" /> Paiement sécurisé · Garantie Résultat ou Remboursé</li>
              <li><Icon name="leaf" /> Formules vegan, d’origine naturelle</li>
            </ul>

            <div className="product__accordions">
              <details className="accordion" open>
                <summary className="accordion__summary">Description</summary>
                <div className="accordion__content">
                  {product.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {product.labels && <p>{product.labels.join(' · ')}</p>}
                </div>
              </details>
              {product.usage && (
                <details className="accordion">
                  <summary className="accordion__summary">Conseils d’utilisation</summary>
                  <div className="accordion__content">
                    <ul>{product.usage.map((step) => <li key={step}>{step}</li>)}</ul>
                  </div>
                </details>
              )}
              {product.ingredients && (
                <details className="accordion">
                  <summary className="accordion__summary">Ingrédients (INCI)</summary>
                  <div className="accordion__content">
                    <p>{product.ingredients}</p>
                    {product.ingredientNotes?.map((note) => <p key={note} className="small">{note}</p>)}
                  </div>
                </details>
              )}
              {(product.precautions || product.regulatory) && (
                <details className="accordion">
                  <summary className="accordion__summary">Précautions &amp; informations réglementaires</summary>
                  <div className="accordion__content">
                    {product.precautions && <ul>{product.precautions.map((item) => <li key={item}>{item}</li>)}</ul>}
                    {product.regulatory?.map((item) => <p key={item} className="small">{item}</p>)}
                  </div>
                </details>
              )}
              <details className="accordion">
                <summary className="accordion__summary">Livraison, retours &amp; garantie</summary>
                <div className="accordion__content">
                  <p>
                    {shopConfig.shippingDelay}. Livraison offerte dès le Reset 30 Jours™ et dès 49,90 € d’achat ; sinon{' '}
                    {formatPrice(shopConfig.standardShippingCents)}.
                  </p>
                  <p>
                    Garantie « Résultat ou Remboursé » de {product.guaranteeDays ?? shopConfig.guaranteeDays} jours, en plus de tes droits légaux
                    (rétractation, garantie légale de conformité). <Link href="/livraison-retours">Livraison &amp; retours</Link> ·{' '}
                    <Link href="/garantie">Conditions de la garantie</Link>
                  </p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </div>

      <section className="section section--tint">
        <div className="container">
          <div className="section-heading">
            <h2>Complète ton rituel</h2>
          </div>
          <div className="product-grid product-grid--3">
            {related.map((item) => <ProductCard key={item.slug} product={item} />)}
          </div>
        </div>
      </section>
    </>
  );
}
