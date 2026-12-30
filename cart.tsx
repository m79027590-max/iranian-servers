import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CartItem } from './supabase';

interface CartContext {
  items: CartItem[];
  add: (item: CartItem) => void;
  remove: (id: string) => void;
  clear: () => void;
  total: number;
  count: number;
}

const CartContext = createContext<CartContext>({
  items: [],
  add: () => {},
  remove: () => {},
  clear: () => {},
  total: 0,
  count: 0,
});

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('shopmarket-cart') ?? '[]') as CartItem[];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('shopmarket-cart', JSON.stringify(items));
  }, [items]);

  const value = useMemo<CartContext>(
    () => ({
      items,
      add: (item) =>
        setItems((prev) => (prev.some((i) => i.id === item.id) ? prev : [...prev, item])),
      remove: (id) => setItems((prev) => prev.filter((i) => i.id !== id)),
      clear: () => setItems([]),
      total: items.reduce((s, i) => s + i.price, 0),
      count: items.length,
    }),
    [items]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
