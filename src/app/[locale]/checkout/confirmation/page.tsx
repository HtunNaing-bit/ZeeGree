"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useSessionStore } from "@/stores/session-store";
import { Button } from "@/components/ui/button";

function ConfirmationInner() {
  const t = useTranslations("Checkout");
  const payment = useTranslations("Payment");
  const params = useSearchParams();
  const orderId = params.get("order");
  const order = useSessionStore((state) =>
    state.orders.find((item) => item.id === orderId),
  );

  return (
    <div className="zg-container max-w-xl py-10">
      <h1 className="text-2xl font-semibold">{t("confirmation")}</h1>
      <p className="mt-3 text-sm">{t("thankYou")}</p>
      {order ? (
        <div className="mt-4 rounded-[12px] border border-line bg-white p-4 text-sm">
          <p>
            {t("orderNumber")}: {order.orderNumber}
          </p>
          <p className="mt-2 text-warning">{payment("pending")}</p>
          <p className="mt-2 text-muted">{payment("uploadHelp")}</p>
        </div>
      ) : null}
      <div className="mt-5 flex gap-2">
        {order ? (
          <Link href={`/orders/${order.id}`}>
            <Button>{t("viewOrder")}</Button>
          </Link>
        ) : null}
        <Link href="/support/chat">
          <Button variant="secondary">{t("support")}</Button>
        </Link>
      </div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense>
      <ConfirmationInner />
    </Suspense>
  );
}
