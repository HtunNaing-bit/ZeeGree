"use client";

import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { MapPin, Search, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { deliveryLocations, isVerifiedDeliveryLocation } from "@/data/locations";
import { usePrefsStore } from "@/stores/prefs-store";
import { useHydrated } from "@/hooks/use-hydrated";
import type { Locale } from "@/types/locale";
import { cn } from "@/lib/utils";

export function LocationPicker({
  open,
  onClose,
  onSelect,
  allowClear = false,
}: {
  open: boolean;
  onClose: () => void;
  onSelect?: (locationId: string | null) => void;
  allowClear?: boolean;
}) {
  const t = useTranslations("Header");
  const local = useTranslations("LocalMart");
  const locale = useLocale() as Locale;
  const hydrated = useHydrated();
  const locationId = usePrefsStore((state) => state.locationId);
  const recentLocationIds = usePrefsStore((state) => state.recentLocationIds);
  const setLocation = usePrefsStore((state) => state.setLocation);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase();
    return deliveryLocations.filter((item) => {
      const label = locale === "en" ? item.name.en : item.name.my;
      return !value || label.toLowerCase().includes(value) || item.id.includes(value);
    });
  }, [locale, query]);

  if (!open) return null;

  function choose(id: string | null) {
    if (id) setLocation(id);
    onSelect?.(id);
    onClose();
  }

  const current = deliveryLocations.find((item) => item.id === locationId);

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-end justify-center md:items-center">
      <button
        type="button"
        aria-label={t("closeLocation")}
        className="absolute inset-0 bg-charcoal/40"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="zg-location-title"
        className="relative z-10 flex max-h-[85dvh] w-full flex-col rounded-t-[16px] bg-white pb-[env(safe-area-inset-bottom)] md:max-w-md md:rounded-[12px]"
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <h2 id="zg-location-title" className="text-[17px] font-semibold">
            {t("chooseLocation")}
          </h2>
          <button type="button" aria-label={t("closeLocation")} onClick={onClose} className="p-2">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="px-4 py-3">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("searchTownship")}
              className="h-11 w-full rounded-[10px] border border-line bg-background pl-9 pr-3 text-[15px] outline-none"
            />
          </label>
          {hydrated && current ? (
            <p className="mt-3 flex items-center gap-2 text-[14px] text-charcoal">
              <MapPin className="h-4 w-4 text-primary" />
              {t("deliverTo")} {locale === "en" ? current.name.en : current.name.my}
            </p>
          ) : null}
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-4">
          {hydrated && recentLocationIds.length ? (
            <div className="mb-2">
              <p className="px-2 py-1 text-[12px] font-medium text-muted">{t("recentTownships")}</p>
              {recentLocationIds.map((id) => {
                const item = deliveryLocations.find((entry) => entry.id === id);
                if (!item) return null;
                return (
                  <button
                    key={`recent-${id}`}
                    type="button"
                    className="flex min-h-11 w-full items-center rounded-[8px] px-3 text-left text-[15px] hover:bg-background"
                    onClick={() => choose(id)}
                  >
                    {locale === "en" ? item.name.en : item.name.my}
                  </button>
                );
              })}
            </div>
          ) : null}
          <p className="px-2 py-1 text-[12px] font-medium text-muted">{t("allTownships")}</p>
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              className={cn(
                "flex min-h-11 w-full items-center justify-between rounded-[8px] px-3 text-left text-[15px] hover:bg-background",
                item.id === locationId && "bg-soft-red font-medium",
              )}
              onClick={() => choose(item.id)}
            >
              <span>{locale === "en" ? item.name.en : item.name.my}</span>
              <span className="text-[12px] text-muted">
                {isVerifiedDeliveryLocation(item.id) ? local("deliveryAvailable") : local("deliveryUnverified")}
              </span>
            </button>
          ))}
          {allowClear ? (
            <button
              type="button"
              className="mt-2 min-h-11 w-full rounded-[8px] px-3 text-left text-[15px] text-primary"
              onClick={() => choose(null)}
            >
              {local("allTownships")}
            </button>
          ) : null}
          <p className="px-3 pt-3 text-[13px] leading-5 text-muted">{local("coverageNote")}</p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
