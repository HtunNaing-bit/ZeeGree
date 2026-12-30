"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter, usePathname } from "@/i18n/navigation";
import { getBrowseCategory } from "@/data/browse-categories";
import { useSearchParams } from "next/navigation";
import { products, brands, colors, sizes } from "@/data/products";
import { categories } from "@/data/categories";
import { CATALOG_PAGE_SIZE, filterProducts, type ProductFilters } from "@/lib/search";
import { ProductGrid } from "@/components/products/product-grid";
import { Button } from "@/components/ui/button";
import { MenuSelect } from "@/components/ui/menu-select";
import { localize, type Locale } from "@/types/locale";
import { bestSellers } from "@/lib/catalog";

function readFilters(params: URLSearchParams): ProductFilters {
  return {
    query: params.get("q") ?? undefined,
    category: params.get("category") ?? undefined,
    subcategory: params.get("subcategory") ?? undefined,
    browse: params.get("browse") ?? undefined,
    type: params.get("type") ?? undefined,
    brand: params.get("brand") ?? undefined,
    origin: params.get("origin") === "IN" || params.get("origin") === "MM" ? (params.get("origin") as "IN" | "MM") : undefined,
    minPrice: params.get("minPrice") ? Number(params.get("minPrice")) : undefined,
    maxPrice: params.get("maxPrice") ? Number(params.get("maxPrice")) : undefined,
    availability: params.get("availability") === "in-stock" ? "in-stock" : "all",
    readyStock: params.get("readyStock") === "1",
    preorder: params.get("preorder") === "1",
    localOnly: params.get("local") === "1",
    localMartOnly: params.get("mart") === "1",
    township: params.get("township") ?? undefined,
    minRating: params.get("rating") ? Number(params.get("rating")) : undefined,
    color: params.get("color") ?? undefined,
    size: params.get("size") ?? undefined,
    minDiscount: params.get("discount") ? Number(params.get("discount")) : undefined,
    maxDeliveryDays: params.get("delivery") ? Number(params.get("delivery")) : undefined,
    sort: (params.get("sort") as ProductFilters["sort"]) ?? "recommended",
  };
}

export function CatalogExplorer({
  lockedCategory,
  preset,
}: {
  lockedCategory?: string;
  preset?: Partial<ProductFilters>;
}) {
  const t = useTranslations("Catalog");
  const locale = useLocale() as Locale;
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [sheetOpen, setSheetOpen] = useState(false);

  const filters = {
    ...readFilters(params),
    ...preset,
    category: lockedCategory ?? readFilters(params).category ?? preset?.category,
    browse: preset?.browse ?? readFilters(params).browse,
    type: preset?.type ?? readFilters(params).type,
  };
  const results = filterProducts(products, filters, locale);
  const page = Math.max(1, Number(params.get("page") ?? "1") || 1);
  const pageCount = Math.max(1, Math.ceil(results.length / CATALOG_PAGE_SIZE));
  const visible = results.slice((page - 1) * CATALOG_PAGE_SIZE, page * CATALOG_PAGE_SIZE);

  function update(next: Record<string, string | undefined>) {
    const query = new URLSearchParams(params.toString());
    Object.entries(next).forEach(([key, value]) => {
      if (!value) query.delete(key);
      else query.set(key, value);
    });
    if (!("page" in next)) query.delete("page");
    const search = query.toString();
    router.replace(search ? `${pathname}?${search}` : pathname);
  }

  const chips = (() => {
    const items: { key: string; label: string }[] = [];
    if (filters.query) items.push({ key: "q", label: filters.query });
    if (filters.brand) items.push({ key: "brand", label: filters.brand });
    if (filters.origin) items.push({ key: "origin", label: filters.origin === "IN" ? t("originIndia") : t("originMyanmar") });
    if (filters.minPrice) items.push({ key: "minPrice", label: `${t("min")} ${filters.minPrice}` });
    if (filters.maxPrice) items.push({ key: "maxPrice", label: `${t("max")} ${filters.maxPrice}` });
    if (filters.availability === "in-stock") items.push({ key: "availability", label: t("inStock") });
    if (filters.localOnly) items.push({ key: "local", label: t("local") });
    if (filters.localMartOnly && !preset?.localMartOnly) items.push({ key: "mart", label: t("localMart") });
    if (filters.minRating) items.push({ key: "rating", label: `${filters.minRating}+` });
    if (filters.maxDeliveryDays) items.push({ key: "delivery", label: `≤ ${filters.maxDeliveryDays}` });
    if (filters.subcategory) items.push({ key: "subcategory", label: filters.subcategory });
    return items;
  })();

  const filterPanel = (
    <div className="space-y-4 text-sm">
      {!lockedCategory ? (
        <label className="block">
          <span className="mb-1 block font-medium">{t("filters")}</span>
          <MenuSelect
            label={t("filters")}
            value={filters.category ?? ""}
            options={[
              { value: "", label: t("any") },
              ...categories.map((category) => ({
                value: category.slug,
                label: localize(category.name, locale),
              })),
            ]}
            onChange={(value) => update({ category: value || undefined, subcategory: undefined })}
          />
        </label>
      ) : null}
      <label className="block">
        <span className="mb-1 block font-medium">{t("price")}</span>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder={t("min")}
            className="h-10 rounded-[8px] border border-line px-2"
            defaultValue={filters.minPrice ?? ""}
            onBlur={(event) => update({ minPrice: event.target.value || undefined })}
          />
          <input
            type="number"
            placeholder={t("max")}
            className="h-10 rounded-[8px] border border-line px-2"
            defaultValue={filters.maxPrice ?? ""}
            onBlur={(event) => update({ maxPrice: event.target.value || undefined })}
          />
        </div>
      </label>
      <label className="block">
        <span className="mb-1 block font-medium">{t("brand")}</span>
        <MenuSelect
          label={t("brand")}
          value={filters.brand ?? ""}
          options={[{ value: "", label: t("any") }, ...brands.map((brand) => ({ value: brand, label: brand }))]}
          onChange={(value) => update({ brand: value || undefined })}
        />
      </label>
      <label className="block">
        <span className="mb-1 block font-medium">{t("origin")}</span>
        <MenuSelect
          label={t("origin")}
          value={filters.origin ?? ""}
          options={[
            { value: "", label: t("any") },
            { value: "IN", label: t("originIndia") },
            { value: "MM", label: t("originMyanmar") },
          ]}
          onChange={(value) => update({ origin: value || undefined })}
        />
      </label>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={filters.availability === "in-stock"}
          onChange={(event) =>
            update({ availability: event.target.checked ? "in-stock" : undefined })
          }
        />
        {t("inStock")}
      </label>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={Boolean(filters.readyStock)}
          onChange={(event) => update({ readyStock: event.target.checked ? "1" : undefined })}
        />
        {t("readyStock")}
      </label>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={Boolean(filters.preorder)}
          onChange={(event) => update({ preorder: event.target.checked ? "1" : undefined })}
        />
        {t("preorder")}
      </label>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={Boolean(filters.localOnly)}
          onChange={(event) => update({ local: event.target.checked ? "1" : undefined })}
        />
        {t("local")}
      </label>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={Boolean(filters.localMartOnly)}
          onChange={(event) => update({ mart: event.target.checked ? "1" : undefined })}
        />
        {t("localMart")}
      </label>
      <label className="block">
        <span className="mb-1 block font-medium">{t("rating")}</span>
        <MenuSelect
          label={t("rating")}
          value={filters.minRating ? String(filters.minRating) : ""}
          options={[
            { value: "", label: t("any") },
            { value: "4", label: "4+" },
            { value: "4.5", label: "4.5+" },
          ]}
          onChange={(value) => update({ rating: value || undefined })}
        />
      </label>
      <label className="block">
        <span className="mb-1 block font-medium">{t("color")}</span>
        <MenuSelect
          label={t("color")}
          value={filters.color ?? ""}
          options={[{ value: "", label: t("any") }, ...colors.map((color) => ({ value: color, label: color }))]}
          onChange={(value) => update({ color: value || undefined })}
        />
      </label>
      <label className="block">
        <span className="mb-1 block font-medium">{t("size")}</span>
        <MenuSelect
          label={t("size")}
          value={filters.size ?? ""}
          options={[{ value: "", label: t("any") }, ...sizes.map((size) => ({ value: size, label: size }))]}
          onChange={(value) => update({ size: value || undefined })}
        />
      </label>
      <label className="block">
        <span className="mb-1 block font-medium">{t("discount")}</span>
        <MenuSelect
          label={t("discount")}
          value={filters.minDiscount ? String(filters.minDiscount) : ""}
          options={[
            { value: "", label: t("any") },
            { value: "10", label: "10%+" },
            { value: "20", label: "20%+" },
          ]}
          onChange={(value) => update({ discount: value || undefined })}
        />
      </label>
      <label className="block">
        <span className="mb-1 block font-medium">{t("delivery")}</span>
        <MenuSelect
          label={t("delivery")}
          value={filters.maxDeliveryDays ? String(filters.maxDeliveryDays) : ""}
          options={[
            { value: "", label: t("any") },
            { value: "7", label: "≤ 7" },
            { value: "14", label: "≤ 14" },
          ]}
          onChange={(value) => update({ delivery: value || undefined })}
        />
      </label>
      <Button
        variant="secondary"
        className="w-full"
        onClick={() => router.replace(pathname)}
      >
        {t("clear")}
      </Button>
    </div>
  );

  return (
    <div className="zg-container grid gap-4 py-4 lg:grid-cols-[240px_1fr]">
      <aside className="hidden h-fit bg-white p-3 lg:sticky lg:top-[128px] lg:block">
        {filterPanel}
      </aside>
      <div>
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="text-sm text-muted">{t("results", { count: results.length })}</p>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              className="lg:hidden"
              onClick={() => setSheetOpen(true)}
            >
              {t("filters")}
            </Button>
            <MenuSelect
              label={t("sort")}
              value={filters.sort ?? "recommended"}
              align="right"
              className="w-48"
              buttonClassName="h-9"
              options={[
                { value: "recommended", label: t("sortRecommended") },
                { value: "newest", label: t("sortNewest") },
                { value: "price-asc", label: t("sortPriceAsc") },
                { value: "price-desc", label: t("sortPriceDesc") },
                { value: "rating", label: t("sortRating") },
                { value: "bestselling", label: t("sortBest") },
              ]}
              onChange={(value) => update({ sort: value })}
            />
          </div>
        </div>
        {chips.length ? (
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted">{t("activeFilters")}</span>
            {chips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                className="rounded-[6px] bg-soft-blue px-2 py-1 text-xs"
                onClick={() => update({ [chip.key]: undefined })}
              >
                {chip.label} ×
              </button>
            ))}
            <button
              type="button"
              className="text-xs font-medium text-primary"
              onClick={() => router.replace(pathname)}
            >
              {t("clear")}
            </button>
          </div>
        ) : null}
        {visible.length ? (
          <>
            <ProductGrid products={visible} />
            {pageCount > 1 ? (
              <div className="mt-4 flex items-center justify-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => update({ page: String(page - 1) })}
                >
                  {t("previousPage")}
                </Button>
                <span className="text-sm text-muted">
                  {page} / {pageCount}
                </span>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page >= pageCount}
                  onClick={() => update({ page: String(page + 1) })}
                >
                  {t("nextPage")}
                </Button>
              </div>
            ) : null}
          </>
        ) : (
          <div className="bg-white p-6">
            <p className="mb-2 text-sm text-muted">{t("noResults")}</p>
            <p className="mb-4 text-sm text-muted">{t("emptyHelp")}</p>
            <p className="mb-3 text-sm font-medium">{t("recommendedForYou")}</p>
            <div className="mb-4 flex flex-wrap gap-2">
              {["mobiles", "electronics", "fashion", "grocery", "local-mart"].map((slug) => {
                const category = getBrowseCategory(slug);
                return (
                  <Link
                    key={slug}
                    href={slug === "local-mart" ? "/local-mart" : `/categories?category=${slug}`}
                    className="rounded-[6px] border border-line px-2 py-1 text-xs"
                  >
                    {category ? localize(category.shortName, locale) : slug}
                  </Link>
                );
              })}
            </div>
            <ProductGrid products={bestSellers().slice(0, 6)} />
          </div>
        )}
      </div>
      {sheetOpen ? (
        <div className="fixed inset-0 z-40 bg-charcoal/40 lg:hidden">
          <div className="absolute inset-x-0 bottom-0 max-h-[80vh] overflow-y-auto rounded-t-[8px] bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-medium">{t("filters")}</p>
              <Button size="sm" onClick={() => setSheetOpen(false)}>
                {t("apply")}
              </Button>
            </div>
            {filterPanel}
          </div>
        </div>
      ) : null}
    </div>
  );
}
