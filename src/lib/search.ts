import type { CustomerProduct } from "@/types/product";
import type { Locale } from "@/types/locale";
import { localize } from "@/types/locale";
import { categories } from "@/data/categories";
import { matchesBrowse } from "@/data/browse-categories";
import { localStores } from "@/data/stores";
import { products as catalog } from "@/data/products";

export type ProductFilters = {
  query?: string;
  category?: string;
  subcategory?: string;
  browse?: string;
  type?: string;
  brand?: string;
  origin?: "IN" | "MM";
  minPrice?: number;
  maxPrice?: number;
  availability?: "in-stock" | "all";
  readyStock?: boolean;
  preorder?: boolean;
  localOnly?: boolean;
  localMartOnly?: boolean;
  township?: string;
  minRating?: number;
  color?: string;
  size?: string;
  minDiscount?: number;
  maxDeliveryDays?: number;
  sort?:
    | "recommended"
    | "newest"
    | "price-asc"
    | "price-desc"
    | "rating"
    | "bestselling";
};

const ZERO_WIDTH = /[\u200B-\u200D\uFEFF]/g;

export function normalizeSearchText(value: string) {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFC")
    .replace(ZERO_WIDTH, "")
    .replace(/စျ/g, "ဈ")
    .replace(/ဦ/g, "ဦ")
    .replace(/\s+/g, " ");
}

function levenshtein(a: string, b: string) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const rows = Array.from({ length: a.length + 1 }, (_, i) => i);
  for (let i = 1; i <= b.length; i += 1) {
    let previous = i - 1;
    rows[0] = i;
    for (let j = 1; j <= a.length; j += 1) {
      const current = rows[j] ?? 0;
      const cost = a[j - 1] === b[i - 1] ? 0 : 1;
      rows[j] = Math.min((rows[j] ?? 0) + 1, (rows[j - 1] ?? 0) + 1, previous + cost);
      previous = current;
    }
  }
  return rows[a.length] ?? b.length;
}

function aliasIndex() {
  const map = new Map<string, Set<string>>();
  for (const product of catalog) {
    const keys = product.keywords.map(normalizeSearchText).filter(Boolean);
    for (const key of keys) {
      const bucket = map.get(key) ?? new Set<string>();
      for (const other of keys) bucket.add(other);
      map.set(key, bucket);
    }
  }
  return map;
}

const aliases = aliasIndex();

export function expandQueryTerms(query: string) {
  const normalized = normalizeSearchText(query);
  if (!normalized) return [];
  const terms = new Set<string>([normalized]);
  for (const token of normalized.split(" ")) {
    terms.add(token);
    const related = aliases.get(token);
    if (related) {
      for (const alias of related) terms.add(alias);
    }
  }
  const related = aliases.get(normalized);
  if (related) {
    for (const alias of related) terms.add(alias);
  }
  return [...terms];
}

function haystacksFor(product: CustomerProduct, locale: Locale) {
  const category = categories.find((item) => item.slug === product.category);
  return [
    product.name.en,
    product.name.my,
    product.name.rk ?? "",
    product.brand,
    product.sku,
    product.category,
    product.subcategory,
    category?.name.en ?? "",
    category?.name.my ?? "",
    localize(product.name, locale),
    ...product.keywords,
    ...product.colors,
    ...product.sizes,
  ].map(normalizeSearchText);
}

function tokenMatches(haystack: string, token: string) {
  if (!token) return true;
  if (haystack.includes(token)) return true;
  if (token.length < 4) return false;
  const words = haystack.split(/[\s/_-]+/);
  const limit = token.length >= 8 ? 2 : 1;
  return words.some((word) => Math.abs(word.length - token.length) <= limit && levenshtein(word, token) <= limit);
}

export function matchesQuery(product: CustomerProduct, query: string, locale: Locale) {
  const terms = expandQueryTerms(query);
  if (!terms.length) return true;
  const haystacks = haystacksFor(product, locale);
  const normalized = normalizeSearchText(query);
  if (haystacks.some((value) => value.includes(normalized))) return true;
  return terms.some((term) => haystacks.some((value) => tokenMatches(value, term)));
}

export function filterProducts(
  products: CustomerProduct[],
  filters: ProductFilters,
  locale: Locale = "my",
) {
  const filtered = products.filter((product) => {
    if (product.publicationStatus !== "published") return false;
    if (filters.query && !matchesQuery(product, filters.query, locale)) return false;
    if (filters.category && product.category !== filters.category) return false;
    if (filters.subcategory && product.subcategory !== filters.subcategory) return false;
    if (filters.browse && !matchesBrowse(product, filters.browse, filters.type)) {
      return false;
    }
    if (filters.brand && product.brand !== filters.brand) return false;
    if (filters.origin && product.countryOfOrigin !== filters.origin) return false;
    if (filters.minPrice != null && product.sellingPriceMmk < filters.minPrice) {
      return false;
    }
    if (filters.maxPrice != null && product.sellingPriceMmk > filters.maxPrice) {
      return false;
    }
    if (filters.availability === "in-stock" && product.inventoryQuantity <= 0) {
      return false;
    }
    if (filters.readyStock && product.stockStatus !== "ready") return false;
    if (filters.preorder && product.stockStatus !== "preorder") return false;
    if (filters.localOnly && !product.isLocal) return false;
    if (
      filters.localMartOnly &&
      !(product.isLocal || Boolean(product.storeSlug) || product.stockStatus === "ready")
    ) {
      return false;
    }
    if (filters.township) {
      const store = localStores.find((item) => item.slug === product.storeSlug);
      const townshipMatch = store?.townshipId === filters.township;
      const zeegreeLocalStock = !product.storeSlug && product.stockStatus === "ready";
      if (!townshipMatch && !zeegreeLocalStock) return false;
    }
    if (filters.minRating != null && product.rating < filters.minRating) return false;
    if (filters.color && !product.colors.includes(filters.color)) return false;
    if (filters.size && !product.sizes.includes(filters.size)) return false;
    if (
      filters.minDiscount != null &&
      (product.discountPercent ?? 0) < filters.minDiscount
    ) {
      return false;
    }
    if (
      filters.maxDeliveryDays != null &&
      product.deliveryDaysMax > filters.maxDeliveryDays
    ) {
      return false;
    }
    return true;
  });

  return sortProducts(filtered, filters.sort ?? "recommended");
}

export function sortProducts(
  products: CustomerProduct[],
  sort: NonNullable<ProductFilters["sort"]>,
) {
  const next = [...products];
  switch (sort) {
    case "newest":
      return next.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    case "price-asc":
      return next.sort((a, b) => a.sellingPriceMmk - b.sellingPriceMmk);
    case "price-desc":
      return next.sort((a, b) => b.sellingPriceMmk - a.sellingPriceMmk);
    case "rating":
      return next.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    case "bestselling":
      return next.sort((a, b) => b.soldCount - a.soldCount);
    default:
      return next.sort(
        (a, b) =>
          Number(b.stockStatus === "ready") - Number(a.stockStatus === "ready") ||
          b.rating - a.rating ||
          b.soldCount - a.soldCount,
      );
  }
}

export function suggestProducts(
  products: CustomerProduct[],
  query: string,
  locale: Locale,
  limit = 6,
) {
  if (!query.trim()) return [];
  return filterProducts(products, { query, sort: "recommended" }, locale).slice(
    0,
    limit,
  );
}

export function suggestBrands(products: CustomerProduct[], query: string, limit = 4) {
  const terms = expandQueryTerms(query);
  if (!terms.length) return [];
  const brands = [...new Set(products.map((product) => product.brand))];
  return brands
    .filter((brand) => {
      const value = normalizeSearchText(brand);
      return terms.some((term) => value.includes(term) || tokenMatches(value, term));
    })
    .slice(0, limit);
}

export function suggestCategories(query: string, locale: Locale, limit = 4) {
  const terms = expandQueryTerms(query);
  if (!terms.length) return [];
  return categories
    .filter((category) => {
      const haystacks = [
        category.slug,
        category.name.en,
        category.name.my,
        ...category.subcategories.flatMap((sub) => [sub.slug, sub.name.en, sub.name.my]),
      ].map(normalizeSearchText);
      return terms.some((term) => haystacks.some((value) => value.includes(term) || tokenMatches(value, term)));
    })
    .slice(0, limit)
    .map((category) => ({
      slug: category.slug,
      label: localize(category.name, locale),
    }));
}

export const popularSearches = [
  { en: "earbuds", my: "နားကြပ်" },
  { en: "power bank", my: "ပါဝါဘဏ်" },
  { en: "longyi", my: "လုံချည်" },
  { en: "rice", my: "ဆန်" },
  { en: "sneakers", my: "အားကစားဖိနပ်" },
  { en: "skincare", my: "အသားအရေ" },
];

export const CATALOG_PAGE_SIZE = 24;
