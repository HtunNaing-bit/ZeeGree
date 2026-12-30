import Image from "next/image";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { CatalogPage } from "@/components/catalog/catalog-page";
import { MadeInRakhineBadge } from "@/components/brand/logo";
import { localStores } from "@/data/stores";
import { Link } from "@/i18n/navigation";
import { localize, type Locale } from "@/types/locale";

const localCategories = [
  { href: "/search?local=1&q=longyi", en: "Traditional Rakhine textiles", my: "ရခိုင် ရိုးရာအထည်" },
  { href: "/search?local=1&q=basket", en: "Local handicrafts", my: "ဒေသလက်မှု" },
  { href: "/search?local=1&q=sesame", en: "Local food products", my: "ဒေသအစားအစာ" },
  { href: "/search?local=1&q=fish", en: "Dried seafood", my: "ပင်လယ်စာခြောက်" },
  { href: "/search?local=1&q=shirt", en: "Local fashion", my: "ဒေသဖက်ရှင်" },
  { href: "/search?local=1&q=handmade", en: "Handmade products", my: "လက်လုပ်ပစ္စည်း" },
  { href: "/search?local=1&q=mat", en: "Local household products", my: "ဒေသအိမ်သုံး" },
  { href: "/made-in-rakhine", en: "Regional small businesses", my: "ဒေသအသေးစားလုပ်ငန်း" },
];

export default async function MadeInRakhinePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Home");
  const common = await getTranslations("Common");
  const currentLocale = (await getLocale()) as Locale;

  return (
    <div>
      <section className="zg-container py-6">
        <div className="overflow-hidden bg-white">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-64">
              <Image
                src="/images/collections/local-longyi.jpg"
                alt={t("madeInRakhine")}
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
            <div className="p-6">
              <MadeInRakhineBadge label={common("madeInRakhine")} />
              <h1 className="mt-3 text-3xl font-semibold text-navy">
                {t("madeInRakhine")}
              </h1>
              <p className="mt-3 text-sm leading-7 text-muted">{t("madeInRakhineBody")}</p>
            </div>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2 md:grid-cols-4">
          {localCategories.map((item) => (
            <Link
              key={item.en}
              href={item.href}
              className="rounded-[4px] border border-line bg-white px-3 py-2 text-sm"
            >
              {currentLocale === "en" ? item.en : item.my}
            </Link>
          ))}
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {localStores.map((store) => (
            <Link
              key={store.slug}
              href={`/store/${store.slug}`}
              className="flex gap-3 bg-white p-3"
            >
              <div className="relative h-16 w-16 overflow-hidden rounded-[10px] bg-[#F7F7F7]">
                {store.logo ? <Image src={store.logo} alt="" fill className="object-cover" sizes="64px" /> : null}
              </div>
              <div>
                <p className="font-medium">{localize(store.name, currentLocale)}</p>
                <p className="text-xs text-muted">{localize(store.location, currentLocale)}</p>
                <p className="mt-1 line-clamp-2 text-xs text-muted">
                  {localize(store.description, currentLocale)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CatalogPage title={t("madeInRakhine")} preset={{ localOnly: true }} />
    </div>
  );
}
