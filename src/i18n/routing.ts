import { defineRouting } from "next-intl/routing";

export const locales = ["my", "rk", "en"] as const;
export type AppLocale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: "my",
  localePrefix: "as-needed",
  localeDetection: false,
});
