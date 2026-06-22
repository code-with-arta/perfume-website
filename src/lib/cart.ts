"use client";

import { create } from "zustand";

export type CartItem = {
  slug: string;
  name: string;
  price: number;
  volume: string;
  qty: number;
};

type CartState = {
  items: CartItem[];
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (item: Omit<CartItem, "qty">) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  count: () => number;
  subtotal: () => number;
};

export const useCart = create<CartState>((set, get) => ({
  items: [],
  open: false,
  setOpen: (open) => set({ open }),
  add: (item) =>
    set((state) => {
      const existing = state.items.find((i) => i.slug === item.slug);
      const items = existing
        ? state.items.map((i) =>
            i.slug === item.slug ? { ...i, qty: i.qty + 1 } : i,
          )
        : [...state.items, { ...item, qty: 1 }];
      return { items, open: true };
    }),
  remove: (slug) =>
    set((state) => ({ items: state.items.filter((i) => i.slug !== slug) })),
  setQty: (slug, qty) =>
    set((state) => ({
      items: state.items
        .map((i) => (i.slug === slug ? { ...i, qty: Math.max(0, qty) } : i))
        .filter((i) => i.qty > 0),
    })),
  count: () => get().items.reduce((n, i) => n + i.qty, 0),
  subtotal: () => get().items.reduce((n, i) => n + i.qty * i.price, 0),
}));
