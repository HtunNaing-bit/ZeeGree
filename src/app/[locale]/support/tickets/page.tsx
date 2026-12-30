"use client";

import { useTranslations } from "next-intl";
import { demoThreads } from "@/data/support";
import { Link } from "@/i18n/navigation";

export default function TicketsPage() {
  const t = useTranslations("Support");
  return (
    <div className="zg-container py-6">
      <h1 className="text-2xl font-semibold">{t("tickets")}</h1>
      <div className="mt-4 space-y-2">
        {demoThreads.map((thread) => (
          <Link
            key={thread.id}
            href="/support/chat"
            className="block rounded-[10px] border border-line bg-white p-4 text-sm"
          >
            <p className="font-medium">{thread.orderNumber ?? thread.topic}</p>
            <p className="text-muted">{t(thread.status)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
