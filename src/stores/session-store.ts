"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { DemoOrder } from "@/types/order";
import { demoOrders } from "@/data/orders";

type SessionState = {
  signedIn: boolean;
  displayName: string;
  phone: string;
  orders: DemoOrder[];
  signInDemo: () => void;
  signOut: () => void;
  addOrder: (order: DemoOrder) => void;
  updateOrder: (id: string, patch: Partial<DemoOrder>) => void;
};

export const useSessionStore = create<SessionState>()(
  persist(
    (set, get) => ({
      signedIn: false,
      displayName: "Demo Customer",
      phone: "09123456789",
      orders: demoOrders,
      signInDemo: () => set({ signedIn: true }),
      signOut: () => set({ signedIn: false }),
      addOrder: (order) => set({ orders: [order, ...get().orders] }),
      updateOrder: (id, patch) =>
        set({
          orders: get().orders.map((order) =>
            order.id === id ? { ...order, ...patch } : order,
          ),
        }),
    }),
    { name: "zeegree-demo-session" },
  ),
);
