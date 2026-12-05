import type { MetadataRoute } from 'next';
import { PRODUCTS } from '@/lib/catalog';
import { siteUrl } from '@/lib/env';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const pages = ['', '/boutique', '/faq', '/garantie', '/livraison-retours', '/contact', '/cgv', '/mentions-legales', '/confidentialite', '/cookies'];
  return [
    ...pages.map((path) => ({ url: `${base}${path}`, changeFrequency: 'weekly' as const, priority: path === '' ? 1 : 0.5 })),
    ...PRODUCTS.map((product) => ({ url: `${base}/produits/${product.slug}`, changeFrequency: 'weekly' as const, priority: 0.8 })),
  ];
}
