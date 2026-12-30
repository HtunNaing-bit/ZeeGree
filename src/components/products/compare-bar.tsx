"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { products } from "@/data/products";
import { useCompareStore } from "@/stores/compare-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { Link, usePathname } from "@/i18n/navigation";

export function CompareBar() {
  const t = useTranslations("Product");
  const pathname = usePathname();
  const hydrated = useHydrated();
  const ids = useCompareStore((state) => state.ids);
  const clear = useCompareStore((state) => state.clear);
  const [dismissedFor, setDismissedFor] = useState("");
  const signature = ids.join(",");
  const purchaseFlow =
    pathname.startsWith("/product/") ||
    pathname.startsWith("/checkout") ||
    pathname.startsWith("/payment");

  if (!hydrated || ids.length === 0 || purchaseFlow || dismissedFor === signature) {
    return null;
  }

  const items = ids
    .map((id) => products.find((product) => product.id === id))
    .filter((product) => product != null);

  return (
    <div className="fixed inset-x-0 bottom-3 z-20 px-3 md:bottom-4">
      <div className="zg-container flex items-center justify-between gap-3 rounded-[10px] border border-line bg-white px-3 py-2 text-sm">
        <p>{t("compareCount", { count: items.length })}</p>
        <div className="flex items-center gap-2">
          <button type="button" className="text-muted" onClick={clear}>
            {t("clearCompare")}
          </button>
          <Link href="/compare" className="font-medium text-primary">
            {t("compare")}
          </Link>
          <button
            type="button"
            aria-label={t("dismissCompare")}
            className="flex h-8 w-8 items-center justify-center rounded-[8px] text-muted hover:bg-background"
            onClick={() => setDismissedFor(signature)}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
