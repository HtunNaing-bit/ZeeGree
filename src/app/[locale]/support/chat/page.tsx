"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { demoThreads } from "@/data/support";
import { localize, type Locale } from "@/types/locale";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useHydrated } from "@/hooks/use-hydrated";

export default function ChatPage() {
  const t = useTranslations("Support");
  const locale = useLocale() as Locale;
  const [threadId, setThreadId] = useState(demoThreads[0]?.id ?? "th_1");
  const [draft, setDraft] = useState("");
  const [extra, setExtra] = useState<string[]>([]);
  const hydrated = useHydrated();
  const thread = demoThreads.find((item) => item.id === threadId) ?? demoThreads[0];
  const params = hydrated ? new URLSearchParams(window.location.search) : null;
  const product = params?.get("product");
  const topic = params?.get("topic");
  const order = params?.get("order");
  const context = product
    ? `${t("productHelp")}: ${product}`
    : order
      ? `${t("orderHelp")}: ${order}`
      : topic === "request"
        ? t("requestHelp")
        : "";

  if (!thread) return null;

  return (
    <div className="zg-container grid min-h-[70vh] gap-3 py-4 lg:grid-cols-[260px_1fr]">
      <aside className="space-y-2 bg-white p-3">
        <h1 className="text-lg font-semibold">{t("chat")}</h1>
        <p className="text-xs text-muted">{t("simulated")}</p>
        {demoThreads.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setThreadId(item.id)}
            className={`block w-full rounded-[4px] border p-2.5 text-left text-sm ${
              item.id === threadId ? "border-header bg-rose" : "border-line bg-white"
            }`}
          >
            {item.orderNumber ?? item.topic}
            {item.unread ? <span className="ml-2 text-primary">●</span> : null}
          </button>
        ))}
      </aside>
      <section className="flex min-h-[60vh] flex-col bg-white p-4">
        {context ? (
          <div className="mb-3 rounded-[8px] bg-soft-blue px-3 py-2 text-sm">{context}</div>
        ) : null}
        {thread.orderNumber ? (
          <div className="mb-3 rounded-[8px] bg-soft-red px-3 py-2 text-sm">
            {thread.orderNumber}
          </div>
        ) : null}
        <div className="space-y-3">
          {thread.messages.map((message) => (
            <div
              key={message.id}
              className={`max-w-[80%] rounded-[10px] px-3 py-2 text-sm ${
                message.from === "customer" ? "ml-auto bg-rose" : "bg-ivory"
              }`}
            >
              <p>{localize(message.body, locale)}</p>
              <p className="mt-1 text-[11px] text-muted">
                {new Date(message.at).toLocaleString(locale === "en" ? "en-GB" : "my-MM", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </p>
            </div>
          ))}
          {extra.map((message) => (
            <div key={message} className="ml-auto max-w-[80%] rounded-[10px] bg-rose px-3 py-2 text-sm">
              {message}
            </div>
          ))}
        </div>
        <form
          className="mt-4 flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            if (!draft.trim()) return;
            setExtra((items) => [...items, draft.trim()]);
            setDraft("");
          }}
        >
          <Input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={t("placeholder")}
          />
          <label className="flex h-11 items-center rounded-[10px] border border-line px-3 text-xs">
            {t("attach")}
            <input type="file" className="hidden" />
          </label>
          <Button type="submit">{t("send")}</Button>
        </form>
      </section>
    </div>
  );
}
