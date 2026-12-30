export const LOCALES = ["my", "rk", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export type LocalizedText = {
  en: string;
  my: string;
  rk?: string;
};

export function localize(text: LocalizedText, locale: Locale): string {
  if (locale === "en") return text.en;
  if (locale === "rk") return text.rk ?? text.my;
  return text.my;
}
