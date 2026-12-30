import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ZeegreeLogo } from "@/components/brand/logo";
import { LanguageSwitcher } from "./language-switcher";

export async function Footer() {
  const t = await getTranslations("Footer");
  const nav = await getTranslations("Nav");

  const columns = [
    {
      title: t("shop"),
      links: [
        ["/search", nav("shop")],
        ["/local-mart", nav("localMart")],
        ["/ready-stock", nav("readyStock")],
        ["/pre-orders", nav("preorders")],
        ["/request-product", nav("requestProduct")],
      ],
    },
    {
      title: t("help"),
      links: [
        ["/how-to-order", t("howToOrder")],
        ["/payment-methods", t("payments")],
        ["/shipping", t("shipping")],
        ["/returns", t("returns")],
        ["/support", t("support")],
      ],
    },
    {
      title: t("company"),
      links: [
        ["/about", t("about")],
        ["/become-a-seller", t("seller")],
        ["/privacy", t("privacy")],
        ["/terms", t("terms")],
        ["/support", t("contact")],
      ],
    },
  ] as const;

  return (
    <footer className="mt-10 hidden border-t border-line bg-white md:block">
      <div className="zg-container grid gap-8 py-10 md:grid-cols-[1.3fr_2fr]">
        <div>
          <ZeegreeLogo />
          <p className="mt-4 max-w-sm text-[15px] leading-6 text-muted">{t("tagline")}</p>
        </div>
        <div className="grid grid-cols-2 gap-6 text-sm md:grid-cols-3">
          {columns.map((column) => (
            <div key={column.title}>
              <p className="mb-3 text-[13px] font-semibold text-charcoal">{column.title}</p>
              <div className="space-y-2">
                {column.links.map(([href, label]) => (
                  <Link key={href + label} href={href} className="block text-muted hover:text-charcoal">
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-line">
        <div className="zg-container flex items-center justify-between py-4">
          <p className="text-[13px] text-muted">© 2026 ZeeGree</p>
          <LanguageSwitcher />
        </div>
      </div>
    </footer>
  );
}
