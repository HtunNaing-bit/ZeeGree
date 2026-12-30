"use client";

import { useTranslations } from "next-intl";
import { ProductGrid } from "@/components/products/product-grid";
import { SectionHeading } from "./section-heading";
import { recommendForYou } from "@/lib/recommendations";
import { usePrefsStore } from "@/stores/prefs-store";
import { useWishlistStore } from "@/stores/wishlist-store";
import { useHydrated } from "@/hooks/use-hydrated";
import type { CustomerProduct } from "@/types/product";
import { hasAccurateImage } from "@/lib/images";

export function RecommendedForYou({
  fallback,
  excludeIds = [],
  excludeLocal = false,
}: {
  fallback: CustomerProduct[];
  excludeIds?: string[];
  excludeLocal?: boolean;
}) {
  const t = useTranslations("Home");
  const hydrated = useHydrated();
  const recentProductIds = usePrefsStore((state) => state.recentProductIds);
  const visited = usePrefsStore((state) => state.recentCategorySlugs);
  const wishlistIds = useWishlistStore((state) => state.ids);
  const model = recommendForYou({
    recentProductIds: hydrated ? recentProductIds : [],
    wishlistIds: hydrated ? wishlistIds : [],
    visitedCategorySlugs: hydrated ? visited : [],
  });
  const excluded = new Set(excludeIds);
  const products = (
    model.returning
      ? [...model.interests, ...model.continueShopping, ...model.popular]
      : fallback
  )
    .filter((product) => !excluded.has(product.id))
    .filter((product) => hasAccurateImage(product))
    .filter((product) => !excludeLocal || (!product.isLocal && !product.storeSlug && product.category !== "local-products"))
    .slice(0, 12);

  if (!products.length) return null;

  return (
    <section>
      <div className="zg-container py-4 md:py-6">
        <SectionHeading title={t("recommended")} href="/categories?category=for-you" action={t("viewAll")} />
        <ProductGrid products={products} />
      </div>
    </section>
  );
}
