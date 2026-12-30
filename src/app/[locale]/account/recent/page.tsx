"use client";

import { useTranslations } from "next-intl";
import { products } from "@/data/products";
import { ProductGrid } from "@/components/products/product-grid";
import { usePrefsStore } from "@/stores/prefs-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { Link } from "@/i18n/navigation";

export default function RecentPage() {
  const t = useTranslations("Account");
  const empty = useTranslations("Empty");
  const nav = useTranslations("Nav");
  const hydrated = useHydrated();
  const ids = usePrefsStore((state) => state.recentProductIds);
  const items = ids
    .map((id) => products.find((product) => product.id === id))
    .filter((product) => product != null);

  return (
    <div className="zg-container py-6">
      <h1 className="mb-4 text-2xl font-semibold">{t("recent")}</h1>
      {!hydrated ? null : items.length ? (
        <ProductGrid products={items} />
      ) : (
        <div>
          <p className="text-sm text-muted">{empty("recent")}</p>
          <Link href="/" className="mt-3 inline-block text-sm text-primary">
            {nav("home")}
          </Link>
        </div>
      )}
    </div>
  );
}
