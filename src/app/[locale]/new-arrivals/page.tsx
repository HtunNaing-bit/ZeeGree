import { getTranslations, setRequestLocale } from "next-intl/server";
import { CatalogPage } from "@/components/catalog/catalog-page";

export default async function NewArrivalsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Nav");
  return <CatalogPage title={t("newArrivals")} preset={{ sort: "newest" }} />;
}
