"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LocationPicker } from "@/components/layout/location-picker";
import { ProductShelf } from "@/components/home/product-shelf";
import { ProductGrid } from "@/components/products/product-grid";
import { CatalogPage } from "@/components/catalog/catalog-page";
import { browseCategories } from "@/data/browse-categories";
import { deliveryLocations, isVerifiedDeliveryLocation } from "@/data/locations";
import { localStores } from "@/data/stores";
import {
  featuredProducts,
  madeInRakhineProducts,
  newArrivals,
  publishedProducts,
} from "@/lib/catalog";
import { usePrefsStore } from "@/stores/prefs-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { localize, type Locale } from "@/types/locale";
import { MapPin } from "lucide-react";
import { CategoryImage } from "@/components/categories/category-image";
import { products } from "@/data/products";
import { productImage } from "@/lib/images";
import { ProductPhoto } from "@/components/products/product-photo";

export function LocalMartHome() {
  const t = useTranslations("LocalMart");
  const home = useTranslations("Home");
  const locale = useLocale() as Locale;
  const params = useSearchParams();
  const hydrated = useHydrated();
  const locationId = usePrefsStore((state) => state.locationId);
  const recentProductIds = usePrefsStore((state) => state.recentProductIds);
  const [pickerOpen, setPickerOpen] = useState(false);
  const query = params.get("q") ?? undefined;
  const browse = params.get("browse") ?? undefined;
  const type = params.get("type") ?? undefined;
  const category = params.get("category") ?? undefined;
  const townshipParam = params.get("township");
  const township = townshipParam && townshipParam !== "all" ? townshipParam : undefined;
  const filtering = Boolean(query || browse || type || category || params.get("mart"));

  const location = deliveryLocations.find((item) => item.id === (township ?? locationId));
  const locationName = location ? (locale === "en" ? location.name.en : location.name.my) : "";

  const stores = township
    ? localStores.filter((store) => store.townshipId === township)
    : localStores;

  const localTypes = browseCategories.find((item) => item.slug === "local-mart")?.groups[0]?.types ?? [];

  const isLocalInventory = (product: { isLocal: boolean; storeSlug?: string; category: string }) =>
    product.isLocal || Boolean(product.storeSlug) || product.category === "local-products";
  const madeLocal = featuredProducts(madeInRakhineProducts());
  const stockedLocal = featuredProducts(publishedProducts().filter(isLocalInventory)).sort((a, b) => {
    const rank = (product: (typeof a)) =>
      product.category === "food-grocery" || product.category === "local-products" ? 0 : 1;
    return rank(a) - rank(b);
  });
  const grocery = featuredProducts(
    publishedProducts().filter(
      (product) =>
        isLocalInventory(product) &&
        (product.category === "food-grocery" || product.category === "local-products"),
    ),
  );
  const arrivals = featuredProducts(newArrivals().filter(isLocalInventory));
  const recommended = featuredProducts(publishedProducts().filter(isLocalInventory));
  const fashion = featuredProducts(
    publishedProducts().filter((product) =>
      ["rakhine-cotton-shirt", "rakhine-handwoven-longyi", "handmade-market-bag"].includes(product.slug),
    ),
  );
  const readyLocal = featuredProducts(
    publishedProducts().filter((product) => isLocalInventory(product) && product.stockStatus === "ready"),
  );
  const recentLocal = (hydrated ? recentProductIds : [])
    .map((id) => products.find((product) => product.id === id))
    .filter((product) => product && (product.isLocal || Boolean(product.storeSlug)) && productImage(product));

  const preset = useMemo(
    () => ({
      query,
      browse,
      type,
      category,
      localMartOnly: true,
      township,
    }),
    [browse, category, query, township, type],
  );

  return (
    <div>
      <section className="bg-white">
        <div className="zg-container py-3 md:py-5">
          <div className="mb-3 hidden items-center justify-between md:flex">
            <div>
              <h1 className="text-[28px] font-semibold">{t("title")}</h1>
              <button
                type="button"
                className="mt-1 flex items-center gap-1 text-[14px] text-muted"
                onClick={() => setPickerOpen(true)}
              >
                <MapPin className="h-4 w-4" />
                {t("deliverTo")} {hydrated ? locationName : ""}
              </button>
            </div>
          </div>
          <div className="zg-hscroll mb-3 flex gap-3 pb-1">
            {stores.map((store) => (
              <Link key={store.slug} href={`/store/${store.slug}`} className="w-16 shrink-0 text-center">
                <span className="relative mx-auto block h-14 w-14 overflow-hidden rounded-[6px] bg-[#F7F7F7]">
                  {store.logo ? <Image src={store.logo} alt="" fill className="object-cover" sizes="56px" /> : null}
                </span>
                <span className="mt-1 line-clamp-2 block text-[11px] leading-4">{localize(store.name, locale)}</span>
              </Link>
            ))}
          </div>
          <div className="zg-hscroll flex gap-3 pb-1">
            {localTypes.map((item) => (
              <Link
                key={item.slug}
                href={item.href ?? `/local-mart?browse=local-mart&type=${item.slug}`}
                className="w-[72px] shrink-0 text-center"
              >
                <CategoryImage src={item.image} alt="" className="mx-auto h-[52px] w-[52px]" sizes="52px" />
                <span className="mt-1 block text-[11px] leading-4">{localize(item.name, locale)}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="stores" className="bg-white">
        <div className="zg-container py-3">
          <h2 className="mb-3 text-[18px] font-semibold">{t("featuredStores")}</h2>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {stores.map((store) => (
              <Link
                key={store.slug}
                href={`/store/${store.slug}`}
                className="overflow-hidden rounded-[8px] border border-line bg-white"
              >
                <span className="relative block h-40 bg-[#F7F7F7]">
                  {store.logo ? <Image src={store.logo} alt="" fill className="object-cover" sizes="360px" /> : null}
                </span>
                <span className="block p-3">
                  <span className="block text-[15px] font-medium">{localize(store.name, locale)}</span>
                  <span className="mt-1 block text-[13px] text-muted">{localize(store.location, locale)}</span>
                  {isVerifiedDeliveryLocation(store.townshipId) ? (
                    <span className="mt-1 block text-[12px] text-success">{t("deliveryAvailable")}</span>
                  ) : (
                    <span className="mt-1 block text-[12px] text-muted">{t("deliveryUnverified")}</span>
                  )}
                  <span className="mt-3 flex gap-2">
                    {featuredProducts(products.filter((product) => product.storeSlug === store.slug))
                      .slice(0, 3)
                      .map((product) => {
                        const src = productImage(product);
                        if (!src) return null;
                        return (
                          <span key={product.id} className="relative h-12 w-12 overflow-hidden rounded-[4px] bg-[#F7F7F7]">
                            <ProductPhoto src={src} alt="" sizes="48px" />
                          </span>
                        );
                      })}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {filtering ? (
        <CatalogPage title={t("popularProducts")} preset={preset} />
      ) : (
        <>
          {stockedLocal.length ? (
            <section className="bg-white">
              <div className="zg-container py-4">
                <h2 className="mb-3 text-[18px] font-semibold">{t("localInventory")}</h2>
                <ProductGrid products={stockedLocal.slice(0, 8)} />
              </div>
            </section>
          ) : null}
          <ProductShelf
            title={t("readyStockLocal")}
            href="/ready-stock"
            action={home("viewAll")}
            products={readyLocal.slice(0, 12)}
          />
          <ProductShelf
            title={home("madeInRakhine")}
            href="/made-in-rakhine"
            action={home("viewAll")}
            products={madeLocal.slice(0, 12)}
          />
          <ProductShelf
            title={t("localGrocery")}
            href="/local-mart?browse=local-mart&type=local-grocery"
            action={home("viewAll")}
            products={grocery.slice(0, 12)}
          />
          {fashion.length ? (
            <ProductShelf
              title={t("localFashion")}
              href="/local-mart?browse=local-mart&type=local-fashion"
              action={home("viewAll")}
              products={fashion}
            />
          ) : null}
          {recentLocal.length ? (
            <ProductShelf
              title={t("recentLocal")}
              products={recentLocal.filter((product) => product != null)}
            />
          ) : null}
          <ProductShelf
            title={t("newLocal")}
            href="/local-mart?mart=1"
            action={home("viewAll")}
            products={arrivals.slice(0, 12)}
          />
          {recommended.length ? (
            <section className="bg-background">
              <div className="zg-container py-4">
                <h2 className="mb-3 text-[18px] font-semibold">{t("recommendedLocal")}</h2>
                <ProductGrid products={recommended.slice(0, 8)} />
              </div>
            </section>
          ) : (
            <section className="bg-background">
              <div className="zg-container py-6">
                <p className="text-sm text-muted">{t("photographyPending")}</p>
              </div>
            </section>
          )}
        </>
      )}
      <LocationPicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        allowClear
        onSelect={(id) => {
          window.location.href = id
            ? `${window.location.pathname}?township=${id}`
            : `${window.location.pathname}?township=all`;
        }}
      />
    </div>
  );
}
