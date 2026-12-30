"use client";

import { create } from "zustand";
import type { AddressInput } from "@/lib/checkout-schema";
import type { PaymentMethodId, PaymentPlan } from "@/types/order";

type CheckoutState = {
  customerName: string;
  phone: string;
  email: string;
  address: AddressInput | null;
  deliveryMethod: "standard" | "express" | "pickup";
  paymentMethod: PaymentMethodId;
  paymentPlan: PaymentPlan;
  lastOrderId: string | null;
  setCustomer: (value: { customerName: string; phone: string; email: string }) => void;
  setAddress: (address: AddressInput) => void;
  setDeliveryMethod: (method: CheckoutState["deliveryMethod"]) => void;
  setPaymentMethod: (method: PaymentMethodId) => void;
  setPaymentPlan: (plan: PaymentPlan) => void;
  setLastOrderId: (id: string) => void;
};

export const useCheckoutStore = create<CheckoutState>((set) => ({
  customerName: "",
  phone: "",
  email: "",
  address: null,
  deliveryMethod: "standard",
  paymentMethod: "arakha-pay",
  paymentPlan: "deposit",
  lastOrderId: null,
  setCustomer: (value) => set(value),
  setAddress: (address) => set({ address }),
  setDeliveryMethod: (deliveryMethod) => set({ deliveryMethod }),
  setPaymentMethod: (paymentMethod) => set({ paymentMethod }),
  setPaymentPlan: (paymentPlan) => set({ paymentPlan }),
  setLastOrderId: (lastOrderId) => set({ lastOrderId }),
}));
