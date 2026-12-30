"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { products } from "@/data/products";
import { filterProducts } from "@/lib/search";
import { ProductGrid } from "@/components/products/product-grid";
import { Input } from "@/components/ui/input";
import type { Locale } from "@/types/locale";

export function StoreCatalog({ storeSlug }: { storeSlug: string }) {
  const t = useTranslations("LocalMart");
  const locale = useLocale() as Locale;
  const [query, setQuery] = useState("");
  const catalog = useMemo(
    () =>
      filterProducts(
        products.filter((product) => product.storeSlug === storeSlug),
        { query: query || undefined },
        locale,
      ),
    [locale, query, storeSlug],
  );

  return (
    <div>
      <Input
        className="mb-3 max-w-md"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={t("storeSearch")}
        aria-label={t("storeSearch")}
      />
      {catalog.length ? (
        <ProductGrid products={catalog} />
      ) : (
        <p className="text-sm text-muted">{t("storeEmpty")}</p>
      )}
    </div>
  );
}
