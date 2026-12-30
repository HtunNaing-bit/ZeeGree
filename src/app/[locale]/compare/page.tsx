"use client";

import { ProductPhoto } from "@/components/products/product-photo";
import { useLocale, useTranslations } from "next-intl";
import { products } from "@/data/products";
import { useCompareStore } from "@/stores/compare-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { localize, type Locale } from "@/types/locale";
import { formatMmk } from "@/lib/money";
import { productImage } from "@/lib/images";
import { Link } from "@/i18n/navigation";

export default function ComparePage() {
  const t = useTranslations("Product");
  const locale = useLocale() as Locale;
  const hydrated = useHydrated();
  const ids = useCompareStore((state) => state.ids);
  const remove = useCompareStore((state) => state.remove);
  const items = ids
    .map((id) => products.find((product) => product.id === id))
    .filter((product) => product != null);
  const categories = new Set(items.map((item) => item.category));

  if (!hydrated) return <div className="zg-container py-8">{t("compare")}</div>;

  return (
    <div className="zg-container py-6">
      <h1 className="mb-4 text-2xl font-semibold">{t("compare")}</h1>
      {items.length === 0 ? (
        <p className="text-sm text-muted">{t("compareEmpty")}</p>
      ) : (
        <>
          {categories.size > 1 ? (
            <p className="mb-3 text-sm text-warning">{t("compareMismatch")}</p>
          ) : null}
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {items.map((product) => (
              <article key={product.id} className="rounded-[8px] border border-line bg-white p-3">
                <div className="relative mb-2 aspect-square">
                  <ProductPhoto src={productImage(product)} alt="" sizes="240px" />
                </div>
                <Link href={`/product/${product.slug}`} className="text-sm font-medium">
                  {localize(product.name, locale)}
                </Link>
                <p className="mt-1 font-semibold">{formatMmk(product.sellingPriceMmk, locale)}</p>
                <p className="text-xs text-muted">
                  {product.rating.toFixed(1)} · {product.brand}
                </p>
                <p className="text-xs text-muted">
                  {product.countryOfOrigin === "IN" ? t("india") : t("myanmar")}
                </p>
                <button
                  type="button"
                  className="mt-2 text-xs text-primary"
                  onClick={() => remove(product.id)}
                >
                  {t("removeCompare")}
                </button>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
