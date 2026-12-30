"use client";

import { create } from "zustand";

export type ToastAction = {
  label: string;
  onClick: () => void;
};

type Toast = {
  id: string;
  message: string;
  action?: ToastAction;
};

type ToastState = {
  toasts: Toast[];
  push: (message: string, action?: ToastAction) => void;
  dismiss: (id: string) => void;
};

export const useToastStore = create<ToastState>((set, get) => ({
  toasts: [],
  push: (message, action) => {
    const id = crypto.randomUUID();
    set({ toasts: [...get().toasts, { id, message, action }] });
    window.setTimeout(() => get().dismiss(id), 4200);
  },
  dismiss: (id) => set({ toasts: get().toasts.filter((toast) => toast.id !== id) }),
}));
