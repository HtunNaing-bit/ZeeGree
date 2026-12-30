"use client";

import { useTranslations } from "next-intl";
import { useSessionStore } from "@/stores/session-store";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  const t = useTranslations("Account");
  const session = useSessionStore();
  return (
    <div className="zg-container max-w-lg py-6">
      <h1 className="text-2xl font-semibold">{t("profile")}</h1>
      <p className="mt-2 text-sm text-muted">{t("demoNote")}</p>
      <div className="mt-4 space-y-3">
        <div>
          <Label>{t("name")}</Label>
          <Input defaultValue={session.displayName} />
        </div>
        <div>
          <Label>{t("phone")}</Label>
          <Input defaultValue={session.phone} />
        </div>
        <Button>{t("profile")}</Button>
      </div>
    </div>
  );
}
