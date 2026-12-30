import { products } from "@/data/products";
import { hasAccurateImage } from "@/lib/images";
import type { CustomerProduct } from "@/types/product";

export function publishedProducts() {
  return products.filter((product) => product.publicationStatus === "published");
}

export function featuredProducts(list: CustomerProduct[] = publishedProducts()) {
  return list.filter((product) => hasAccurateImage(product));
}

export function takeUnused(
  list: CustomerProduct[],
  used: Set<string>,
  limit: number,
) {
  const picked: CustomerProduct[] = [];
  for (const product of list) {
    if (used.has(product.id)) continue;
    picked.push(product);
    used.add(product.id);
    if (picked.length >= limit) break;
  }
  return picked;
}

export function takeSection(
  list: CustomerProduct[],
  used: Set<string>,
  previousIds: Set<string>,
  limit: number,
) {
  const picked: CustomerProduct[] = [];
  const push = (product: CustomerProduct) => {
    if (previousIds.has(product.id)) return;
    if (picked.some((item) => item.id === product.id)) return;
    picked.push(product);
  };

  for (const product of list) {
    if (used.has(product.id)) continue;
    push(product);
    if (picked.length >= limit) break;
  }

  for (const product of picked) used.add(product.id);
  return picked;
}

export function productsByCategory(slug: string) {
  return publishedProducts().filter((product) => product.category === slug);
}

export function relatedProducts(product: CustomerProduct, limit = 10) {
  return featuredProducts(publishedProducts())
    .filter(
      (item) => item.id !== product.id && item.category === product.category,
    )
    .slice(0, limit);
}

export function frequentlyViewedTogether(product: CustomerProduct, limit = 6) {
  return featuredProducts(publishedProducts())
    .filter((item) => item.id !== product.id)
    .sort((a, b) => b.soldCount - a.soldCount)
    .slice(0, limit);
}

export function dealsProducts() {
  return publishedProducts()
    .filter((product) => (product.discountPercent ?? 0) >= 15)
    .sort((a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0));
}

export function readyStockProducts() {
  return publishedProducts().filter((product) => product.stockStatus === "ready");
}

export function preorderProducts() {
  return publishedProducts().filter((product) => product.stockStatus === "preorder");
}

export function localProducts() {
  return publishedProducts().filter((product) => product.category === "local-products");
}

export function isLocalMartProduct(product: {
  isLocal: boolean;
  storeSlug?: string;
  stockStatus: string;
}) {
  return product.isLocal || Boolean(product.storeSlug) || product.stockStatus === "ready";
}

export function localMartProducts() {
  return publishedProducts()
    .filter((product) => isLocalMartProduct(product))
    .sort((a, b) => {
      const score = (product: typeof a) =>
        (product.storeSlug ? 4 : 0) + (product.isLocal ? 2 : 0) + (product.category === "local-products" || product.category === "food-grocery" ? 1 : 0);
      return score(b) - score(a);
    });
}

export function madeInRakhineProducts() {
  return publishedProducts().filter((product) => product.isLocal);
}

export function affordableProducts() {
  return publishedProducts().filter((product) => product.sellingPriceMmk <= 50000);
}

export function newArrivals() {
  return [...publishedProducts()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function bestSellers() {
  return [...publishedProducts()].sort((a, b) => b.soldCount - a.soldCount);
}
