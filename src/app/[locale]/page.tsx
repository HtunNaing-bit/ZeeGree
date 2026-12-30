import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { HomeHero } from "@/components/home/hero";
import { CategoryRail } from "@/components/home/category-rail";
import { RecentlyViewed } from "@/components/home/recently-viewed";
import { RecommendedForYou } from "@/components/home/recommended-for-you";
import { SectionHeading } from "@/components/home/section-heading";
import { ProductShelf } from "@/components/home/product-shelf";
import { ProductGrid } from "@/components/products/product-grid";
import {
  bestSellers,
  dealsProducts,
  featuredProducts,
  localMartProducts,
  publishedProducts,
} from "@/lib/catalog";
import { Link } from "@/i18n/navigation";
import type { CustomerProduct } from "@/types/product";
import { PackageCheck, Clock3, Store, MessageSquarePlus } from "lucide-react";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Home");
  const nav = await getTranslations("Nav");
  const used = new Set<string>();

  const marketplaceOnly = (product: CustomerProduct) =>
    !product.isLocal && !product.storeSlug && product.category !== "local-products";

  const takeUnused = (list: CustomerProduct[], limit: number) => {
    const picked = list.filter((product) => !used.has(product.id)).slice(0, limit);
    for (const product of picked) used.add(product.id);
    return picked;
  };

  const fashionPool = featuredProducts(publishedProducts()).filter(
    (product) =>
      product.category === "mens-fashion" ||
      product.category === "womens-fashion" ||
      product.category === "shoes" ||
      product.category === "bags",
  );
  const techPool = featuredProducts(publishedProducts()).filter(
    (product) =>
      marketplaceOnly(product) &&
      (product.category === "electronics" || product.category === "mobile-accessories"),
  );
  const essentialsPool = featuredProducts(publishedProducts()).filter(
    (product) =>
      marketplaceOnly(product) &&
      (product.category === "home-kitchen" ||
        product.category === "beauty" ||
        product.category === "food-grocery" ||
        product.category === "stationery"),
  );

  const deals = takeUnused(
    featuredProducts(dealsProducts()).filter((product) => marketplaceOnly(product)),
    6,
  );
  const trending = takeUnused(
    featuredProducts(bestSellers()).filter((product) => marketplaceOnly(product)),
    4,
  );
  const tech = takeUnused(techPool, 6);
  const local = takeUnused(
    featuredProducts(localMartProducts()).filter(
      (product) => product.isLocal || Boolean(product.storeSlug) || product.category === "local-products",
    ),
    8,
  );
  const fashion = takeUnused(fashionPool, 6);
  const essentials = takeUnused(essentialsPool, 6);
  const affordable = takeUnused(
    featuredProducts(publishedProducts()).filter(
      (product) => marketplaceOnly(product) && product.sellingPriceMmk <= 50000,
    ),
    8,
  );
  const recommended = featuredProducts(publishedProducts())
    .filter((product) => marketplaceOnly(product) && !used.has(product.id))
    .slice(0, 8);

  const shortcuts = [
    { href: "/ready-stock", label: nav("readyStock"), icon: PackageCheck },
    { href: "/pre-orders", label: nav("preorders"), icon: Clock3 },
    { href: "/local-mart", label: nav("localMart"), icon: Store },
    { href: "/request-product", label: nav("requestProduct"), icon: MessageSquarePlus },
  ];

  return (
    <div className="flex flex-col">
      <div className="order-1">
        <HomeHero />
      </div>
      <div className="order-2">
        <CategoryRail />
      </div>
      <section className="order-3 bg-white md:hidden">
        <div className="zg-container grid grid-cols-4 gap-2 py-2">
          {shortcuts.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex min-h-[44px] flex-col items-center justify-center gap-1 px-1 text-center"
              >
                <Icon className="h-5 w-5 text-charcoal" strokeWidth={1.75} />
                <span className="line-clamp-2 text-[11px] leading-4 text-charcoal">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="order-4 bg-background">
        <ProductShelf title={t("todaysDeals")} href="/deals" action={t("viewAll")} products={deals} />
      </div>
      {trending.length ? (
        <section className="order-5 bg-white">
          <div className="zg-container py-4 md:py-6">
            <SectionHeading title={t("trending")} href="/search?sort=bestselling" action={t("viewAll")} />
            <ProductGrid products={trending} />
          </div>
        </section>
      ) : null}
      <section className="order-6 bg-background">
        <div className="zg-container grid gap-3 py-4 md:grid-cols-2 md:py-6">
          <Link href="/search?browse=electronics" className="relative min-h-[180px] overflow-hidden rounded-[8px] md:min-h-[220px]">
            <Image src="/images/collections/tech.jpg" alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
            <span className="absolute bottom-4 left-4 text-[20px] font-semibold text-white">{t("techEdit")}</span>
          </Link>
          <Link href="/local-mart" className="relative min-h-[180px] overflow-hidden rounded-[8px] md:min-h-[220px]">
            <Image src="/images/collections/local-longyi.jpg" alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
            <span className="absolute bottom-4 left-4 text-[20px] font-semibold text-white">{t("madeInRakhine")}</span>
          </Link>
        </div>
      </section>
      <div className="order-7 bg-white">
        <ProductShelf title={t("techEdit")} href="/search?browse=electronics" action={t("viewAll")} products={tech} />
      </div>
      {local.length ? (
        <section className="order-8 bg-background">
          <div className="zg-container py-4 md:py-6">
            <SectionHeading title={t("localMart")} href="/local-mart" action={t("viewAll")} />
            <ProductGrid products={local} />
          </div>
        </section>
      ) : null}
      <div className="order-9 bg-white">
        <ProductShelf title={t("fashionCollection")} href="/search?browse=fashion" action={t("viewAll")} products={fashion} />
      </div>
      <div className="order-10 bg-background">
        <ProductShelf title={t("everydayEssentials")} href="/search" action={t("viewAll")} products={essentials} />
      </div>
      <div className="order-11 bg-white">
        <ProductShelf title={t("under50000")} href="/search?maxPrice=50000" action={t("viewAll")} products={affordable} />
      </div>
      <div className="order-12 bg-background">
        <RecommendedForYou
          fallback={recommended}
          excludeIds={[...used]}
          excludeLocal
        />
      </div>
      <div className="order-13 bg-white">
        <RecentlyViewed />
      </div>
    </div>
  );
}
