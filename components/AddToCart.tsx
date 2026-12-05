'use client';

import Link from 'next/link';
import { useState } from 'react';
import { shopConfig } from '@/lib/shop-config';
import { useCart } from './CartProvider';

type Props = {
  slug: string;
  available: boolean;
  unavailableLabel?: string;
  showQuantity?: boolean;
  label?: string;
  variant?: 'primary' | 'outline';
};

export function AddToCart({ slug, available, unavailableLabel = 'Indisponible', showQuantity = true, label = 'Ajouter au panier', variant = 'primary' }: Props) {
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!available) {
    return (
      <button type="button" className="button button--full" disabled>
        {unavailableLabel}
      </button>
    );
  }

  return (
    <div className="add-to-cart">
      {showQuantity && (
        <div className="quantity" role="group" aria-label="Quantité">
          <button type="button" className="quantity__button" aria-label="Diminuer la quantité" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
            −
          </button>
          <span className="quantity__value" aria-live="polite">{quantity}</span>
          <button
            type="button"
            className="quantity__button"
            aria-label="Augmenter la quantité"
            onClick={() => setQuantity((q) => Math.min(shopConfig.maxQuantityPerLine, q + 1))}
          >
            +
          </button>
        </div>
      )}
      <button
        type="button"
        className={`button button--full${variant === 'outline' ? ' button--outline' : ''}`}
        onClick={() => {
          add(slug, quantity);
          setAdded(true);
        }}
      >
        {label}
      </button>
      <p className="add-to-cart__status" role="status">
        {added && (
          <>
            Ajouté au panier · <Link href="/panier">Voir mon panier</Link>
          </>
        )}
      </p>
    </div>
  );
}
