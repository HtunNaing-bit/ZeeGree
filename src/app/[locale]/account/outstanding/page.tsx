"use client";

import { useLocale, useTranslations } from "next-intl";
import { useSessionStore } from "@/stores/session-store";
import { formatMmk } from "@/lib/money";
import type { Locale } from "@/types/locale";
import { Link } from "@/i18n/navigation";

export default function OutstandingPage() {
  const t = useTranslations("Account");
  const ordersT = useTranslations("Orders");
  const locale = useLocale() as Locale;
  const orders = useSessionStore((state) =>
    state.orders.filter((order) => order.outstandingMmk > 0),
  );

  return (
    <div className="zg-container py-6">
      <h1 className="text-2xl font-semibold">{t("outstanding")}</h1>
      <div className="mt-4 space-y-2">
        {orders.length ? (
          orders.map((order) => (
            <Link
              key={order.id}
              href={`/orders/${order.id}`}
              className="block rounded-[10px] border border-line bg-white p-3 text-sm"
            >
              {order.orderNumber} · {formatMmk(order.outstandingMmk, locale)}
            </Link>
          ))
        ) : (
          <p className="text-sm text-muted">{ordersT("empty")}</p>
        )}
      </div>
    </div>
  );
}
