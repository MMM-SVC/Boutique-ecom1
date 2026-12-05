import type { Metadata } from 'next';
import Link from 'next/link';
import { ProductCard } from '@/components/ProductCard';
import { CATEGORY_LABELS, getProducts, type ProductCategory } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Boutique',
  description: 'Packs, soins et accessoires Maison Valène pour le cuir chevelu : brosse massante, sérum exfoliant, huile au romarin.',
  alternates: { canonical: '/boutique' },
};

const SORTS = {
  pertinence: 'Pertinence',
  'prix-croissant': 'Prix croissant',
  'prix-decroissant': 'Prix décroissant',
} as const;
type Sort = keyof typeof SORTS;

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

function first(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value) ?? '';
}

function normalize(text: string) {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

export default async function ShopPage({ searchParams }: Props) {
  const params = await searchParams;
  const query = first(params.q).slice(0, 80);
  const categoryParam = first(params.categorie);
  const category = categoryParam in CATEGORY_LABELS ? (categoryParam as ProductCategory) : '';
  const sortParam = first(params.tri);
  const sort: Sort = sortParam in SORTS ? (sortParam as Sort) : 'pertinence';

  let products = getProducts();
  if (category) products = products.filter((product) => product.category === category);
  if (query) {
    const needle = normalize(query);
    products = products.filter((product) =>
      normalize([product.name, product.tagline, ...product.description, product.ingredients ?? ''].join(' ')).includes(needle),
    );
  }
  if (sort === 'prix-croissant') products = [...products].sort((a, b) => a.priceCents - b.priceCents);
  if (sort === 'prix-decroissant') products = [...products].sort((a, b) => b.priceCents - a.priceCents);

  const href = (next: { categorie?: string }) => {
    const search = new URLSearchParams();
    if (query) search.set('q', query);
    if (next.categorie) search.set('categorie', next.categorie);
    if (sort !== 'pertinence') search.set('tri', sort);
    const qs = search.toString();
    return qs ? `/boutique?${qs}` : '/boutique';
  };

  return (
    <div className="container page">
      <header className="page-header">
        <p className="eyebrow">Scalp Care System</p>
        <h1>La boutique</h1>
      </header>

      <form className="shop-toolbar" action="/boutique" role="search">
        <label className="visually-hidden" htmlFor="q">Rechercher un produit</label>
        <input id="q" type="search" name="q" defaultValue={query} placeholder="Rechercher un soin, un ingrédient…" maxLength={80} />
        {category && <input type="hidden" name="categorie" value={category} />}
        <label className="visually-hidden" htmlFor="tri">Trier par</label>
        <select id="tri" name="tri" defaultValue={sort}>
          {Object.entries(SORTS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
        <button type="submit" className="button button--small">Appliquer</button>
      </form>

      <nav className="chips" aria-label="Catégories">
        <Link href={href({})} className="chip" aria-current={!category ? 'page' : undefined}>Tout</Link>
        {(Object.keys(CATEGORY_LABELS) as ProductCategory[]).map((key) => (
          <Link key={key} href={href({ categorie: key })} className="chip" aria-current={category === key ? 'page' : undefined}>
            {CATEGORY_LABELS[key]}
          </Link>
        ))}
      </nav>

      <p className="muted" role="status">
        {products.length} produit{products.length > 1 ? 's' : ''}
        {query && <> pour « {query} »</>}
      </p>

      {products.length > 0 ? (
        <div className="product-grid">
          {products.map((product, index) => <ProductCard key={product.slug} product={product} priority={index < 2} />)}
        </div>
      ) : (
        <div className="empty">
          <p>Aucun produit ne correspond à ta recherche.</p>
          <Link className="button" href="/boutique">Voir tous les produits</Link>
        </div>
      )}
    </div>
  );
}
