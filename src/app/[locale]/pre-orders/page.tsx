import { getTranslations, setRequestLocale } from "next-intl/server";
import { CatalogPage } from "@/components/catalog/catalog-page";

export default async function PreordersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Nav");
  return <CatalogPage title={t("preorders")} preset={{ preorder: true }} />;
}
