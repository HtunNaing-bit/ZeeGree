"use client";

import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { usePrefsStore } from "@/stores/prefs-store";
import { Suspense } from "react";

export default function SettingsPage() {
  const t = useTranslations("Account");
  const common = useTranslations("Common");
  const lowDataMode = usePrefsStore((state) => state.lowDataMode);
  const setLowDataMode = usePrefsStore((state) => state.setLowDataMode);

  return (
    <div className="zg-container max-w-lg space-y-5 py-6">
      <h1 className="text-[28px] font-semibold tracking-tight">{t("preferences")}</h1>
      <Suspense>
        <LanguageSwitcher />
      </Suspense>
      <section>
        <h2 className="font-medium">{t("privacy")}</h2>
        <p className="mt-2 text-sm text-muted">{t("privacyBody")}</p>
      </section>
      <section>
        <h2 className="font-medium">{t("security")}</h2>
        <p className="mt-2 text-sm text-muted">{t("securityBody")}</p>
      </section>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={lowDataMode}
          onChange={(event) => setLowDataMode(event.target.checked)}
        />
        {common("lowData")}
      </label>
      <p className="text-sm text-muted">{common("lowDataHelp")}</p>
    </div>
  );
}
