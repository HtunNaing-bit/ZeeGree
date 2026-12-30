import { getTranslations, setRequestLocale } from "next-intl/server";
import { CatalogPage } from "@/components/catalog/catalog-page";

export default async function SearchPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Catalog");
  return <CatalogPage title={t("searchTitle")} />;
}
