import { Suspense } from "react";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ProductDetail } from "@/components/products/product-detail";
import { getProductBySlug, products } from "@/data/products";
import { Skeleton } from "@/components/ui/skeleton";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

async function ProductPageContent({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const product = getProductBySlug(slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="zg-container py-6">
          <Skeleton className="h-80" />
        </div>
      }
    >
      <ProductPageContent params={params} />
    </Suspense>
  );
}
