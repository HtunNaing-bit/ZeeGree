import { getTranslations } from "next-intl/server";

export async function DemoBanner() {
  const t = await getTranslations("Demo");
  return (
    <p className="truncate border-b border-line bg-white px-3 py-1 text-center text-[11px] text-muted md:text-[13px]">
      {t("banner")}
    </p>
  );
}
