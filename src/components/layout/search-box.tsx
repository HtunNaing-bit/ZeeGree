"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { products } from "@/data/products";
import {
  popularSearches,
  suggestBrands,
  suggestCategories,
  suggestProducts,
} from "@/lib/search";
import { localize, type Locale } from "@/types/locale";
import { productImage } from "@/lib/images";
import { ProductPhoto } from "@/components/products/product-photo";
import { browseCategories } from "@/data/browse-categories";
import { usePrefsStore } from "@/stores/prefs-store";
import { cn } from "@/lib/utils";
import { formatMmk } from "@/lib/money";

function highlight(label: string, query: string) {
  const needle = query.trim();
  if (!needle) return label;
  const index = label.toLowerCase().indexOf(needle.toLowerCase());
  if (index < 0) return label;
  return (
    <>
      {label.slice(0, index)}
      <mark className="bg-soft-red text-charcoal">{label.slice(index, index + needle.length)}</mark>
      {label.slice(index + needle.length)}
    </>
  );
}

export function SearchBox({
  compact = false,
  integrated = false,
  hideSubmit = false,
  localMart = false,
}: {
  compact?: boolean;
  integrated?: boolean;
  hideSubmit?: boolean;
  localMart?: boolean;
}) {
  const t = useTranslations("Header");
  const catalog = useTranslations("Catalog");
  const common = useTranslations("Common");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const recent = usePrefsStore((state) => state.recentSearches);
  const recentProductIds = usePrefsStore((state) => state.recentProductIds);
  const addRecentSearch = usePrefsStore((state) => state.addRecentSearch);
  const clearRecentSearches = usePrefsStore((state) => state.clearRecentSearches);
  const lowDataMode = usePrefsStore((state) => state.lowDataMode);
  const rootRef = useRef<HTMLDivElement>(null);
  const [compactPlaceholder, setCompactPlaceholder] = useState(false);

  useEffect(() => {
    if (!integrated) return;
    const media = window.matchMedia("(max-width: 1279px)");
    const update = () => setCompactPlaceholder(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [integrated]);

  const productSuggestions = useMemo(
    () => suggestProducts(products, query, locale, 5),
    [query, locale],
  );
  const brandSuggestions = useMemo(() => suggestBrands(products, query), [query]);
  const categorySuggestions = useMemo(
    () => suggestCategories(query, locale),
    [query, locale],
  );

  const rows = useMemo(() => {
    if (!query.trim()) return [];
    return [
      ...categorySuggestions.map((item) => ({
        key: `c-${item.slug}`,
        href: `/search?category=${item.slug}&q=${encodeURIComponent(query.trim())}`,
        label: item.label,
        kind: "category" as const,
      })),
      ...brandSuggestions.map((brand) => ({
        key: `b-${brand}`,
        href: `/search?brand=${encodeURIComponent(brand)}&q=${encodeURIComponent(query.trim())}`,
        label: brand,
        kind: "brand" as const,
      })),
      ...productSuggestions.map((product) => ({
        key: product.id,
        href: `/product/${product.slug}`,
        label: localize(product.name, locale),
        kind: "product" as const,
        product,
      })),
    ];
  }, [brandSuggestions, categorySuggestions, locale, productSuggestions, query]);

  useEffect(() => {
    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    return () => document.removeEventListener("mousedown", onPointer);
  }, []);

  function go(href: string, label: string) {
    addRecentSearch(label);
    setOpen(false);
    router.push(href);
  }

  function submit(event?: FormEvent) {
    event?.preventDefault();
    const value = query.trim();
    if (!value) return;
    const params = new URLSearchParams();
    params.set("q", value);
    addRecentSearch(value);
    setOpen(false);
    if (localMart) params.set("mart", "1");
    router.push(localMart ? `/local-mart?${params.toString()}` : `/search?${params.toString()}`);
  }

  return (
    <div ref={rootRef} className="relative w-full">
      <form
        onSubmit={submit}
        className={cn(
          "flex w-full overflow-hidden rounded-[8px] border border-line bg-white",
          integrated ? "h-[46px]" : compact ? "h-10" : "h-[46px]",
        )}
      >
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" strokeWidth={1.75} />
          <input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={(event) => {
              if (!open) return;
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setActive((value) => Math.min(rows.length - 1, value + 1));
              }
              if (event.key === "ArrowUp") {
                event.preventDefault();
                setActive((value) => Math.max(0, value - 1));
              }
              if (event.key === "Escape") setOpen(false);
              if (event.key === "Enter" && rows[active] && query.trim()) {
                event.preventDefault();
                go(rows[active].href, rows[active].label);
              }
            }}
            placeholder={
              compact || compactPlaceholder
                ? t("searchPlaceholderShort")
                : t("searchPlaceholder")
            }
            aria-label={t("searchPlaceholder")}
            aria-autocomplete="list"
            aria-controls="zg-search-suggestions"
            className="h-full w-full bg-transparent py-1 pl-9 pr-8 text-[15px] text-charcoal outline-none"
          />
          {query ? (
            <button
              type="button"
              aria-label={common("close")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-muted"
              onClick={() => setQuery("")}
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>
        {hideSubmit ? (
          <button type="submit" className="sr-only">
            {t("searchAction")}
          </button>
        ) : (
          <button
            type="submit"
            className={cn(
              "h-full bg-primary text-sm font-semibold text-white transition-colors duration-150 hover:bg-primary-hover",
              compact ? "px-3" : "px-5",
            )}
          >
            {t("searchAction")}
          </button>
        )}
      </form>
      {open ? (
        <div
          id="zg-search-suggestions"
          role="listbox"
          className="absolute z-40 mt-1 max-h-[70vh] w-full overflow-y-auto rounded-[10px] border border-line bg-white p-3 transition-opacity duration-150"
        >
          {query.trim() ? (
            <div className="space-y-2">
              {rows.length ? (
                rows.map((row, index) => (
                  <button
                    key={row.key}
                    type="button"
                    role="option"
                    aria-selected={index === active}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-[6px] px-2 py-1.5 text-left text-sm",
                      index === active ? "bg-soft-red" : "hover:bg-background",
                    )}
                    onMouseEnter={() => setActive(index)}
                    onClick={() => go(row.href, row.label)}
                  >
                    {row.kind === "product" && row.product && !lowDataMode ? (
                      <span className="relative h-10 w-10 overflow-hidden rounded-[6px] bg-background">
                        <ProductPhoto src={productImage(row.product)} alt="" sizes="40px" />
                      </span>
                    ) : (
                      <span className="w-16 shrink-0 text-[11px] uppercase tracking-wide text-muted">
                        {row.kind === "brand" ? catalog("brand") : catalog("filters")}
                      </span>
                    )}
                    <span className="min-w-0 flex-1 truncate">
                      {highlight(row.label, query)}
                    </span>
                    {row.kind === "product" && row.product ? (
                      <span className="text-xs font-semibold">
                        {formatMmk(row.product.sellingPriceMmk, locale)}
                      </span>
                    ) : null}
                  </button>
                ))
              ) : (
                <p className="text-sm text-muted">{catalog("noSuggestions")}</p>
              )}
              <button
                type="button"
                className="text-sm font-medium text-primary"
                onClick={() => submit()}
              >
                {catalog("searchFor", { query: query.trim() })}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {recent.length ? (
                <div>
                  <div className="mb-1 flex items-center justify-between">
                    <p className="text-xs font-medium text-muted">{catalog("recent")}</p>
                    <button
                      type="button"
                      className="text-xs text-primary"
                      onClick={clearRecentSearches}
                    >
                      {catalog("clearHistory")}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recent.map((item) => (
                      <button
                        key={item}
                        type="button"
                        className="rounded-[6px] bg-soft-red px-2 py-1 text-xs"
                        onClick={() => {
                          setQuery(item);
                          addRecentSearch(item);
                          router.push(`/search?q=${encodeURIComponent(item)}`);
                        }}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              {recentProductIds.length ? (
                <div>
                  <p className="mb-2 text-xs font-medium text-muted">{catalog("recentlyViewed")}</p>
                  <div className="flex gap-2 overflow-x-auto">
                    {recentProductIds.slice(0, 6).map((id) => {
                      const product = products.find((item) => item.id === id);
                      if (!product) return null;
                      return (
                        <button
                          key={id}
                          type="button"
                          className="w-16 shrink-0 text-left"
                          onClick={() => go(`/product/${product.slug}`, localize(product.name, locale))}
                        >
                          <span className="relative block h-16 w-16 overflow-hidden rounded-[8px] bg-background">
                            <ProductPhoto src={productImage(product)} alt="" sizes="64px" />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}
              <div>
                <p className="mb-1 text-xs font-medium text-muted">{catalog("suggestedCategories")}</p>
                <div className="flex flex-wrap gap-2">
                  {browseCategories.filter((item) => item.slug !== "for-you").slice(0, 6).map((item) => (
                    <button
                      key={item.slug}
                      type="button"
                      className="rounded-[6px] border border-line px-2 py-1 text-xs"
                      onClick={() => router.push(`/categories?category=${item.slug}`)}
                    >
                      {localize(item.shortName, locale)}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-1 text-xs font-medium text-muted">{catalog("popular")}</p>
                <div className="flex flex-wrap gap-2">
                  {popularSearches.map((item) => {
                    const label = locale === "en" ? item.en : item.my;
                    return (
                      <button
                        key={item.en}
                        type="button"
                        className="rounded-[6px] border border-line px-2 py-1 text-xs"
                        onClick={() => {
                          addRecentSearch(label);
                          router.push(`/search?q=${encodeURIComponent(label)}`);
                        }}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
          <button
            type="button"
            className="mt-3 text-xs text-muted"
            onClick={() => setOpen(false)}
          >
            {common("close")}
          </button>
        </div>
      ) : null}
    </div>
  );
}
