import type { Metadata } from 'next';
import { CartView } from '@/components/CartView';

export const metadata: Metadata = { title: 'Panier', robots: { index: false } };

export default function CartPage() {
  return (
    <div className="container page">
      <header className="page-header">
        <h1>Ton panier</h1>
      </header>
      <CartView />
    </div>
  );
}
