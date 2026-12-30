import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { getStore, localStores } from "@/data/stores";
import { StoreCatalog } from "@/components/store/store-catalog";
import { localize, type Locale } from "@/types/locale";
import { Link } from "@/i18n/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { isVerifiedDeliveryLocation } from "@/data/locations";

export function generateStaticParams() {
  return localStores.map((store) => ({ slug: store.slug }));
}

async function StorePageContent({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const store = getStore(slug);
  if (!store) notFound();
  const currentLocale = (await getLocale()) as Locale;
  const t = await getTranslations("Pages");
  const local = await getTranslations("LocalMart");

  return (
    <div className="zg-container py-6">
      <div className="mb-4 flex gap-4 rounded-[8px] bg-white p-4">
        <div className="relative h-20 w-20 overflow-hidden rounded-[8px] bg-[#F7F7F7]">
          {store.logo ? <Image src={store.logo} alt="" fill className="object-cover" sizes="80px" /> : null}
        </div>
        <div>
          <h1 className="text-2xl font-semibold">{localize(store.name, currentLocale)}</h1>
          <p className="text-sm text-muted">{localize(store.location, currentLocale)}</p>
          <p className="mt-2 text-sm">{localize(store.description, currentLocale)}</p>
          <p className="mt-2 text-xs text-muted">
            {store.rating.toFixed(1)} ({store.reviewCount})
          </p>
          <p className="mt-2 text-sm text-muted">{localize(store.policies, currentLocale)}</p>
          <p className="mt-1 text-xs text-muted">
            {isVerifiedDeliveryLocation(store.townshipId)
              ? local("deliveryAvailable")
              : local("deliveryUnverified")}
          </p>
          <Link href="/support/chat" className="mt-2 inline-block text-sm text-ocean">
            {t("contactSeller")}
          </Link>
        </div>
      </div>
      <StoreCatalog storeSlug={store.slug} />
    </div>
  );
}

export default function StorePage({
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
      <StorePageContent params={params} />
    </Suspense>
  );
}
