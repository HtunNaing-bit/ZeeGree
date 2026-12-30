"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Heart, Share2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import type { CustomerProduct } from "@/types/product";
import { localize, type Locale } from "@/types/locale";
import { formatMmk } from "@/lib/money";
import { calculateDeposit } from "@/lib/deposit";
import { estimateGroupedShippingMmk, fulfillmentGroup, groupedShippingTotal } from "@/lib/fulfillment";
import { relatedProducts, frequentlyViewedTogether } from "@/lib/catalog";
import { productGallery, productImage } from "@/lib/images";
import { ProductPhoto } from "./product-photo";
import { sampleReviews } from "@/data/products";
import { getStore } from "@/data/stores";
import { useCartStore } from "@/stores/cart-store";
import { useWishlistStore } from "@/stores/wishlist-store";
import { usePrefsStore } from "@/stores/prefs-store";
import { useCompareStore } from "@/stores/compare-store";
import { useSessionStore } from "@/stores/session-store";
import { useToastStore } from "@/stores/toast-store";
import { deliveryLocations, isVerifiedDeliveryLocation } from "@/data/locations";
import { Button } from "@/components/ui/button";
import { MenuSelect } from "@/components/ui/menu-select";
import { ProductGrid } from "./product-grid";
import { MadeInRakhineBadge } from "@/components/brand/logo";
import { RecentlyViewed } from "@/components/home/recently-viewed";

export function ProductDetail({ product }: { product: CustomerProduct }) {
  const t = useTranslations("Product");
  const common = useTranslations("Common");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const [imageIndex, setImageIndex] = useState(0);
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [zoom, setZoom] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const addItem = useCartStore((state) => state.addItem);
  const toggleWish = useWishlistStore((state) => state.toggle);
  const locationId = usePrefsStore((state) => state.locationId);
  const setLocation = usePrefsStore((state) => state.setLocation);
  const addRecent = usePrefsStore((state) => state.addRecentProduct);
  const priceAlertIds = usePrefsStore((state) => state.priceAlertIds);
  const togglePriceAlert = usePrefsStore((state) => state.togglePriceAlert);
  const compareToggle = useCompareStore((state) => state.toggle);
  const orders = useSessionStore((state) => state.orders);
  const push = useToastStore((state) => state.push);

  useEffect(() => {
    addRecent(product.id);
  }, [addRecent, product.id]);

  const variant = useMemo(() => {
    return (
      product.variants.find(
        (item) =>
          (product.colors.length === 0 || item.color === color) &&
          (product.sizes.length === 0 || item.size === size),
      ) ?? product.variants[0]
    );
  }, [product, color, size]);

  const unavailable =
    product.stockStatus === "out-of-stock" ||
    !variant ||
    (variant.inventoryQuantity <= 0 && product.stockStatus !== "preorder");

  const deposit = calculateDeposit({
    orderTotalMmk: product.sellingPriceMmk * quantity,
    depositEligible: product.depositEligible,
    depositPercent: product.depositPercent,
    paymentPlan: product.depositEligible ? "deposit" : "full",
  });
  const group = fulfillmentGroup(product);
  const shipping = groupedShippingTotal(
    estimateGroupedShippingMmk({
      groups: [group],
      internationalReadyStock: group === "ready-stock" && product.countryOfOrigin === "IN",
    }),
  );
  const location = deliveryLocations.find((item) => item.id === locationId);
  const reviews = sampleReviews.filter((review) => review.productId === product.id);
  const store = product.storeSlug ? getStore(product.storeSlug) : undefined;
  const previouslyOrdered = orders.some((order) =>
    order.items.some((item) => item.productId === product.id),
  );
  const alertOn = priceAlertIds.includes(product.id);

  function addToCart() {
    if (!variant || unavailable) return;
    addRecent(product.id);
    addItem({
      productId: product.id,
      slug: product.slug,
      variantId: variant.id,
      quantity,
      color: variant.color,
      size: variant.size,
    });
    push(t("added"));
  }

  return (
    <div className="zg-container py-4 pb-24 md:pb-4">
      <div className="grid gap-4 bg-white p-3 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)_280px]">
        <div>
          <button
            type="button"
            className="relative aspect-square w-full overflow-hidden rounded-[10px] bg-background"
            onClick={() => setZoom((value) => !value)}
            onTouchStart={(event) => setTouchStart(event.changedTouches[0]?.clientX ?? null)}
            onTouchEnd={(event) => {
              if (touchStart == null || productGallery(product).length < 2) return;
              const delta = (event.changedTouches[0]?.clientX ?? touchStart) - touchStart;
              if (Math.abs(delta) < 40) return;
              setImageIndex((current) =>
                delta < 0
                  ? (current + 1) % productGallery(product).length
                  : (current + productGallery(product).length - 1) % productGallery(product).length,
              );
              setTouchStart(null);
            }}
          >
            <ProductPhoto
              src={productGallery(product)[imageIndex] ?? productGallery(product)[0] ?? productImage(product)}
              alt={localize(product.name, locale)}
              sizes="(max-width: 1024px) 100vw, 40vw"
              preload
              className={zoom ? "scale-125" : undefined}
            />
          </button>
          <div className="mt-2 flex gap-2 overflow-x-auto">
            {productGallery(product).map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setImageIndex(index)}
                className={`relative h-14 w-14 overflow-hidden rounded-[6px] border ${
                  index === imageIndex ? "border-primary" : "border-line"
                }`}
              >
                <Image src={image} alt="" fill className="object-cover" sizes="64px" />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {product.isLocal ? (
            <MadeInRakhineBadge label={common("madeInRakhine")} />
          ) : null}
          <div className="flex items-start justify-between gap-3">
            <h1 className="text-2xl font-semibold leading-snug">
              {localize(product.name, locale)}
            </h1>
            <button
              type="button"
              aria-label={t("wishlist")}
              className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-line bg-white md:hidden"
              onClick={() => toggleWish(product.id)}
            >
              <Heart className="h-5 w-5" />
            </button>
          </div>
          <p className="text-sm text-muted">
            {product.rating.toFixed(1)} · {t("reviews", { count: product.reviewCount })}
          </p>
          <div className="lg:hidden">
            <p className={product.discountPercent ? "text-[22px] font-semibold text-primary" : "text-[22px] font-semibold text-charcoal"}>
              {formatMmk(product.sellingPriceMmk, locale)}
            </p>
            {product.originalPriceMmk ? (
              <p className="text-sm text-muted">
                <span className="line-through">
                  {formatMmk(product.originalPriceMmk, locale)}
                </span>{" "}
                {product.discountPercent ? `-${product.discountPercent}%` : null}
              </p>
            ) : null}
          </div>
          {product.originalPriceMmk ? (
            <p className="hidden text-sm text-muted lg:block">
              <span className="line-through">
                {formatMmk(product.originalPriceMmk, locale)}
              </span>{" "}
              {product.discountPercent ? `-${product.discountPercent}%` : null}
            </p>
          ) : null}
          <p className="text-sm">
            {group === "local-mart"
              ? t("localMart")
              : product.stockStatus === "ready"
                ? t("readyStock")
                : product.stockStatus === "preorder"
                  ? t("preorder")
                  : t("outOfStock")}
          </p>
          <p className="text-sm leading-6 text-muted">{localize(product.description, locale)}</p>

          {product.colors.length ? (
            <div>
              <p className="mb-2 text-sm font-medium">{t("color")}</p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setColor(item)}
                    className={`rounded-[8px] border px-3 py-1.5 text-sm ${
                      color === item ? "border-primary bg-soft-red" : "border-line bg-white"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {product.sizes.length ? (
            <div>
              <p className="mb-2 text-sm font-medium">{t("size")}</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSize(item)}
                    className={`rounded-[8px] border px-3 py-1.5 text-sm ${
                      size === item ? "border-primary bg-soft-red" : "border-line bg-white"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="flex flex-wrap gap-3 text-sm">
            <button
              type="button"
              className="inline-flex items-center gap-1 text-ocean"
              onClick={async () => {
                await navigator.clipboard.writeText(window.location.href);
                push(t("copiedLink"));
              }}
            >
              <Share2 className="h-4 w-4" />
              {t("share")}
            </button>
            <button
              type="button"
              className="text-ocean"
              onClick={() => {
                const result = compareToggle(product.id);
                if (!result.ok) push(t("compareLimit"));
                else push(result.reason === "added" ? t("compareAdded") : t("compareRemoved"));
              }}
            >
              {t("compare")}
            </button>
            <button
              type="button"
              className="text-ocean"
              onClick={() => {
                togglePriceAlert(product.id);
                push(alertOn ? t("priceAlertOff") : t("priceAlertOn"));
              }}
            >
              {alertOn ? t("priceAlertOn") : t("priceAlert")}
            </button>
            {previouslyOrdered ? (
              <button type="button" className="text-ocean" onClick={addToCart}>
                {t("buyAgain")}
              </button>
            ) : null}
            <Link href={`/support/chat?product=${product.slug}`} className="text-ocean">
              {t("askSupport")}
            </Link>
          </div>

          <section>
            <h2 className="mb-2 font-semibold">{t("description")}</h2>
            <p className="text-sm leading-7">{localize(product.description, locale)}</p>
          </section>
          <section>
            <h2 className="mb-2 font-semibold">{t("specs")}</h2>
            <dl className="space-y-2 text-sm">
              {product.specifications.map((spec) => (
                <div key={spec.label.en} className="flex justify-between gap-4">
                  <dt className="text-muted">{localize(spec.label, locale)}</dt>
                  <dd>{localize(spec.value, locale)}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section>
            <h2 className="mb-2 font-semibold">{t("seller")}</h2>
            {store ? (
              <div className="text-sm">
                <Link href={`/store/${store.slug}`} className="font-medium text-navy">
                  {localize(store.name, locale)}
                </Link>
                <p className="text-muted">{localize(store.location, locale)}</p>
              </div>
            ) : (
              <p className="text-sm text-muted">ZeeGree</p>
            )}
          </section>
          <section>
            <h2 className="mb-2 font-semibold">{t("customerReviews")}</h2>
            <p className="mb-3 text-xs text-muted">{t("sampleReviews")}</p>
            <div className="space-y-3">
              {(reviews.length ? reviews : sampleReviews.slice(0, 2)).map((review) => (
                <article key={review.id} className="border-t border-line pt-3 text-sm">
                  <p className="font-medium">
                    {review.author} · {review.rating}/5
                  </p>
                  <p>{localize(review.title, locale)}</p>
                  <p className="text-muted">{localize(review.body, locale)}</p>
                </article>
              ))}
            </div>
          </section>
        </div>

        <aside className="h-fit rounded-[8px] border border-line bg-white p-3 lg:sticky lg:top-[128px]">
          <p className={product.discountPercent ? "text-xl font-semibold text-primary" : "text-xl font-semibold text-charcoal"}>{formatMmk(product.sellingPriceMmk * quantity, locale)}</p>
          <label className="mt-3 block text-sm">
            <span className="mb-1 block text-muted">{t("deliveryLocation")}</span>
            <MenuSelect
              label={t("deliveryLocation")}
              value={locationId}
              options={deliveryLocations.map((item) => ({
                value: item.id,
                label: locale === "en" ? item.name.en : item.name.my,
              }))}
              onChange={setLocation}
            />
          </label>
          <div className="mt-3 flex items-center gap-3">
            <span className="text-sm font-medium">{t("quantity")}</span>
            <button
              type="button"
              className="h-8 w-8 rounded-[6px] border border-line"
              onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            >
              -
            </button>
            <span>{quantity}</span>
            <button
              type="button"
              className="h-8 w-8 rounded-[6px] border border-line"
              onClick={() =>
                setQuantity((value) =>
                  Math.min(value + 1, Math.max(1, variant?.inventoryQuantity || 1)),
                )
              }
            >
              +
            </button>
          </div>
          <div className="mt-3 space-y-1 text-sm">
            <p>
              {location && isVerifiedDeliveryLocation(location.id)
                ? `${t("estimatedDelivery")}: ${t("delivery", { min: product.deliveryDaysMin, max: product.deliveryDaysMax })}`
                : t("coveragePending")}
            </p>
            <p>
              {t("shippingEstimate")}: {formatMmk(shipping, locale)}
            </p>
            {product.depositEligible ? (
              <>
                <p>
                  {t("deposit")} {product.depositPercent}% · {t("payNow")}{" "}
                  {formatMmk(deposit.payNowMmk, locale)}
                </p>
                <p>
                  {t("remaining")}: {formatMmk(deposit.remainingBalanceMmk, locale)}
                </p>
              </>
            ) : (
              <p>{t("fullPaymentOnly")}</p>
            )}
          </div>
          <div className="mt-3 hidden flex-col gap-2 md:flex">
            <Button onClick={addToCart} disabled={unavailable}>
              {t("addToCart")}
            </Button>
            <Button
              variant="secondary"
              disabled={unavailable}
              onClick={() => {
                addToCart();
                router.push("/checkout");
              }}
            >
              {t("buyNow")}
            </Button>
            <Button variant="ghost" onClick={() => toggleWish(product.id)}>
              <Heart className="h-4 w-4" />
              {t("wishlist")}
            </Button>
            <Link href={`/support/chat?product=${product.slug}`} className="text-center text-sm text-ocean">
              {t("contactSupport")}
            </Link>
          </div>
          {unavailable ? (
            <p className="mt-2 text-sm text-error">{t("unavailableVariant")}</p>
          ) : null}
        </aside>
      </div>

      <section className="mt-4 bg-white p-3">
        <h2 className="mb-2 font-semibold">{t("returns")}</h2>
        <p className="text-sm">{product.returnEligible ? t("returnYes") : t("returnNo")}</p>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-lg font-semibold">{t("related")}</h2>
        <ProductGrid products={relatedProducts(product)} />
      </section>
      <section className="mt-8">
        <h2 className="mb-3 text-lg font-semibold">{t("together")}</h2>
        <ProductGrid products={frequentlyViewedTogether(product)} />
      </section>
      <div className="mt-8">
        <RecentlyViewed />
      </div>

      <div
        className="fixed inset-x-0 bottom-0 z-30 grid w-full max-w-full gap-1.5 overflow-hidden border-t border-line bg-white p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] md:hidden"
        style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}
      >
        <Link
          href={`/support/chat?product=${product.slug}`}
          className="flex min-h-11 w-full min-w-0 items-center justify-center rounded-[8px] border border-line px-1 text-center text-[11px] leading-snug"
        >
          {t("chat")}
        </Link>
        <Button className="h-auto min-h-11 w-full min-w-0 whitespace-normal px-1 text-[11px] leading-snug" onClick={addToCart} disabled={unavailable}>
          {t("addToCart")}
        </Button>
        <Button
          className="h-auto min-h-11 w-full min-w-0 whitespace-normal px-1 text-[11px] leading-snug"
          variant="secondary"
          disabled={unavailable}
          onClick={() => {
            addToCart();
            router.push("/checkout");
          }}
        >
          {t("buyNow")}
        </Button>
      </div>
    </div>
  );
}
