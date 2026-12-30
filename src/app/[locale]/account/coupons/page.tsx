"use client";

import { useTranslations } from "next-intl";
import { DEMO_COUPONS } from "@/lib/coupons";

export default function CouponsPage() {
  const t = useTranslations("Account");
  const demo = useTranslations("Demo");

  return (
    <div className="zg-container max-w-lg py-6">
      <h1 className="text-2xl font-semibold">{t("coupons")}</h1>
      <p className="mt-2 text-sm text-muted">{demo("notice")}</p>
      <div className="mt-4 space-y-2">
        {Object.entries(DEMO_COUPONS).map(([code, coupon]) => (
          <div key={code} className="rounded-[10px] border border-line bg-white p-4 text-sm">
            <p className="font-medium">{code}</p>
            <p className="text-muted">
              {coupon.percent}% · {t("couponDemo")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
