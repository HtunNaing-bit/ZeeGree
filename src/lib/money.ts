import type { Locale } from "@/types/locale";

export const CURRENCY = "MMK" as const;

export function assertIntegerMmk(amount: number, label = "amount"): number {
  if (!Number.isInteger(amount)) {
    throw new Error(`${label} must be an integer MMK value`);
  }
  return amount;
}

export function roundMmk(amount: number): number {
  return Math.round(amount);
}

export function formatMmk(amount: number, locale: Locale = "my"): string {
  assertIntegerMmk(amount);
  const formatted = new Intl.NumberFormat(locale === "en" ? "en-US" : "en-US", {
    maximumFractionDigits: 0,
  }).format(amount);

  if (locale === "en") {
    return `${formatted} MMK`;
  }

  return `${formatted} ကျပ်`;
}

export function formatCompactMmk(amount: number, locale: Locale = "my"): string {
  return formatMmk(amount, locale);
}

export function percentOf(amount: number, percent: number): number {
  assertIntegerMmk(amount);
  if (!Number.isInteger(percent) || percent < 0 || percent > 100) {
    throw new Error("percent must be an integer between 0 and 100");
  }
  return Math.round((amount * percent) / 100);
}

export function discountPercent(original: number, selling: number): number {
  if (original <= 0 || selling >= original) return 0;
  return Math.round(((original - selling) / original) * 100);
}
