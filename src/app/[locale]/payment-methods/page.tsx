import { getTranslations, setRequestLocale } from "next-intl/server";
import { InfoPage } from "@/components/content/info-page";
import { paymentAdapters } from "@/adapters/payments/sandbox";

export default async function PaymentMethodsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Pages");
  return (
    <InfoPage title={t("paymentsTitle")} body={t("paymentsBody")}>
      <ul className="mt-4 space-y-2 text-sm">
        {paymentAdapters.map((adapter) => (
          <li key={adapter.id} className="rounded-[10px] border border-line bg-white px-3 py-2">
            {adapter.getSandboxAccount().displayName}
            {adapter.recommended ? " · Recommended" : ""}
          </li>
        ))}
      </ul>
    </InfoPage>
  );
}
