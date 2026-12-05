'use client';

import Link from 'next/link';
import { useCart } from './CartProvider';
import { Icon } from './Icon';

export function CartLink() {
  const { count, ready } = useCart();
  const label = ready && count > 0 ? `Panier, ${count} article${count > 1 ? 's' : ''}` : 'Panier';
  return (
    <Link href="/panier" className="header__icon header__cart" aria-label={label}>
      <Icon name="bag" />
      {ready && count > 0 && (
        <span className="header__cart-count" aria-hidden="true">
          {count}
        </span>
      )}
    </Link>
  );
}
