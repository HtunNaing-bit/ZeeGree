import { browseCategories } from "@/data/browse-categories";
import { products } from "@/data/products";
import { featuredProducts, publishedProducts } from "@/lib/catalog";
import type { CustomerProduct } from "@/types/product";

export type RecommendationInput = {
  recentProductIds: string[];
  wishlistIds: string[];
  visitedCategorySlugs: string[];
};

export type ForYouModel = {
  returning: boolean;
  categories: typeof browseCategories;
  recentlyViewed: CustomerProduct[];
  continueShopping: CustomerProduct[];
  popular: CustomerProduct[];
  interests: CustomerProduct[];
  readyStock: CustomerProduct[];
  localPicks: CustomerProduct[];
  arrivals: CustomerProduct[];
};

function available(product: CustomerProduct) {
  return (
    product.publicationStatus === "published" &&
    product.stockStatus !== "out-of-stock" &&
    featuredProducts([product]).length > 0
  );
}

function uniqueTake(list: CustomerProduct[], seen: Set<string>, limit: number) {
  const picked: CustomerProduct[] = [];
  for (const product of list) {
    if (!available(product) || seen.has(product.id)) continue;
    picked.push(product);
    seen.add(product.id);
    if (picked.length >= limit) break;
  }
  return picked;
}

function byIds(ids: string[]) {
  return ids
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is CustomerProduct => Boolean(product));
}

export function recommendForYou(input: RecommendationInput): ForYouModel {
  const catalog = publishedProducts().filter(available);
  const recent = byIds(input.recentProductIds).filter(available);
  const wished = byIds(input.wishlistIds).filter(available);
  const returning = recent.length > 0 || wished.length > 0 || input.visitedCategorySlugs.length > 0;
  const seen = new Set<string>();

  const interestCategories = [
    ...input.visitedCategorySlugs,
    ...recent.map((product) => product.category),
    ...wished.map((product) => product.category),
  ];

  const categories = browseCategories
    .filter((category) => category.slug !== "for-you")
    .sort((a, b) => {
      const aHit = interestCategories.includes(a.slug) ? 0 : 1;
      const bHit = interestCategories.includes(b.slug) ? 0 : 1;
      return aHit - bHit;
    })
    .slice(0, 6);

  const recentlyViewed = uniqueTake(recent, seen, 6);
  const continueShopping = uniqueTake(
    [
      ...wished,
      ...catalog.filter((product) => interestCategories.includes(product.category)),
    ],
    seen,
    6,
  );
  const popular = uniqueTake(
    [...catalog].sort((a, b) => b.soldCount - a.soldCount),
    seen,
    6,
  );
  const interests = uniqueTake(
    catalog.filter((product) =>
      returning
        ? interestCategories.includes(product.category) ||
          wished.some((item) => item.category === product.category)
        : true,
    ),
    seen,
    6,
  );
  const readyStock = uniqueTake(
    catalog.filter((product) => product.stockStatus === "ready" && !product.isLocal),
    seen,
    6,
  );
  const localPicks = uniqueTake(
    catalog.filter((product) => product.isLocal || Boolean(product.storeSlug)),
    seen,
    6,
  );
  const arrivals = uniqueTake(
    [...catalog].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    seen,
    6,
  );

  return {
    returning,
    categories,
    recentlyViewed,
    continueShopping,
    popular,
    interests,
    readyStock,
    localPicks,
    arrivals,
  };
}
