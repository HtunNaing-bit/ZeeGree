"use client";

import { useTranslations } from "next-intl";

export default function NotificationsPage() {
  const t = useTranslations("Account");
  const demo = useTranslations("Demo");
  return (
    <div className="zg-container max-w-lg py-6">
      <h1 className="text-2xl font-semibold">{t("notifications")}</h1>
      <div className="mt-4 space-y-2 text-sm">
        <div className="rounded-[10px] border border-line bg-white p-3">
          {t("noticeTransit")} {demo("notice")}
        </div>
        <div className="rounded-[10px] border border-line bg-white p-3">
          {t("noticePayment")}
        </div>
      </div>
    </div>
  );
}
