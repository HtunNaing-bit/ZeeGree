import { hasLocale } from "next-intl";
import { routing, type AppLocale } from "@/i18n/routing";
import type { Locale } from "@/types/locale";

export function resolveLocale(value: string | undefined): Locale {
  return hasLocale(routing.locales, value) ? value : routing.defaultLocale;
}

export function htmlLang(locale: AppLocale) {
  if (locale === "en") return "en";
  return "my";
}

export function switchLocalePath(pathname: string, nextLocale: Locale) {
  return { pathname, locale: nextLocale };
}
