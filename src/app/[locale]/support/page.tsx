import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { faqs } from "@/data/support";
import { localize, type Locale } from "@/types/locale";

export default async function SupportPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Support");
  const currentLocale = (await getLocale()) as Locale;

  const topics = [
    ["/support/chat", t("chat")],
    ["/support/tickets", t("tickets")],
    ["/support/chat", t("orderHelp")],
    ["/support/chat", t("productHelp")],
    ["/support/chat", t("paymentHelp")],
    ["/support/chat", t("deliveryHelp")],
    ["/support/chat", t("returns")],
    ["/support/chat", t("refunds")],
    ["/support/tickets", t("complaint")],
    ["/request-product", t("requestHelp")],
    ["/support/chat", t("history")],
  ] as const;

  return (
    <div className="zg-container py-6">
      <h1 className="text-2xl font-semibold">{t("title")}</h1>
      <p className="mt-2 text-sm text-muted">{t("simulated")}</p>
      <div className="mt-4 grid gap-2 md:grid-cols-2">
        {topics.map(([href, label]) => (
          <Link
            key={label}
            href={href}
            className="rounded-[10px] border border-line bg-white px-4 py-3 text-sm"
          >
            {label}
          </Link>
        ))}
      </div>
      <div className="mt-4 flex gap-3 text-sm text-muted">
        <span>{t("telegram")}</span>
        <span>{t("messenger")}</span>
      </div>
      <section className="mt-8">
        <h2 className="text-lg font-semibold">{t("faq")}</h2>
        <div className="mt-3 space-y-3">
          {faqs.map((item) => (
            <article key={item.q.en} className="rounded-[12px] border border-line bg-white p-4">
              <h3 className="font-medium">{localize(item.q, currentLocale)}</h3>
              <p className="mt-2 text-sm text-muted">{localize(item.a, currentLocale)}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
