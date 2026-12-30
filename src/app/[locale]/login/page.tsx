"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useSessionStore } from "@/stores/session-store";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Link } from "@/i18n/navigation";

export default function LoginPage() {
  const t = useTranslations("Account");
  const v = useTranslations("Validation");
  const signInDemo = useSessionStore((state) => state.signInDemo);
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  return (
    <div className="zg-container max-w-md py-8">
      <h1 className="text-2xl font-semibold">{t("signIn")}</h1>
      <p className="mt-2 text-sm text-muted">{t("demoNote")}</p>
      <div className="mt-4 space-y-3">
        <div>
          <Label htmlFor="demoPhone">{t("verifyPhone")}</Label>
          <Input id="demoPhone" defaultValue="09123456789" readOnly />
        </div>
        <div>
          <Label htmlFor="demoCode">{t("verifyHelp")}</Label>
          <Input
            id="demoCode"
            inputMode="numeric"
            value={code}
            onChange={(event) => setCode(event.target.value)}
          />
          {error ? <p className="mt-1 text-xs text-error">{error}</p> : null}
        </div>
        <Button
          className="w-full"
          onClick={() => {
            if (!/^\d{6}$/.test(code.trim())) {
              setError(v("code"));
              return;
            }
            signInDemo();
            router.push("/account");
          }}
        >
          {t("demoSignIn")}
        </Button>
        <Link href="/register" className="block text-sm text-primary">
          {t("register")}
        </Link>
      </div>
    </div>
  );
}
