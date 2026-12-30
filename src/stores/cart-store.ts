"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { updateQuantity } from "@/lib/cart-math";

export type CartItem = {
  key: string;
  productId: string;
  slug: string;
  variantId: string;
  quantity: number;
  selected: boolean;
  color?: string;
  size?: string;
  savedForLater: boolean;
};

type CartState = {
  items: CartItem[];
  couponCode: string;
  lastRemoved: CartItem | null;
  addItem: (item: Omit<CartItem, "selected" | "savedForLater" | "key">) => void;
  removeItem: (key: string) => void;
  restoreLastRemoved: () => void;
  setQuantity: (key: string, quantity: number, max: number) => void;
  toggleSelected: (key: string) => void;
  toggleSelectAll: (selected: boolean) => void;
  saveForLater: (key: string) => void;
  moveToCart: (key: string) => void;
  changeVariant: (
    key: string,
    next: { variantId: string; color?: string; size?: string },
  ) => void;
  setCoupon: (code: string) => void;
  clearSelected: () => void;
};

function itemKey(productId: string, variantId: string) {
  return `${productId}:${variantId}`;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: "",
      lastRemoved: null,
      addItem: (item) => {
        const key = itemKey(item.productId, item.variantId);
        const existing = get().items.find((entry) => entry.key === key);
        if (existing) {
          set({
            items: get().items.map((entry) =>
              entry.key === key
                ? {
                    ...entry,
                    quantity: entry.quantity + item.quantity,
                    savedForLater: false,
                    selected: true,
                  }
                : entry,
            ),
          });
          return;
        }
        set({
          items: [
            ...get().items,
            { ...item, key, selected: true, savedForLater: false },
          ],
        });
      },
      removeItem: (key) => {
        const removed = get().items.find((item) => item.key === key) ?? null;
        set({
          items: get().items.filter((item) => item.key !== key),
          lastRemoved: removed,
        });
      },
      restoreLastRemoved: () => {
        const removed = get().lastRemoved;
        if (!removed) return;
        if (get().items.some((item) => item.key === removed.key)) {
          set({ lastRemoved: null });
          return;
        }
        set({ items: [...get().items, removed], lastRemoved: null });
      },
      setQuantity: (key, quantity, max) =>
        set({
          items: get().items.map((item) =>
            item.key === key
              ? { ...item, quantity: updateQuantity(item.quantity, quantity, max) }
              : item,
          ),
        }),
      toggleSelected: (key) =>
        set({
          items: get().items.map((item) =>
            item.key === key ? { ...item, selected: !item.selected } : item,
          ),
        }),
      toggleSelectAll: (selected) =>
        set({
          items: get().items.map((item) =>
            item.savedForLater ? item : { ...item, selected },
          ),
        }),
      saveForLater: (key) =>
        set({
          items: get().items.map((item) =>
            item.key === key
              ? { ...item, savedForLater: true, selected: false }
              : item,
          ),
        }),
      moveToCart: (key) =>
        set({
          items: get().items.map((item) =>
            item.key === key
              ? { ...item, savedForLater: false, selected: true }
              : item,
          ),
        }),
      changeVariant: (key, next) =>
        set({
          items: get().items.map((item) =>
            item.key === key
              ? {
                  ...item,
                  ...next,
                  key: itemKey(item.productId, next.variantId),
                }
              : item,
          ),
        }),
      setCoupon: (code) => set({ couponCode: code }),
      clearSelected: () =>
        set({
          items: get().items.filter((item) => item.savedForLater || !item.selected),
        }),
    }),
    { name: "zeegree-cart" },
  ),
);
