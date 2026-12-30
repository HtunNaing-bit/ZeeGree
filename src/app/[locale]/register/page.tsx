"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useSessionStore } from "@/stores/session-store";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

export default function RegisterPage() {
  const t = useTranslations("Account");
  const signInDemo = useSessionStore((state) => state.signInDemo);
  const router = useRouter();

  return (
    <div className="zg-container max-w-md py-8">
      <h1 className="text-2xl font-semibold">{t("register")}</h1>
      <p className="mt-2 text-sm text-muted">{t("demoNote")}</p>
      <div className="mt-4 space-y-3">
        <div>
          <Label>{t("name")}</Label>
          <Input defaultValue="Demo Customer" />
        </div>
        <div>
          <Label>{t("phone")}</Label>
          <Input defaultValue="09123456789" />
        </div>
        <Button
          className="w-full"
          onClick={() => {
            signInDemo();
            router.push("/account");
          }}
        >
          {t("demoSignIn")}
        </Button>
      </div>
    </div>
  );
}
