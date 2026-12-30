"use client";

import { use, useState } from "react";
import { catalogImageForSlug } from "@/lib/images";
import { ProductPhoto } from "@/components/products/product-photo";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useSessionStore } from "@/stores/session-store";
import { formatMmk } from "@/lib/money";
import type { Locale } from "@/types/locale";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cart-store";
import { getProductById } from "@/data/products";
import { cn } from "@/lib/utils";

export function OrderDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const t = useTranslations("Orders");
  const timeline = useTranslations("timeline");
  const locale = useLocale() as Locale;
  const order = useSessionStore((state) =>
    state.orders.find((item) => item.id === id || item.orderNumber === id),
  );
  const updateOrder = useSessionStore((state) => state.updateOrder);
  const addItem = useCartStore((state) => state.addItem);
  const [notice, setNotice] = useState("");

  if (!order) {
    return (
      <div className="zg-container py-8">
        <p>{t("empty")}</p>
        <Link href="/orders" className="text-sm text-primary">
          {t("title")}
        </Link>
      </div>
    );
  }

  const steps =
    order.kind === "local"
      ? order.timeline.filter((step) => !["purchasing", "india", "transit"].includes(step.id))
      : order.timeline;

  return (
    <div className="zg-container max-w-3xl py-4">
      <p className="text-[13px] text-muted">{order.createdAt}</p>
      <h1 className="text-[22px] font-semibold">{order.orderNumber}</h1>

      <section className="mt-4 space-y-3 rounded-[12px] bg-white p-4">
        {order.items.map((item) => (
          <div key={`${item.productId}-${item.color ?? ""}-${item.size ?? ""}`} className="flex gap-3">
            <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[8px] bg-[#F7F7F7]">
              <ProductPhoto src={catalogImageForSlug(item.slug)} alt="" sizes="64px" />
            </span>
            <div className="min-w-0 flex-1 text-sm">
              <p className="font-medium">{locale === "en" ? item.nameEn : item.nameMy}</p>
              <p className="text-muted">
                {[item.color, item.size].filter(Boolean).join(" · ")}
                {item.color || item.size ? " · " : ""}
                {t("qty", { count: item.quantity })}
              </p>
              <p className="mt-1 font-medium">{formatMmk(item.unitPriceMmk * item.quantity, locale)}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="mt-3 rounded-[12px] bg-white p-4">
        <h2 className="mb-3 text-[17px] font-semibold">{t("timeline")}</h2>
        <ol className="space-y-0">
          {steps.map((step, index) => (
            <li key={step.id} className="flex gap-3">
              <span className="flex flex-col items-center">
                <span
                  className={cn(
                    "mt-1 h-2.5 w-2.5 rounded-full",
                    step.completed || step.current ? "bg-primary" : "bg-line",
                  )}
                />
                {index < steps.length - 1 ? <span className="w-px flex-1 bg-line" /> : null}
              </span>
              <span className={cn("pb-4 text-sm", step.current ? "font-medium text-charcoal" : "text-muted")}>
                {timeline(step.labelKey.replace("timeline.", "") as "placed")}
                {step.at ? <span className="block text-[12px]">{step.at}</span> : null}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-3 rounded-[12px] bg-white p-4 text-sm">
        <h2 className="mb-3 text-[17px] font-semibold">{t("paymentBreakdown")}</h2>
        <dl className="space-y-2">
          <div className="flex justify-between"><dt>{t("total")}</dt><dd>{formatMmk(order.totalMmk, locale)}</dd></div>
          <div className="flex justify-between"><dt>{t("shipping")}</dt><dd>{formatMmk(order.shippingMmk, locale)}</dd></div>
          <div className="flex justify-between"><dt>{t("paid")}</dt><dd>{formatMmk(order.depositPaidMmk, locale)}</dd></div>
          <div className="flex justify-between"><dt>{t("outstanding")}</dt><dd>{formatMmk(order.outstandingMmk, locale)}</dd></div>
        </dl>
      </section>

      <section className="mt-3 rounded-[12px] bg-white p-4 text-sm">
        <h2 className="mb-2 text-[17px] font-semibold">{t("shipment")}</h2>
        <p>{order.address.fullName}</p>
        <p className="text-muted">
          {order.address.township}, {order.address.ward}
        </p>
        <p className="text-muted">{order.address.detailedAddress}</p>
        <p className="mt-2">
          {t("eta")}: {order.estimatedDelivery}
        </p>
      </section>

      <div className="mt-4 flex flex-wrap gap-2">
        <Link href="/support/chat">
          <Button variant="secondary">{t("contact")}</Button>
        </Link>
        <Button
          variant="secondary"
          onClick={() => {
            if (order.status === "delivered" || order.status === "cancelled") return;
            updateOrder(order.id, { status: "cancelled" });
            setNotice(t("cancelRequested"));
          }}
        >
          {t("cancel")}
        </Button>
        <Button
          variant="secondary"
          onClick={() => {
            if (order.status !== "delivered") return;
            updateOrder(order.id, { status: "returns" });
            setNotice(t("returnRequested"));
          }}
        >
          {t("return")}
        </Button>
        <Button
          onClick={() => {
            order.items.forEach((item) => {
              const product = getProductById(item.productId);
              const variant =
                product?.variants.find(
                  (entry) =>
                    (item.color ? entry.color === item.color : true) &&
                    (item.size ? entry.size === item.size : true),
                ) ?? product?.variants[0];
              if (!product || !variant) return;
              addItem({
                productId: product.id,
                slug: product.slug,
                variantId: variant.id,
                quantity: item.quantity,
                color: item.color,
                size: item.size,
              });
            });
            setNotice(t("reordered"));
          }}
        >
          {t("reorder")}
        </Button>
      </div>
      {notice ? <p className="mt-3 text-sm text-success">{notice}</p> : null}
    </div>
  );
}
