import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/catalog';
import { formatPrice } from '@/lib/money';

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const image = product.images[0];
  return (
    <article className="product-card">
      <Link href={`/produits/${product.slug}`} className="product-card__link">
        <div className="product-card__media">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 990px) 25vw, 50vw"
            priority={priority}
          />
          {product.badge && <span className="badge">{product.badge.split(' · ')[0]}</span>}
        </div>
        <h3 className="product-card__title">{product.shortName}</h3>
      </Link>
      <p className="product-card__tagline">{product.tagline}</p>
      <p className="product-card__price">
        {product.available ? (
          <>
            {formatPrice(product.priceCents)}
            {product.priceSuffix && <span className="muted"> {product.priceSuffix}</span>}
          </>
        ) : (
          <span className="muted">{product.unavailableLabel}</span>
        )}
      </p>
    </article>
  );
}
