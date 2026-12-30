import { setRequestLocale } from "next-intl/server";
import { RequestProductView } from "@/components/request/request-product-view";

export default async function RequestProductPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <RequestProductView />;
}
