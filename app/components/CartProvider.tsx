"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { MenuProduct } from "../menu/menu-data";

export type CartOption = { name: string; value: string; price: number };
export type CartItem = { key: string; product: MenuProduct; quantity: number; options: CartOption[]; unitPrice: number };
type NewCartItem = Omit<CartItem, "key">;
type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  hydrated: boolean;
  addItem: (item: NewCartItem) => void;
  setQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "rich-calories-demo-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        // Loading browser storage after hydration avoids server/client markup mismatch.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (Array.isArray(parsed)) setItems(parsed as CartItem[]);
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const value = useMemo<CartContextValue>(() => ({
    items,
    hydrated,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    addItem: (item) => setItems((current) => {
      const key = `${item.product.id}:${item.options.map((option) => `${option.name}=${option.value}`).join("|")}`;
      const existing = current.find((row) => row.key === key);
      const quantity = Math.max(1, Math.min(99, Math.floor(Number.isFinite(item.quantity) ? item.quantity : 1)));
      return existing
        ? current.map((row) => row.key === key ? { ...row, quantity: Math.min(99, row.quantity + quantity) } : row)
        : [...current, { ...item, quantity, key }];
    }),
    setQuantity: (key, quantity) => setItems((current) => current.map((item) => item.key === key
      ? { ...item, quantity: Math.max(1, Math.min(99, Math.floor(Number.isFinite(quantity) ? quantity : 1))) }
      : item)),
    removeItem: (key) => setItems((current) => current.filter((item) => item.key !== key)),
    clearCart: () => setItems([]),
  }), [items, hydrated]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
