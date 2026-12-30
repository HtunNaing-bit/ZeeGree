"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type PrefsState = {
  locationId: string;
  lowDataMode: boolean;
  recentProductIds: string[];
  recentSearches: string[];
  recentLocationIds: string[];
  recentCategorySlugs: string[];
  priceAlertIds: string[];
  setLocation: (locationId: string) => void;
  setLowDataMode: (value: boolean) => void;
  addRecentProduct: (productId: string) => void;
  addRecentSearch: (query: string) => void;
  addRecentCategory: (slug: string) => void;
  clearRecentSearches: () => void;
  clearBrowsingHistory: () => void;
  togglePriceAlert: (productId: string) => void;
};

export const usePrefsStore = create<PrefsState>()(
  persist(
    (set, get) => ({
      locationId: "sittwe",
      lowDataMode: false,
      recentProductIds: [],
      recentSearches: [],
      recentLocationIds: [],
      recentCategorySlugs: [],
      priceAlertIds: [],
      setLocation: (locationId) =>
        set({
          locationId,
          recentLocationIds: [
            locationId,
            ...get().recentLocationIds.filter((id) => id !== locationId),
          ].slice(0, 5),
        }),
      setLowDataMode: (lowDataMode) => set({ lowDataMode }),
      togglePriceAlert: (productId) =>
        set({
          priceAlertIds: get().priceAlertIds.includes(productId)
            ? get().priceAlertIds.filter((id) => id !== productId)
            : [...get().priceAlertIds, productId],
        }),
      addRecentProduct: (productId) =>
        set({
          recentProductIds: [
            productId,
            ...get().recentProductIds.filter((id) => id !== productId),
          ].slice(0, 12),
        }),
      addRecentSearch: (query) => {
        const value = query.trim();
        if (!value) return;
        set({
          recentSearches: [
            value,
            ...get().recentSearches.filter((item) => item !== value),
          ].slice(0, 8),
        });
      },
      addRecentCategory: (slug) =>
        set({
          recentCategorySlugs: [
            slug,
            ...get().recentCategorySlugs.filter((item) => item !== slug),
          ].slice(0, 8),
        }),
      clearRecentSearches: () => set({ recentSearches: [] }),
      clearBrowsingHistory: () =>
        set({
          recentProductIds: [],
          recentSearches: [],
          recentCategorySlugs: [],
        }),
    }),
    { name: "zeegree-prefs" },
  ),
);
