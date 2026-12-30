"use client";

import { useTranslations } from "next-intl";
import { products } from "@/data/products";
import { usePrefsStore } from "@/stores/prefs-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { ProductGrid } from "@/components/products/product-grid";
import { hasAccurateImage } from "@/lib/images";
import { SectionHeading } from "./section-heading";

export function RecentlyViewed() {
  const t = useTranslations("Home");
  const hydrated = useHydrated();
  const ids = usePrefsStore((state) => state.recentProductIds);
  if (!hydrated || ids.length === 0) return null;
  const items = ids
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is (typeof products)[number] => product != null && hasAccurateImage(product));

  return (
    <section className="bg-white">
      <div className="zg-container py-8">
        <SectionHeading title={t("recentlyViewed")} />
        <ProductGrid products={items} />
      </div>
    </section>
  );
}
