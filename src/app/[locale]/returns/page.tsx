import { getTranslations, setRequestLocale } from "next-intl/server";
import { InfoPage } from "@/components/content/info-page";

export default async function ReturnsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Pages");
  return <InfoPage title={t("returnsTitle")} body={t("returnsBody")} />;
}
