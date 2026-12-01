"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

type Product = {
  id: string;
  name: string;
  price: number; // Stored in cents (e.g., $49.99 = 4999)
  image?: string;
  slug: string;
};

type CartLine = {
  product: Product;
  qty: number;
};

type CartValue = {
  items: CartLine[];
  add: (product: Product, qty?: number) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);

  // Load cart from browser memory on first load
  useEffect(() => {
    try {
      const saved = localStorage.getItem("holo-vault-cart");
      if (saved) setItems(JSON.parse(saved));
    } catch {}
  }, []);

  // Save cart to browser memory whenever it changes
  useEffect(() => {
    localStorage.setItem("holo-vault-cart", JSON.stringify(items));
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      add: (product: Product, qty = 1) => {
        setItems((old) => {
          const found = old.find((x) => x.product.id === product.id);
          if (found) {
            return old.map((x) =>
              x.product.id === product.id ? { ...x, qty: x.qty + qty } : x
            );
          }
          return [...old, { product, qty }];
        });
      },
      remove: (id: string) =>
        setItems((old) => old.filter((x) => x.product.id !== id)),
      clear: () => setItems([]),
    }),
    [items]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
