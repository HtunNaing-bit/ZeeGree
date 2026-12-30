"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

export function OfflineBanner() {
  const t = useTranslations("Empty");
  const errors = useTranslations("Errors");
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const sync = () => setOffline(!navigator.onLine);
    sync();
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, []);

  if (!offline) return null;
  return (
    <div className="flex items-center justify-center gap-3 bg-warning px-3 py-2 text-center text-sm text-white">
      <span>{t("offline")}</span>
      <button
        type="button"
        className="rounded-[6px] bg-white/15 px-2 py-1 text-xs font-medium"
        onClick={() => window.location.reload()}
      >
        {errors("retry")}
      </button>
    </div>
  );
}
