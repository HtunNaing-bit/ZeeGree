import type { CurationDecision, SupplierAdapter, SupplierProductDraft } from "./types";

const blockedKeywords = ["ritual", "puja", "ceremonial idol"];
const blockedCategories = ["indian-traditional-clothing", "ritual-products"];

export const mockSupplierAdapters: SupplierAdapter[] = [
  {
    id: "amazon-in",
    label: "Amazon India (mock)",
    async listDrafts() {
      return [
        {
          source: "amazon-in",
          sourceSku: "MOCK-AMZ-1",
          title: "Mock imported earbuds",
          categoryHint: "electronics",
          sourcePriceMinor: 899,
          sourceCurrency: "INR",
          rating: 4.4,
          reviewCount: 120,
          weightGrams: 80,
        },
      ];
    },
  },
  {
    id: "flipkart",
    label: "Flipkart (mock)",
    async listDrafts() {
      return [];
    },
  },
  {
    id: "meesho",
    label: "Meesho (mock)",
    async listDrafts() {
      return [];
    },
  },
  {
    id: "local-business",
    label: "Local sellers (mock)",
    async listDrafts() {
      return [];
    },
  },
];

export function evaluateCuration(draft: SupplierProductDraft): CurationDecision {
  const reasons: string[] = [];
  const title = draft.title.toLowerCase();

  if (blockedCategories.includes(draft.categoryHint)) {
    reasons.push("Category is blocked for the target market.");
  }
  if (blockedKeywords.some((keyword) => title.includes(keyword))) {
    reasons.push("Title matched a restricted keyword.");
  }
  if ((draft.rating ?? 0) < 4) reasons.push("Rating is below the minimum.");
  if ((draft.reviewCount ?? 0) < 20) reasons.push("Review count is below the minimum.");
  if ((draft.weightGrams ?? 0) > 5000) reasons.push("Weight exceeds the maximum.");

  return {
    allowed: reasons.length === 0,
    reasons,
    requiresManualApproval: true,
  };
}
