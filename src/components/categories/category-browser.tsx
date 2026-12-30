"use client";

import { useEffect, useMemo, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import {
  browseCategories,
  browseResultsHref,
  getBrowseCategory,
} from "@/data/browse-categories";
import { featuredProducts, publishedProducts } from "@/lib/catalog";
import { matchesBrowse } from "@/data/browse-categories";
import { ProductGrid } from "@/components/products/product-grid";
import { localize, type Locale } from "@/types/locale";
import { cn } from "@/lib/utils";
import { usePrefsStore } from "@/stores/prefs-store";
import { CategoryIcon } from "./category-icon";
import { ForYouPanel } from "./for-you-panel";
import { SubcategoryGrid } from "./subcategory-grid";

const LEFT_SCROLL_KEY = "zeegree-category-left-scroll";

export function CategoryBrowser() {
  const t = useTranslations("Categories");
  const locale = useLocale() as Locale;
  const params = useSearchParams();
  const router = useRouter();
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const addRecentCategory = usePrefsStore((state) => state.addRecentCategory);

  const requested = params.get("category");
  const selectedSlug =
    (requested && getBrowseCategory(requested)?.slug) || "for-you";
  const selected = getBrowseCategory(selectedSlug) ?? browseCategories[0];

  useEffect(() => {
    if (!selected || selected.slug === "for-you") return;
    addRecentCategory(selected.slug);
    rightRef.current?.scrollTo({ top: 0 });
  }, [addRecentCategory, selected]);

  useEffect(() => {
    const node = leftRef.current;
    if (!node) return;
    const saved = sessionStorage.getItem(LEFT_SCROLL_KEY);
    if (saved) node.scrollTop = Number(saved) || 0;
    const onScroll = () => sessionStorage.setItem(LEFT_SCROLL_KEY, String(node.scrollTop));
    node.addEventListener("scroll", onScroll, { passive: true });
    return () => node.removeEventListener("scroll", onScroll);
  }, []);

  const featured = useMemo(() => {
    if (!selected || selected.slug === "local-mart" || selected.slug === "for-you") return [];
    const matching = publishedProducts().filter((product) => matchesBrowse(product, selected.slug));
    const accurate = featuredProducts(matching);
    return (accurate.length >= 4 ? accurate : matching).slice(0, 8);
  }, [selected]);

  if (!selected) return null;

  function selectCategory(slug: string) {
    router.push(`/categories?category=${slug}`, { scroll: false });
  }

  const sidebar = (
    <>
      {browseCategories.map((category) => {
        const active = category.slug === selected.slug;
        return (
          <button
            key={category.slug}
            type="button"
            onClick={() => selectCategory(category.slug)}
            className={cn(
              "relative flex w-full flex-col items-center gap-1 px-1 py-2.5 text-center transition-colors duration-150 md:flex-row md:gap-3 md:rounded-[10px] md:px-2 md:py-2 md:text-left",
              active ? "bg-white" : "md:hover:bg-white/70",
            )}
          >
            {active ? (
              <span className="absolute inset-y-2 left-0 w-0.5 bg-brand md:hidden" />
            ) : null}
            <CategoryIcon
              slug={category.slug}
              className="h-10 w-10 shrink-0 md:h-11 md:w-11"
              sizes="44px"
            />
            <span
              className={cn(
                "line-clamp-2 px-0.5 text-[10px] leading-3 md:px-0 md:text-[14px] md:leading-5",
                active ? "font-medium text-primary" : "text-muted md:text-charcoal",
              )}
            >
              {localize(category.shortName, locale)}
            </span>
          </button>
        );
      })}
    </>
  );

  const panel =
    selected.slug === "for-you" ? (
      <ForYouPanel />
    ) : (
      <>
        <div className="mb-4 flex items-start justify-between gap-2">
          <h1 className="min-w-0 text-[18px] font-semibold leading-6 md:text-[28px]">
            {localize(selected.name, locale)}
          </h1>
          <Link
            href={selected.slug === "local-mart" ? "/local-mart" : browseResultsHref(selected.slug)}
            className="max-w-[46%] text-right text-[12px] font-medium leading-4 text-primary md:text-[14px]"
          >
            {t("viewAllProducts")}
          </Link>
        </div>
        <SubcategoryGrid categorySlug={selected.slug} groups={selected.groups} />
        {featured.length ? (
          <section className="mt-5">
            <h2 className="mb-3 text-[14px] font-semibold md:text-[18px]">{t("featured")}</h2>
            <ProductGrid products={featured} />
          </section>
        ) : null}
      </>
    );

  return (
    <div className="bg-white">
      <div className="flex h-[calc(100dvh-11.5rem)] md:hidden">
        <aside
          ref={leftRef}
          className="w-[24%] min-w-[84px] max-w-[96px] overflow-y-auto bg-[#f4f5f7]"
          aria-label={t("mainCategories")}
        >
          {sidebar}
        </aside>
        <section ref={rightRef} className="min-w-0 flex-1 overflow-y-auto bg-white px-3 py-3">
          {panel}
        </section>
      </div>

      <div className="zg-container hidden gap-6 py-6 md:grid md:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="h-fit rounded-[12px] bg-[#f4f5f7] p-2">{sidebar}</aside>
        <div>{panel}</div>
      </div>
    </div>
  );
}
