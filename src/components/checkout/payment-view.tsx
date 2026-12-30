"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { paymentAdapters } from "@/adapters/payments/sandbox";
import { SANDBOX_PAYMENT_NOTICE } from "@/adapters/payments/types";
import { getProductById } from "@/data/products";
import { calculateCartTotals } from "@/lib/cart-math";
import {
  estimateGroupedShippingMmk,
  fulfillmentGroup,
  groupedShippingTotal,
} from "@/lib/fulfillment";
import { couponDiscountMmk } from "@/lib/coupons";
import { calculateDeposit } from "@/lib/deposit";
import { formatMmk } from "@/lib/money";
import { productImage } from "@/lib/images";
import { useCartStore } from "@/stores/cart-store";
import { useCheckoutStore } from "@/stores/checkout-store";
import { useSessionStore } from "@/stores/session-store";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import type { DemoOrder } from "@/types/order";
import type { Locale } from "@/types/locale";
import { codEligibleTownships } from "@/data/locations";
import { buildOrderTimeline } from "@/lib/order-timeline";

export function PaymentView() {
  const t = useTranslations("Payment");
  const checkoutT = useTranslations("Checkout");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const couponCode = useCartStore((state) => state.couponCode);
  const clearSelected = useCartStore((state) => state.clearSelected);
  const checkout = useCheckoutStore();
  const addOrder = useSessionStore((state) => state.addOrder);
  const signInDemo = useSessionStore((state) => state.signInDemo);
  const [copied, setCopied] = useState(false);
  const [reference, setReference] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [fileName, setFileName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const selected = items.filter((item) => item.selected && !item.savedForLater);
  const totals = useMemo(() => {
    const lines = selected.map((item) => ({
      unitPriceMmk: getProductById(item.productId)?.sellingPriceMmk ?? 0,
      quantity: item.quantity,
      selected: true,
    }));
    const products = selected
      .map((item) => getProductById(item.productId))
      .filter((product) => product != null);
    const subtotal = calculateCartTotals({ lines }).subtotalMmk;
    return calculateCartTotals({
      lines,
      discountMmk: couponDiscountMmk(couponCode, subtotal),
      shippingMmk: groupedShippingTotal(
        estimateGroupedShippingMmk({
          groups: products.map((product) => fulfillmentGroup(product)),
          township: checkout.address?.township,
          internationalReadyStock: products.some(
            (product) =>
              fulfillmentGroup(product) === "ready-stock" && product.countryOfOrigin === "IN",
          ),
        }),
      ),
    });
  }, [selected, couponCode, checkout.address?.township]);

  const depositEligible = selected.every(
    (item) => getProductById(item.productId)?.depositEligible,
  );
  const deposit = calculateDeposit({
    orderTotalMmk: totals.totalMmk,
    depositEligible,
    depositPercent: 30,
    paymentPlan: checkout.paymentPlan,
  });
  if (!checkout.address || selected.length === 0) {
    return (
      <div className="zg-container max-w-2xl py-8">
        <p className="text-sm text-muted">{checkoutT("missingCheckout")}</p>
        <Button className="mt-4" onClick={() => router.push("/checkout")}>
          {checkoutT("title")}
        </Button>
      </div>
    );
  }

  const adapter = paymentAdapters.find((item) => item.id === checkout.paymentMethod);
  const account = adapter?.getSandboxAccount();
  const codAllowed = checkout.address
    ? codEligibleTownships.has(checkout.address.township)
    : false;

  function placeOrder() {
    if (submitting || !checkout.address || selected.length === 0) return;
    setSubmitting(true);
    const stamp = crypto.randomUUID().slice(0, 8);
    const id = `ord_${stamp}`;
    const order: DemoOrder = {
      id,
      orderNumber: `ZG-2026-${stamp.slice(0, 4).toUpperCase()}`,
      kind: selected.some((item) => getProductById(item.productId)?.countryOfOrigin === "IN")
        ? "international"
        : "local",
      status: checkout.paymentMethod === "cod" ? "processing" : "pending-verification",
      items: selected.map((item) => {
        const product = getProductById(item.productId)!;
        return {
          productId: product.id,
          slug: product.slug,
          nameEn: product.name.en,
          nameMy: product.name.my,
          image: productImage(product) ?? "",
          quantity: item.quantity,
          unitPriceMmk: product.sellingPriceMmk,
          color: item.color,
          size: item.size,
        };
      }),
      subtotalMmk: totals.subtotalMmk,
      shippingMmk: totals.shippingMmk,
      discountMmk: totals.discountMmk,
      totalMmk: totals.totalMmk,
      depositPaidMmk: checkout.paymentMethod === "cod" ? 0 : deposit.payNowMmk,
      outstandingMmk:
        checkout.paymentMethod === "cod" ? totals.totalMmk : deposit.remainingBalanceMmk,
      paymentPlan: deposit.paymentPlan,
      paymentMethod: checkout.paymentMethod,
      paymentStatus: checkout.paymentMethod === "cod" ? "unpaid" : "pending",
      address: {
        fullName: checkout.address.fullName,
        phone: checkout.address.phone,
        township: checkout.address.township,
        ward: checkout.address.ward,
        detailedAddress: checkout.address.detailedAddress,
        landmark: checkout.address.landmark,
      },
      estimatedDelivery: "2027-01-18",
      createdAt: "2026-12-29",
      timeline: buildOrderTimeline({
        kind: selected.some((item) => getProductById(item.productId)?.countryOfOrigin === "IN")
          ? "international"
          : "local",
        paymentPlan: deposit.paymentPlan,
        createdAt: "2026-12-29",
      }),
    };
    signInDemo();
    addOrder(order);
    checkout.setLastOrderId(id);
    clearSelected();
    router.push(`/checkout/confirmation?order=${id}`);
  }

  return (
    <div className="zg-container grid gap-4 py-4 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="bg-white p-4">
      <h1 className="text-xl font-semibold">{t("title")}</h1>
      <p className="mt-2 rounded-[8px] bg-soft-red px-3 py-2 text-sm text-primary">
        {t("sandbox")} {SANDBOX_PAYMENT_NOTICE}
      </p>

      <div className="mt-4 space-y-2">
        {paymentAdapters.map((item) => {
          const disabled = item.id === "cod" && !codAllowed;
          return (
            <label
              key={item.id}
              className={`flex items-center justify-between rounded-[10px] border bg-white p-3 text-sm ${
                checkout.paymentMethod === item.id ? "border-primary" : "border-line"
              } ${disabled ? "opacity-50" : ""}`}
            >
              <span className="flex items-center gap-2">
                <input
                  type="radio"
                  disabled={disabled}
                  checked={checkout.paymentMethod === item.id}
                  onChange={() => checkout.setPaymentMethod(item.id)}
                />
                {item.getSandboxAccount().displayName}
              </span>
              {item.recommended ? (
                <span className="text-xs font-medium text-primary">{t("recommended")}</span>
              ) : null}
            </label>
          );
        })}
      </div>
      {!codAllowed ? (
        <p className="mt-2 text-xs text-muted">{checkoutT("codUnavailable")}</p>
      ) : null}

      <div className="mt-4 text-sm lg:hidden">
        <p>
          {t("orderTotal")}: {formatMmk(totals.totalMmk, locale)}
        </p>
        <p>
          {t("payNow")}: {formatMmk(deposit.payNowMmk, locale)}
        </p>
        <p>
          {t("remaining")}: {formatMmk(deposit.remainingBalanceMmk, locale)}
        </p>
        {deposit.paymentPlan === "deposit" ? (
          <p className="mt-2 text-muted">{t("dueWhen")}</p>
        ) : null}
      </div>

      {checkout.paymentMethod !== "cod" && account ? (
        <div className="mt-4 space-y-3 rounded-[12px] border border-line bg-white p-4">
          <div className="flex h-36 items-center justify-center rounded-[10px] bg-ivory text-sm text-muted">
            {t("qr")}
          </div>
          <p className="text-sm">
            {account.sandboxAccountName} · {account.sandboxAccountNumber}
          </p>
          <Button
            variant="secondary"
            onClick={async () => {
              await navigator.clipboard.writeText(account.sandboxAccountNumber);
              setCopied(true);
            }}
          >
            {copied ? t("copied") : t("copy")}
          </Button>
          <div>
            <Label htmlFor="paymentReference">{t("reference")}</Label>
            <Input
              id="paymentReference"
              value={reference}
              onChange={(event) => setReference(event.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="transactionId">{t("transactionId")}</Label>
            <Input
              id="transactionId"
              value={transactionId}
              onChange={(event) => setTransactionId(event.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="paymentScreenshot">{t("upload")}</Label>
            <input
              id="paymentScreenshot"
              type="file"
              accept="image/*"
              onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")}
            />
            {fileName ? <p className="mt-1 text-xs text-muted">{fileName}</p> : null}
            <p className="mt-1 text-xs text-warning">{t("uploadHelp")}</p>
          </div>
        </div>
      ) : null}

      <Button className="mt-5 w-full" onClick={placeOrder} disabled={submitting}>
        {checkout.paymentMethod === "cod" ? checkoutT("placeOrder") : t("submit")}
      </Button>
      </div>
      <aside className="hidden h-fit bg-white p-4 text-sm lg:sticky lg:top-[124px] lg:block">
        <p className="font-semibold">{t("title")}</p>
        <p className="mt-2">
          {t("orderTotal")}: {formatMmk(totals.totalMmk, locale)}
        </p>
        <p>
          {t("payNow")}: {formatMmk(deposit.payNowMmk, locale)}
        </p>
        <p>
          {t("remaining")}: {formatMmk(deposit.remainingBalanceMmk, locale)}
        </p>
        {deposit.paymentPlan === "deposit" ? (
          <p className="mt-2 text-muted">{t("dueWhen")}</p>
        ) : null}
      </aside>
    </div>
  );
}
