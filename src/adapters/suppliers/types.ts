import type { SupplierSource } from "@/types/product";

export type SupplierProductDraft = {
  source: SupplierSource;
  sourceSku: string;
  title: string;
  categoryHint: string;
  sourcePriceMinor: number;
  sourceCurrency: "INR" | "MMK";
  rating?: number;
  reviewCount?: number;
  weightGrams?: number;
};

export type CurationDecision = {
  allowed: boolean;
  reasons: string[];
  requiresManualApproval: true;
};

export type SupplierAdapter = {
  id: SupplierSource | "manual" | "csv" | "authorized-feed";
  label: string;
  listDrafts: () => Promise<SupplierProductDraft[]>;
};
