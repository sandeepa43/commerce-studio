"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  productId: string;
  variantId: string;
  quantity: number;
};

type CartResult = { ok: true } | { ok: false; error: string };

type CartState = {
  items: CartItem[];
  discountCode: string | null;
  addItem: (item: CartItem, maxStock: number) => CartResult;
  updateQuantity: (variantId: string, quantity: number, maxStock: number) => void;
  removeItem: (variantId: string) => void;
  setDiscountCode: (code: string | null) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      discountCode: null,
      addItem: (item, maxStock) => {
        if (item.quantity < 1) return { ok: false, error: "Choose a quantity." };
        const existing = get().items.find((line) => line.variantId === item.variantId);
        const nextQuantity = (existing?.quantity ?? 0) + item.quantity;

        if (maxStock <= 0) return { ok: false, error: "That size is sold out." };
        if (nextQuantity > maxStock) {
          const left = maxStock - (existing?.quantity ?? 0);
          if (left <= 0) return { ok: false, error: "That’s all we have in this size." };
          return { ok: false, error: `You can add ${left} more of this size.` };
        }

        const items = existing
          ? get().items.map((line) =>
              line.variantId === item.variantId ? { ...line, quantity: nextQuantity } : line,
            )
          : [...get().items, item];

        set({ items });
        return { ok: true };
      },
      updateQuantity: (variantId, quantity, maxStock) => {
        const next = Math.max(1, Math.min(quantity, Math.max(maxStock, 1)));
        set({
          items: get().items.map((line) =>
            line.variantId === variantId ? { ...line, quantity: next } : line,
          ),
        });
      },
      removeItem: (variantId) =>
        set({ items: get().items.filter((line) => line.variantId !== variantId) }),
      setDiscountCode: (code) => set({ discountCode: code ? code.trim().toUpperCase() : null }),
      clear: () => set({ items: [], discountCode: null }),
    }),
    { name: "orris-cart" },
  ),
);
