"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import type { Locale } from "@/types/locale";
import { MenuSelect } from "@/components/ui/menu-select";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const t = useTranslations("Language");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  return (
    <MenuSelect
      label={t("switch")}
      value={locale}
      align="right"
      className={compact ? "w-[5.25rem]" : "w-[7.5rem]"}
      buttonClassName={
        compact
          ? "h-9 border-line bg-white px-2 text-[12px]"
          : "h-10 border-line bg-white px-2.5 text-sm"
      }
      options={[
        { value: "my", label: compact ? "မြန်" : t("myanmar") },
        { value: "rk", label: compact ? "ရခိုင်" : t("rakhine") },
        { value: "en", label: compact ? "EN" : t("english") },
      ]}
      onChange={(next) => {
        const query = searchParams.toString();
        router.replace(query ? `${pathname}?${query}` : pathname, {
          locale: next as Locale,
        });
      }}
    />
  );
}
