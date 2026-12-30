"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { useSessionStore } from "@/stores/session-store";
import { formatMmk } from "@/lib/money";
import type { DemoOrder, OrderStatus } from "@/types/order";
import type { Locale } from "@/types/locale";
import { cn } from "@/lib/utils";
import { catalogImageForSlug } from "@/lib/images";
import { ProductPhoto } from "@/components/products/product-photo";

const tabs = [
  { id: "all", key: "tabAll" },
  { id: "to-pay", key: "tabToPay" },
  { id: "processing", key: "tabProcessing" },
  { id: "shipping", key: "tabShipping" },
  { id: "delivered", key: "tabDelivered" },
  { id: "returns", key: "tabReturns" },
] as const;

function matchesTab(status: OrderStatus, tab: (typeof tabs)[number]["id"]) {
  if (tab === "all") return true;
  if (tab === "to-pay") return status === "awaiting-payment" || status === "pending-verification";
  if (tab === "processing") return status === "processing";
  if (tab === "shipping") return status === "in-transit" || status === "ready-for-delivery";
  if (tab === "delivered") return status === "delivered";
  return status === "returns";
}

function statusLabel(status: OrderStatus, t: (key: string) => string) {
  const map: Record<OrderStatus, string> = {
    "awaiting-payment": "awaiting",
    "pending-verification": "pending",
    processing: "processing",
    "in-transit": "transit",
    "ready-for-delivery": "ready",
    delivered: "delivered",
    cancelled: "cancelled",
    returns: "returns",
  };
  return t(map[status]);
}

function actionFor(order: DemoOrder, t: (key: string) => string) {
  if (order.status === "awaiting-payment") return { href: `/orders/${order.id}`, label: t("payNow") };
  if (order.status === "pending-verification") return { href: `/orders/${order.id}`, label: t("viewPayment") };
  if (order.status === "processing") return { href: `/orders/${order.id}`, label: t("viewDetails") };
  if (order.status === "in-transit" || order.status === "ready-for-delivery") {
    return { href: `/orders/${order.id}`, label: t("track") };
  }
  if (order.status === "delivered") return { href: `/orders/${order.id}`, label: t("buyAgain") };
  return { href: `/orders/${order.id}`, label: t("viewDetails") };
}

export function OrdersView() {
  const t = useTranslations("Orders");
  const locale = useLocale() as Locale;
  const orders = useSessionStore((state) => state.orders);
  const params = useSearchParams();
  const router = useRouter();
  const requestedTab = params.get("tab");
  const tab = tabs.some((item) => item.id === requestedTab)
    ? (requestedTab as (typeof tabs)[number]["id"])
    : "all";
  const [query, setQuery] = useState("");
  const focusSearch = params.get("focus") === "search";

  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase();
    return orders.filter((order) => {
      if (!matchesTab(order.status, tab)) return false;
      if (!value) return true;
      const haystack = [
        order.orderNumber,
        ...order.items.map((item) => `${item.nameEn} ${item.nameMy}`),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(value);
    });
  }, [orders, query, tab]);

  return (
    <div className="zg-container py-4">
      <h1 className="hidden text-2xl font-semibold md:block">{t("title")}</h1>
      <label className="mt-1 block md:mt-4">
        <span className="sr-only">{t("searchOrders")}</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t("searchOrders")}
          autoFocus={focusSearch}
          className="h-11 w-full rounded-[10px] border border-line bg-white px-3 text-[15px] outline-none"
        />
      </label>
      <div className="zg-hscroll mt-3 flex gap-3 border-b border-line">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => router.replace(item.id === "all" ? "/orders" : `/orders?tab=${item.id}`, { scroll: false })}
            className={cn(
              "relative shrink-0 pb-2 text-[13px]",
              tab === item.id ? "font-medium text-primary" : "text-muted",
            )}
          >
            {t(item.key)}
            {tab === item.id ? <span className="absolute inset-x-0 bottom-0 h-0.5 bg-primary" /> : null}
          </button>
        ))}
      </div>
      <div className="mt-4 space-y-3">
        {filtered.length === 0 ? (
          <p className="rounded-[12px] bg-white p-6 text-sm text-muted">{t("empty")}</p>
        ) : (
          filtered.map((order) => {
            const item = order.items[0];
            const action = actionFor(order, t);
            return (
              <article key={order.id} className="rounded-[12px] bg-white p-3">
                <div className="flex items-start justify-between gap-3 text-[13px]">
                  <div>
                    <p className="font-medium">{order.orderNumber}</p>
                    <p className="text-muted">{order.createdAt}</p>
                  </div>
                  <p className="font-medium text-primary">{statusLabel(order.status, t)}</p>
                </div>
                {item ? (
                  <Link href={`/orders/${order.id}`} className="mt-3 flex gap-3">
                    <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[8px] bg-[#F7F7F7]">
                      <ProductPhoto src={catalogImageForSlug(item.slug)} alt="" sizes="64px" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-medium">
                        {locale === "en" ? item.nameEn : item.nameMy}
                      </span>
                      <span className="mt-1 block text-[12px] text-muted">
                        {[item.color, item.size].filter(Boolean).join(" · ")}
                        {item.color || item.size ? " · " : ""}
                        {t("qty", { count: item.quantity })}
                      </span>
                      {order.items.length > 1 ? (
                        <span className="mt-1 block text-[12px] text-muted">
                          {t("moreItems", { count: order.items.length - 1 })}
                        </span>
                      ) : null}
                    </span>
                  </Link>
                ) : null}
                <dl className="mt-3 grid grid-cols-2 gap-2 text-[13px]">
                  <div>
                    <dt className="text-muted">{t("total")}</dt>
                    <dd className="font-medium">{formatMmk(order.totalMmk, locale)}</dd>
                  </div>
                  {order.depositPaidMmk > 0 ? (
                    <div>
                      <dt className="text-muted">{t("paid")}</dt>
                      <dd>{formatMmk(order.depositPaidMmk, locale)}</dd>
                    </div>
                  ) : null}
                  {order.outstandingMmk > 0 ? (
                    <div>
                      <dt className="text-muted">{t("outstanding")}</dt>
                      <dd>{formatMmk(order.outstandingMmk, locale)}</dd>
                    </div>
                  ) : null}
                  {order.estimatedDelivery ? (
                    <div>
                      <dt className="text-muted">{t("eta")}</dt>
                      <dd>{order.estimatedDelivery}</dd>
                    </div>
                  ) : null}
                </dl>
                <div className="mt-3 flex justify-end">
                  <Link
                    href={action.href}
                    className="inline-flex h-10 items-center rounded-[8px] bg-primary px-3 text-[13px] font-medium text-white"
                  >
                    {action.label}
                  </Link>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
