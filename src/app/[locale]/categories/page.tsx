import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { CategoryBrowser } from "@/components/categories/category-browser";
import { Skeleton } from "@/components/ui/skeleton";

export default async function CategoriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <Suspense
      fallback={
        <div className="zg-container py-6">
          <Skeleton className="h-80" />
        </div>
      }
    >
      <CategoryBrowser />
    </Suspense>
  );
}
