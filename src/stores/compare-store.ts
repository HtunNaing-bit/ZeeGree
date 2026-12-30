"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type CompareState = {
  ids: string[];
  toggle: (productId: string) => { ok: boolean; reason?: "limit" | "removed" | "added" };
  remove: (productId: string) => void;
  clear: () => void;
};

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (productId) => {
        const ids = get().ids;
        if (ids.includes(productId)) {
          set({ ids: ids.filter((id) => id !== productId) });
          return { ok: true, reason: "removed" };
        }
        if (ids.length >= 4) return { ok: false, reason: "limit" };
        set({ ids: [...ids, productId] });
        return { ok: true, reason: "added" };
      },
      remove: (productId) => set({ ids: get().ids.filter((id) => id !== productId) }),
      clear: () => set({ ids: [] }),
    }),
    { name: "zeegree-compare" },
  ),
);
