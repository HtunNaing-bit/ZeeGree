"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { getProductById } from "@/data/products";
import { calculateCartTotals } from "@/lib/cart-math";
import {
  estimateGroupedShippingMmk,
  fulfillmentGroup,
  groupDeliveryDays,
  groupedShippingTotal,
  type FulfillmentGroup,
} from "@/lib/fulfillment";
import { couponDiscountMmk } from "@/lib/coupons";
import { calculateDeposit } from "@/lib/deposit";
import { formatMmk } from "@/lib/money";
import { productImage } from "@/lib/images";
import { ProductPhoto } from "@/components/products/product-photo";
import { localize, type Locale } from "@/types/locale";
import { useCartStore } from "@/stores/cart-store";
import { MenuSelect } from "@/components/ui/menu-select";
import { useHydrated } from "@/hooks/use-hydrated";
import { useToastStore } from "@/stores/toast-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const GROUP_ORDER: FulfillmentGroup[] = ["local-mart", "ready-stock", "india-preorder"];

export function CartView() {
  const t = useTranslations("Cart");
  const productT = useTranslations("Product");
  const locale = useLocale() as Locale;
  const hydrated = useHydrated();
  const items = useCartStore((state) => state.items);
  const couponCode = useCartStore((state) => state.couponCode);
  const setCoupon = useCartStore((state) => state.setCoupon);
  const toggleSelected = useCartStore((state) => state.toggleSelected);
  const toggleSelectAll = useCartStore((state) => state.toggleSelectAll);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const restoreLastRemoved = useCartStore((state) => state.restoreLastRemoved);
  const saveForLater = useCartStore((state) => state.saveForLater);
  const moveToCart = useCartStore((state) => state.moveToCart);
  const changeVariant = useCartStore((state) => state.changeVariant);
  const push = useToastStore((state) => state.push);
  const [draftCoupon, setDraftCoupon] = useState(couponCode);

  const active = items.filter((item) => !item.savedForLater);
  const saved = items.filter((item) => item.savedForLater);

  const grouped = useMemo(() => {
    const buckets: Record<FulfillmentGroup, typeof active> = {
      "local-mart": [],
      "ready-stock": [],
      "india-preorder": [],
    };
    for (const item of active) {
      const product = getProductById(item.productId);
      if (!product) continue;
      buckets[fulfillmentGroup(product)].push(item);
    }
    return buckets;
  }, [active]);

  const totals = useMemo(() => {
    const lines = active.map((item) => {
      const product = getProductById(item.productId);
      return {
        unitPriceMmk: product?.sellingPriceMmk ?? 0,
        quantity: item.quantity,
        selected: item.selected,
      };
    });
    const selectedProducts = active
      .filter((item) => item.selected)
      .map((item) => getProductById(item.productId))
      .filter((product) => product != null);
    const fees = estimateGroupedShippingMmk({
      groups: selectedProducts.map((product) => fulfillmentGroup(product)),
      internationalReadyStock: selectedProducts.some(
        (product) =>
          fulfillmentGroup(product) === "ready-stock" && product.countryOfOrigin === "IN",
      ),
    });
    const subtotal = calculateCartTotals({ lines }).subtotalMmk;
    const discount = couponDiscountMmk(couponCode, subtotal);
    return {
      ...calculateCartTotals({
        lines,
        discountMmk: discount,
        shippingMmk: groupedShippingTotal(fees),
      }),
      fees,
    };
  }, [active, couponCode]);

  const depositEligible = active
    .filter((item) => item.selected)
    .every((item) => getProductById(item.productId)?.depositEligible);
  const deposit = calculateDeposit({
    orderTotalMmk: totals.totalMmk,
    depositEligible: active.some((item) => item.selected) && depositEligible,
    depositPercent: 30,
    paymentPlan: depositEligible ? "deposit" : "full",
  });

  function removeWithUndo(key: string) {
    removeItem(key);
    push(t("removed"), {
      label: t("undo"),
      onClick: () => restoreLastRemoved(),
    });
  }

  if (!hydrated) return <div className="zg-container py-8">{t("title")}</div>;

  if (items.length === 0) {
    return (
      <div className="zg-container py-10">
        <h1 className="text-2xl font-semibold">{t("title")}</h1>
        <p className="mt-3 text-sm text-muted">{t("empty")}</p>
        <Link href="/" className="mt-4 inline-block text-sm text-ocean">
          {t("continue")}
        </Link>
      </div>
    );
  }

  return (
    <div className="zg-container grid gap-4 py-4 pb-28 lg:grid-cols-[1fr_320px] lg:pb-4">
      <div>
        <h1 className="mb-4 text-2xl font-semibold">{t("title")}</h1>
        <label className="mb-3 flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={active.length > 0 && active.every((item) => item.selected)}
            onChange={(event) => toggleSelectAll(event.target.checked)}
          />
          {t("selectAll")}
        </label>
        <div className="space-y-4">
          {GROUP_ORDER.map((group) => {
            const groupItems = grouped[group];
            if (!groupItems.length) return null;
            const days = groupDeliveryDays(group);
            const fee = totals.fees.find((item) => item.group === group);
            return (
              <section key={group} className="rounded-[8px] border border-line bg-white p-3">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-semibold text-navy">{t(group)}</h2>
                  <p className="text-xs text-muted">
                    {productT("delivery", { min: days.min, max: days.max })}
                    {fee ? ` · ${t("shipping")} ${formatMmk(fee.shippingMmk, locale)}` : ""}
                  </p>
                </div>
                <div className="space-y-3">
                  {groupItems.map((item) => {
                    const product = getProductById(item.productId);
                    if (!product) return null;
                    const variant = product.variants.find((entry) => entry.id === item.variantId);
                    return (
                      <article key={item.key} className="flex gap-3">
                        <input
                          type="checkbox"
                          checked={item.selected}
                          onChange={() => toggleSelected(item.key)}
                        />
                        <div className="relative h-20 w-20 overflow-hidden rounded-[8px] bg-background">
                          <ProductPhoto src={productImage(product)} alt="" sizes="80px" />
                        </div>
                        <div className="flex-1">
                          <Link href={`/product/${product.slug}`} className="text-sm font-medium">
                            {localize(product.name, locale)}
                          </Link>
                          <p className="text-xs text-muted">
                            {[item.color, item.size].filter(Boolean).join(" · ")}
                          </p>
                          {product.variants.length > 1 ? (
                            <label className="mt-2 block text-xs">
                              {t("changeVariant")}
                              <div className="mt-1">
                                <MenuSelect
                                  label={t("changeVariant")}
                                  value={item.variantId}
                                  options={product.variants
                                    .filter((entry) => entry.inventoryQuantity > 0)
                                    .map((entry) => ({
                                      value: entry.id,
                                      label:
                                        [entry.color, entry.size].filter(Boolean).join(" · ") ||
                                        entry.sku,
                                    }))}
                                  onChange={(value) => {
                                    const next = product.variants.find((entry) => entry.id === value);
                                    if (!next) return;
                                    changeVariant(item.key, {
                                      variantId: next.id,
                                      color: next.color,
                                      size: next.size,
                                    });
                                  }}
                                />
                              </div>
                            </label>
                          ) : null}
                          <p className="text-sm font-semibold">
                            {formatMmk(product.sellingPriceMmk, locale)}
                          </p>
                          <div className="mt-2 flex items-center gap-2">
                            <button
                              type="button"
                              className="h-8 w-8 rounded-[8px] border border-line"
                              onClick={() =>
                                setQuantity(item.key, item.quantity - 1, variant?.inventoryQuantity ?? 1)
                              }
                            >
                              -
                            </button>
                            <span className="text-sm">{item.quantity}</span>
                            <button
                              type="button"
                              className="h-8 w-8 rounded-[8px] border border-line"
                              onClick={() =>
                                setQuantity(item.key, item.quantity + 1, variant?.inventoryQuantity ?? 1)
                              }
                            >
                              +
                            </button>
                          </div>
                          <div className="mt-2 flex gap-3 text-xs">
                            <button type="button" onClick={() => saveForLater(item.key)}>
                              {t("saveLater")}
                            </button>
                            <button type="button" onClick={() => removeWithUndo(item.key)}>
                              {t("remove")}
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
        {saved.length ? (
          <div className="mt-6">
            <h2 className="mb-3 font-semibold">{t("saved")}</h2>
            {saved.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              return (
                <div key={item.key} className="mb-2 flex items-center justify-between rounded-[8px] border border-line bg-white p-3 text-sm">
                  <span>{localize(product.name, locale)}</span>
                  <button type="button" onClick={() => moveToCart(item.key)}>
                    {t("moveToCart")}
                  </button>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
      <aside className="h-fit bg-white p-4 lg:sticky lg:top-[128px]">
        <div className="flex gap-2">
          <Input
            value={draftCoupon}
            onChange={(event) => setDraftCoupon(event.target.value)}
            placeholder={t("coupon")}
          />
          <Button variant="secondary" onClick={() => setCoupon(draftCoupon)}>
            {t("applyCoupon")}
          </Button>
        </div>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt>{t("subtotal")}</dt>
            <dd>{formatMmk(totals.subtotalMmk, locale)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>{t("discount")}</dt>
            <dd>{formatMmk(totals.discountMmk, locale)}</dd>
          </div>
          {totals.fees.map((fee) => (
            <div key={fee.group} className="flex justify-between text-muted">
              <dt>
                {t("shipping")} · {t(fee.group)}
              </dt>
              <dd>{formatMmk(fee.shippingMmk, locale)}</dd>
            </div>
          ))}
          {totals.fees.length > 1 ? (
            <div className="flex justify-between">
              <dt>{t("shipping")}</dt>
              <dd>{formatMmk(totals.shippingMmk, locale)}</dd>
            </div>
          ) : null}
          <div className="flex justify-between font-semibold">
            <dt>{t("total")}</dt>
            <dd>{formatMmk(totals.totalMmk, locale)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>{t("deposit")}</dt>
            <dd>{formatMmk(deposit.payNowMmk, locale)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>{t("balance")}</dt>
            <dd>{formatMmk(deposit.remainingBalanceMmk, locale)}</dd>
          </div>
        </dl>
        <p className="mt-3 text-xs text-muted">{t("paymentDue")}</p>
        <Link href="/checkout" className="mt-4 hidden md:block">
          <Button className="w-full" disabled={totals.selectedCount === 0}>
            {t("checkout")}
          </Button>
        </Link>
      </aside>
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[12px] text-muted">{t("payNow")}</p>
            <p className="text-[16px] font-semibold">{formatMmk(deposit.payNowMmk, locale)}</p>
          </div>
          <Link href="/checkout">
            <Button disabled={totals.selectedCount === 0}>{t("checkout")}</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
