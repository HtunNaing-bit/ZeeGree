"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  demoProductRequests,
  type ProductRequest,
  type RequestStatus,
} from "@/lib/request-product";

type RequestState = {
  requests: ProductRequest[];
  addRequest: (request: ProductRequest) => void;
  updateStatus: (id: string, status: RequestStatus) => void;
};

export const useRequestStore = create<RequestState>()(
  persist(
    (set, get) => ({
      requests: demoProductRequests,
      addRequest: (request) => set({ requests: [request, ...get().requests] }),
      updateStatus: (id, status) =>
        set({
          requests: get().requests.map((request) =>
            request.id === id ? { ...request, status } : request,
          ),
        }),
    }),
    { name: "zeegree-product-requests" },
  ),
);
