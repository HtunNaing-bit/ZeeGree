import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getLocale, setRequestLocale } from "next-intl/server";
import { CatalogPage } from "@/components/catalog/catalog-page";
import { categories, getCategory } from "@/data/categories";
import { browseRouteSlugs, getBrowseCategory } from "@/data/browse-categories";
import { localize, type Locale } from "@/types/locale";
import { Skeleton } from "@/components/ui/skeleton";

export function generateStaticParams() {
  return [
    ...categories.map((category) => ({ slug: category.slug })),
    ...browseRouteSlugs
      .filter((slug) => !categories.some((category) => category.slug === slug))
      .map((slug) => ({ slug })),
  ];
}

async function CategoryPageContent({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const currentLocale = (await getLocale()) as Locale;
  const browse = getBrowseCategory(slug);
  if (browse && browse.slug !== "local-mart") {
    return (
      <CatalogPage
        title={localize(browse.name, currentLocale)}
        preset={{ browse: browse.slug }}
      />
    );
  }
  const category = getCategory(slug);
  if (!category) notFound();
  return (
    <CatalogPage
      title={localize(category.name, currentLocale)}
      lockedCategory={category.slug}
    />
  );
}

export default function CategoryPage({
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
      <CategoryPageContent params={params} />
    </Suspense>
  );
}
