"use client";

import { Heart, Star } from "lucide-react";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { formatMmk } from "@/lib/money";
import { cn } from "@/lib/utils";
import { productImage } from "@/lib/images";
import { useWishlistStore } from "@/stores/wishlist-store";
import { usePrefsStore } from "@/stores/prefs-store";
import { useCartStore } from "@/stores/cart-store";
import { useToastStore } from "@/stores/toast-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { localize, type Locale } from "@/types/locale";
import type { CustomerProduct } from "@/types/product";
import { QuickView } from "./quick-view";
import { ProductPhoto } from "./product-photo";
import { fulfillmentGroup } from "@/lib/fulfillment";

function needsVariantChoice(product: CustomerProduct) {
  return product.colors.length > 1 || product.sizes.length > 1;
}

export function ProductCard({
  product,
  compact = false,
}: {
  product: CustomerProduct;
  compact?: boolean;
}) {
  const t = useTranslations("Product");
  const locale = useLocale() as Locale;
  const hydrated = useHydrated();
  const wished = useWishlistStore((state) => state.ids.includes(product.id));
  const lowDataMode = usePrefsStore((state) => state.lowDataMode);
  const toggle = useWishlistStore((state) => state.toggle);
  const addItem = useCartStore((state) => state.addItem);
  const push = useToastStore((state) => state.push);
  const [quickOpen, setQuickOpen] = useState(false);
  const name = localize(product.name, locale);
  const group = fulfillmentGroup(product);
  const image = productImage(product);
  const discounted = Boolean(product.discountPercent && product.originalPriceMmk);

  function addToCart() {
    if (needsVariantChoice(product)) {
      setQuickOpen(true);
      return;
    }
    const variant = product.variants[0];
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
  }

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-square overflow-hidden rounded-[8px] bg-[#F7F7F7]">
        <Link href={`/product/${product.slug}`} className="absolute inset-0">
          <ProductPhoto
            src={image}
            alt={name}
            sizes="(max-width: 768px) 50vw, (max-width: 1280px) 20vw, 14vw"
            quality={lowDataMode ? 40 : 75}
          />
        </Link>
        {discounted ? (
          <span className="absolute left-2 top-2 rounded-[4px] bg-white/95 px-1.5 py-0.5 text-[11px] font-medium text-primary">
            -{product.discountPercent}%
          </span>
        ) : null}
        <button
          type="button"
          aria-label={t("wishlist")}
          onClick={() => toggle(product.id)}
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-charcoal transition-colors duration-150 hover:text-primary"
        >
          <Heart
            className={cn(
              "h-4 w-4",
              hydrated && wished ? "fill-primary text-primary" : "text-charcoal",
            )}
          />
        </button>
        <div className="absolute inset-x-2 bottom-2 hidden gap-2 md:pointer-events-none md:flex md:translate-y-1 md:opacity-0 md:transition md:duration-150 md:group-hover:pointer-events-auto md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:pointer-events-auto md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100">
          <button
            type="button"
            className="h-9 flex-1 rounded-[6px] bg-white text-[13px] text-charcoal"
            onClick={() => setQuickOpen(true)}
          >
            {t("quickView")}
          </button>
          <button
            type="button"
            className="h-9 flex-1 rounded-[6px] bg-primary text-[13px] font-medium text-white hover:bg-primary-hover"
            onClick={addToCart}
          >
            {t("addToCart")}
          </button>
        </div>
      </div>
      <div className={cn("flex flex-1 flex-col pt-2.5", compact ? "md:pt-2.5" : "md:pt-3")}>
        <Link href={`/product/${product.slug}`}>
          <h3 className="line-clamp-2 min-h-[2.5rem] text-[13px] font-medium leading-5 text-charcoal md:min-h-[2.75rem] md:text-[15px]">
            {name}
          </h3>
        </Link>
        <p
          className={cn(
            "mt-1 text-[16px] font-semibold leading-6 md:text-[18px]",
            discounted ? "text-primary" : "text-charcoal",
          )}
        >
          {formatMmk(product.sellingPriceMmk, locale)}
        </p>
        {product.originalPriceMmk ? (
          <p className="text-[12px] text-muted line-through md:text-[13px]">
            {formatMmk(product.originalPriceMmk, locale)}
          </p>
        ) : (
          <p className="h-[18px]" />
        )}
        <p className="mt-1 flex items-center gap-1 text-[12px] text-muted">
          <Star className="h-3.5 w-3.5 fill-charcoal text-charcoal" />
          {product.rating.toFixed(1)} ({product.reviewCount})
        </p>
        <p className="mt-1 text-[12px] leading-4 text-muted md:text-[13px]">
          {group === "local-mart"
            ? t("localMart")
            : product.stockStatus === "ready"
              ? t("readyStock")
              : product.stockStatus === "preorder"
                ? t("preorder")
                : t("outOfStock")}
          {" · "}
          {t("delivery", {
            min: product.deliveryDaysMin,
            max: product.deliveryDaysMax,
          })}
        </p>
      </div>
      {quickOpen ? <QuickView product={product} onClose={() => setQuickOpen(false)} /> : null}
    </article>
  );
}
