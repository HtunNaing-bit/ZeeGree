"use client";

import { FormEvent, useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function LocalMartSearch({ township }: { township?: string }) {
  const t = useTranslations("LocalMart");
  const router = useRouter();
  const [query, setQuery] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (township) params.set("township", township);
    if (query.trim()) params.set("q", query.trim());
    params.set("mart", "1");
    router.push(`/local-mart?${params.toString()}`);
  }

  return (
    <form className="mb-3 flex gap-2" onSubmit={submit}>
      <Input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={t("searchPlaceholder")}
        aria-label={t("searchPlaceholder")}
      />
      <Button type="submit">{t("searchAction")}</Button>
    </form>
  );
}
