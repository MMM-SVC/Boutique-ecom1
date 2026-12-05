'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CartLineInput } from '@/lib/pricing';
import { shopConfig } from '@/lib/shop-config';

/**
 * Panier stocké dans le navigateur (localStorage « mv-cart ») : uniquement des
 * identifiants produit et des quantités. Les prix sont recalculés côté serveur.
 */
const STORAGE_KEY = 'mv-cart';

type CartContextValue = {
  lines: CartLineInput[];
  ready: boolean;
  count: number;
  add: (slug: string, quantity?: number) => void;
  setQuantity: (slug: string, quantity: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function readStorage(): CartLineInput[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (line): line is CartLineInput =>
        typeof line?.slug === 'string' && Number.isInteger(line?.quantity) && line.quantity > 0,
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLineInput[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLines(readStorage());
    setReady(true);
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) setLines(readStorage());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    if (ready) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const clamp = (quantity: number) => Math.max(0, Math.min(shopConfig.maxQuantityPerLine, Math.floor(quantity)));

  const setQuantity = useCallback((slug: string, quantity: number) => {
    setLines((current) => {
      const next = clamp(quantity);
      if (next === 0) return current.filter((line) => line.slug !== slug);
      if (current.some((line) => line.slug === slug)) {
        return current.map((line) => (line.slug === slug ? { ...line, quantity: next } : line));
      }
      return [...current, { slug, quantity: next }];
    });
  }, []);

  const add = useCallback((slug: string, quantity = 1) => {
    setLines((current) => {
      const existing = current.find((line) => line.slug === slug);
      if (existing) {
        return current.map((line) =>
          line.slug === slug ? { ...line, quantity: clamp(line.quantity + quantity) } : line,
        );
      }
      return [...current, { slug, quantity: clamp(quantity) }];
    });
  }, []);

  const remove = useCallback((slug: string) => setLines((current) => current.filter((line) => line.slug !== slug)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(
    () => ({ lines, ready, count: lines.reduce((sum, line) => sum + line.quantity, 0), add, setQuantity, remove, clear }),
    [lines, ready, add, setQuantity, remove, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart doit être utilisé dans <CartProvider>.');
  return context;
}
