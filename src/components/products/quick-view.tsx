"use client";

import { ProductPhoto } from "./product-photo";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { CustomerProduct } from "@/types/product";
import { localize, type Locale } from "@/types/locale";
import { formatMmk } from "@/lib/money";
import { productImage } from "@/lib/images";
import { useCartStore } from "@/stores/cart-store";
import { useToastStore } from "@/stores/toast-store";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export function QuickView({
  product,
  onClose,
}: {
  product: CustomerProduct;
  onClose: () => void;
}) {
  const t = useTranslations("Product");
  const locale = useLocale() as Locale;
  const addItem = useCartStore((state) => state.addItem);
  const push = useToastStore((state) => state.push);
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes[0]);
  const variant =
    product.variants.find(
      (item) =>
        (product.colors.length === 0 || item.color === color) &&
        (product.sizes.length === 0 || item.size === size),
    ) ?? product.variants[0];

  function add() {
    if (!variant) return;
    addItem({
      productId: product.id,
      slug: product.slug,
      variantId: variant.id,
      quantity: 1,
      color: variant.color,
      size: variant.size,
    });
    push(t("added"));
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-charcoal/40 p-0 md:items-center md:p-4">
      <button type="button" className="absolute inset-0" aria-label={t("closeQuickView")} onClick={onClose} />
      <div className="relative grid w-full max-w-3xl gap-4 rounded-t-[16px] bg-white p-4 pb-[calc(16px+env(safe-area-inset-bottom))] md:grid-cols-2 md:rounded-[12px] md:pb-4">
        <div className="relative aspect-square bg-[#f4f5f7]">
          <ProductPhoto
            src={productImage(product)}
            alt={localize(product.name, locale)}
            sizes="360px"
          />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-charcoal">{localize(product.name, locale)}</h2>
          <p className="mt-2 text-xl font-semibold">{formatMmk(product.sellingPriceMmk, locale)}</p>
          {product.colors.length > 1 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {product.colors.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setColor(item)}
                  className={`rounded-[6px] border px-2 py-1 text-sm ${
                    color === item ? "border-primary bg-soft-red" : "border-line"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          ) : null}
          {product.sizes.length > 1 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSize(item)}
                  className={`rounded-[6px] border px-2 py-1 text-sm ${
                    size === item ? "border-primary bg-soft-red" : "border-line"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-2">
            <Button onClick={add}>{t("addToCart")}</Button>
            <Link href={`/product/${product.slug}`}>
              <Button variant="secondary">{t("viewDetails")}</Button>
            </Link>
            <Button variant="ghost" onClick={onClose}>
              {t("closeQuickView")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
