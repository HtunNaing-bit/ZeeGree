"use client";

import { useLocale, useTranslations } from "next-intl";
import { useSessionStore } from "@/stores/session-store";
import { formatMmk } from "@/lib/money";
import type { Locale } from "@/types/locale";
import { Link } from "@/i18n/navigation";

export default function PaymentsPage() {
  const t = useTranslations("Account");
  const payment = useTranslations("Payment");
  const locale = useLocale() as Locale;
  const orders = useSessionStore((state) => state.orders);
  const outstanding = orders.filter((order) => order.outstandingMmk > 0);

  return (
    <div className="zg-container py-6">
      <h1 className="text-2xl font-semibold">{t("payments")}</h1>
      <p className="mt-2 text-sm text-muted">{payment("sandbox")}</p>
      <h2 className="mt-5 font-medium">{t("outstanding")}</h2>
      <div className="mt-2 space-y-2">
        {outstanding.map((order) => (
          <Link
            key={order.id}
            href={`/orders/${order.id}`}
            className="block rounded-[10px] border border-line bg-white p-3 text-sm"
          >
            {order.orderNumber} · {formatMmk(order.outstandingMmk, locale)} · {order.paymentStatus}
          </Link>
        ))}
      </div>
      <h2 className="mt-5 font-medium">{payment("history")}</h2>
      <div className="mt-2 space-y-2">
        {orders.map((order) => (
          <div key={order.id} className="rounded-[10px] border border-line bg-white p-3 text-sm">
            {order.orderNumber} · {order.paymentMethod} · {order.paymentStatus} ·{" "}
            {formatMmk(order.depositPaidMmk, locale)}
          </div>
        ))}
      </div>
    </div>
  );
}
