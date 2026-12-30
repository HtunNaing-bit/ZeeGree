"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CategoryIcon } from "./category-icon";
import { ProductGrid } from "@/components/products/product-grid";
import { recommendForYou } from "@/lib/recommendations";
import { usePrefsStore } from "@/stores/prefs-store";
import { useWishlistStore } from "@/stores/wishlist-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { localize, type Locale } from "@/types/locale";
import type { CustomerProduct } from "@/types/product";

function Shelf({ title, products }: { title: string; products: CustomerProduct[] }) {
  if (!products.length) return null;
  return (
    <section className="mt-5">
      <h2 className="mb-3 text-[15px] font-semibold text-charcoal">{title}</h2>
      <ProductGrid products={products} />
    </section>
  );
}

export function ForYouPanel() {
  const t = useTranslations("ForYou");
  const locale = useLocale() as Locale;
  const hydrated = useHydrated();
  const recentProductIds = usePrefsStore((state) => state.recentProductIds);
  const visitedCategorySlugs = usePrefsStore((state) => state.recentCategorySlugs);
  const clearBrowsingHistory = usePrefsStore((state) => state.clearBrowsingHistory);
  const wishlistIds = useWishlistStore((state) => state.ids);
  const model = recommendForYou({
    recentProductIds: hydrated ? recentProductIds : [],
    wishlistIds: hydrated ? wishlistIds : [],
    visitedCategorySlugs: hydrated ? visitedCategorySlugs : [],
  });

  return (
    <div>
      <div className="mb-4">
        <div className="flex items-start justify-between gap-3">
          <h1 className="text-[18px] font-semibold md:text-[28px]">{t("title")}</h1>
          {hydrated && (recentProductIds.length > 0 || visitedCategorySlugs.length > 0) ? (
            <button
              type="button"
              className="shrink-0 pt-1 text-[12px] font-medium text-primary"
              onClick={clearBrowsingHistory}
            >
              {t("clearHistory")}
            </button>
          ) : null}
        </div>
        <p className="mt-1 text-[13px] leading-5 text-muted">
          {model.returning ? t("returning") : t("firstVisit")}
        </p>
      </div>

      <section>
        <h2 className="mb-3 text-[14px] font-semibold">{t("recommendedCategories")}</h2>
        <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
          {model.categories.map((category) => (
            <Link
              key={category.slug}
              href={`/categories?category=${category.slug}`}
              className="text-center"
            >
              <CategoryIcon
                slug={category.slug}
                className="mx-auto h-[72px] w-[72px]"
                sizes="72px"
              />
              <span className="mt-2 line-clamp-2 block text-[12px] leading-4">
                {localize(category.shortName, locale)}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Shelf title={t("recentlyViewed")} products={model.recentlyViewed} />
      <Shelf title={t("continueShopping")} products={model.continueShopping} />
      <Shelf title={t("popular")} products={model.popular} />
      <Shelf title={t("interests")} products={model.interests} />
      <Shelf title={t("readyStock")} products={model.readyStock} />
      <Shelf title={t("localPicks")} products={model.localPicks} />
      <Shelf title={t("newArrivals")} products={model.arrivals} />
    </div>
  );
}
