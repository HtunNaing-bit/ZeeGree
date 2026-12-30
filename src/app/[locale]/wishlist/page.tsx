"use client";

import { useTranslations } from "next-intl";
import { products } from "@/data/products";
import { ProductGrid } from "@/components/products/product-grid";
import { useWishlistStore } from "@/stores/wishlist-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { Link } from "@/i18n/navigation";

export default function WishlistPage() {
  const t = useTranslations("Nav");
  const empty = useTranslations("Empty");
  const hydrated = useHydrated();
  const ids = useWishlistStore((state) => state.ids);
  const items = products.filter((product) => ids.includes(product.id));

  return (
    <div className="zg-container py-6">
      <h1 className="mb-4 text-2xl font-semibold">{t("wishlist")}</h1>
      {!hydrated ? null : items.length ? (
        <ProductGrid products={items} />
      ) : (
        <div>
          <p className="text-sm text-muted">{empty("wishlist")}</p>
          <Link href="/" className="mt-3 inline-block text-sm text-primary">
            {t("home")}
          </Link>
        </div>
      )}
    </div>
  );
}
