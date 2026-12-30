import { getTranslations, setRequestLocale } from "next-intl/server";
import { InfoPage } from "@/components/content/info-page";
import { Link } from "@/i18n/navigation";

export default async function BecomeSellerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Pages");
  return (
    <InfoPage title={t("sellerTitle")} body={t("sellerBody")}>
      <Link href="/support/chat" className="mt-4 inline-block text-sm text-primary">
        {t("contactTitle")}
      </Link>
    </InfoPage>
  );
}
