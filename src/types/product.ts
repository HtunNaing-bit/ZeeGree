import type { LocalizedText } from "./locale";

export const SUPPLIER_SOURCES = [
  "amazon-in",
  "flipkart",
  "meesho",
  "local-business",
  "local-manufacturer",
  "zeegree-inventory",
  "independent-seller",
] as const;

export type SupplierSource = (typeof SUPPLIER_SOURCES)[number];

export type StockStatus = "ready" | "preorder" | "out-of-stock";
export type PublicationStatus = "published" | "draft" | "review";
export type CountryOfOrigin = "IN" | "MM";

export type ProductVariant = {
  id: string;
  sku: string;
  color?: string;
  size?: string;
  inventoryQuantity: number;
  sellingPriceMmk: number;
};

export type ProductSpecification = {
  label: LocalizedText;
  value: LocalizedText;
};

export type CustomerProduct = {
  id: string;
  sku: string;
  slug: string;
  name: LocalizedText;
  description: LocalizedText;
  gallery: string[];
  category: string;
  subcategory: string;
  brand: string;
  supplierSource: SupplierSource;
  countryOfOrigin: CountryOfOrigin;
  sellingPriceMmk: number;
  originalPriceMmk?: number;
  discountPercent?: number;
  stockStatus: StockStatus;
  inventoryQuantity: number;
  variants: ProductVariant[];
  colors: string[];
  sizes: string[];
  weightGrams: number;
  deliveryDaysMin: number;
  deliveryDaysMax: number;
  depositEligible: boolean;
  depositPercent: number;
  rating: number;
  reviewCount: number;
  specifications: ProductSpecification[];
  returnEligible: boolean;
  publicationStatus: PublicationStatus;
  isLocal: boolean;
  keywords: string[];
  storeSlug?: string;
  createdAt: string;
  soldCount: number;
};

export type InternalProductCost = {
  productId: string;
  sourcePriceMinor: number;
  sourceCurrency: "INR" | "MMK";
  domesticShippingInr: number;
  internationalShippingInr: number;
  taxInr: number;
  handlingMmk: number;
  markupBps: number;
};

export type ProductReview = {
  id: string;
  productId: string;
  author: string;
  rating: number;
  title: LocalizedText;
  body: LocalizedText;
  createdAt: string;
  sample: true;
};
