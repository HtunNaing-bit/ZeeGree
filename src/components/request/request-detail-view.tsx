"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useRequestStore } from "@/stores/request-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { formatMmk } from "@/lib/money";
import type { Locale } from "@/types/locale";
import { Button } from "@/components/ui/button";

export function RequestDetailView({ id }: { id: string }) {
  const t = useTranslations("Request");
  const locale = useLocale() as Locale;
  const hydrated = useHydrated();
  const request = useRequestStore((state) => state.requests.find((item) => item.id === id));
  const updateStatus = useRequestStore((state) => state.updateStatus);

  if (!hydrated) return <div className="zg-container py-8">{t("title")}</div>;
  if (!request) {
    return (
      <div className="zg-container py-8">
        <p>{t("missing")}</p>
        <Link href="/request-product" className="mt-3 inline-block text-sm text-ocean">
          {t("title")}
        </Link>
      </div>
    );
  }

  const quote = request.quote;

  return (
    <div className="zg-container max-w-3xl py-6">
      <Link href="/request-product" className="text-sm text-ocean">
        {t("title")}
      </Link>
      <h1 className="mt-2 text-2xl font-semibold">{request.productName}</h1>
      <p className="mt-1 text-sm text-muted">{t(`status.${request.status}`)}</p>
      <dl className="mt-4 space-y-2 rounded-[8px] bg-white p-4 text-sm">
        {request.sourceUrl ? (
          <div>
            <dt className="text-muted">{t("url")}</dt>
            <dd className="break-all">{request.sourceUrl}</dd>
          </div>
        ) : null}
        <div>
          <dt className="text-muted">{t("quantity")}</dt>
          <dd>{request.quantity}</dd>
        </div>
        {request.preferredSize ? (
          <div>
            <dt className="text-muted">{t("size")}</dt>
            <dd>{request.preferredSize}</dd>
          </div>
        ) : null}
        {request.preferredColor ? (
          <div>
            <dt className="text-muted">{t("color")}</dt>
            <dd>{request.preferredColor}</dd>
          </div>
        ) : null}
      </dl>

      {quote ? (
        <section className="mt-4 rounded-[8px] border border-line bg-white p-4 text-sm">
          <h2 className="font-semibold">{t("quote")}</h2>
          <dl className="mt-3 space-y-2">
            <div className="flex justify-between gap-3">
              <dt>{t("quoteProduct")}</dt>
              <dd>{quote.productName}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt>{t("quotePrice")}</dt>
              <dd>{formatMmk(quote.productPriceMmk, locale)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt>{t("quoteShipping")}</dt>
              <dd>{formatMmk(quote.estimatedShippingMmk, locale)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt>{t("quoteTotal")}</dt>
              <dd>{formatMmk(quote.estimatedTotalMmk, locale)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt>{t("quoteDeposit")}</dt>
              <dd>{formatMmk(quote.requiredDepositMmk, locale)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt>{t("quoteBalance")}</dt>
              <dd>{formatMmk(quote.remainingBalanceMmk, locale)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt>{t("quoteDelivery")}</dt>
              <dd>{quote.estimatedDelivery}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt>{t("quoteExpires")}</dt>
              <dd>{quote.expiresAt}</dd>
            </div>
          </dl>
          {request.status === "quotation-ready" || request.status === "awaiting-confirmation" ? (
            <div className="mt-4 flex gap-2">
              <Button onClick={() => updateStatus(request.id, "deposit-required")}>
                {t("accept")}
              </Button>
              <Button variant="secondary" onClick={() => updateStatus(request.id, "cancelled")}>
                {t("decline")}
              </Button>
            </div>
          ) : null}
        </section>
      ) : (
        <p className="mt-4 text-sm text-muted">{t("quotePending")}</p>
      )}
    </div>
  );
}
