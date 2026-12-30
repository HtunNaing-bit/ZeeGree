"use client";

import { FormEvent, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRequestStore } from "@/stores/request-store";
import { validateRequestUrl, type ProductRequest } from "@/lib/request-product";
import { formatMmk } from "@/lib/money";
import type { Locale } from "@/types/locale";
import { useHydrated } from "@/hooks/use-hydrated";

export function RequestProductView() {
  const t = useTranslations("Request");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const hydrated = useHydrated();
  const requests = useRequestStore((state) => state.requests);
  const addRequest = useRequestStore((state) => state.addRequest);
  const [error, setError] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [productName, setProductName] = useState("");
  const [imageName, setImageName] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [preferredSize, setPreferredSize] = useState("");
  const [preferredColor, setPreferredColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [instructions, setInstructions] = useState("");
  const [budget, setBudget] = useState("");

  function onImage(file?: File) {
    if (!file) return;
    if (file.size > 180_000) {
      setError(t("imageTooLarge"));
      return;
    }
    setImageName(file.name);
    const reader = new FileReader();
    reader.onload = () => setImagePreview(String(reader.result ?? ""));
    reader.readAsDataURL(file);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (!productName.trim() && !sourceUrl.trim()) {
      setError(t("needNameOrUrl"));
      return;
    }
    const urlCheck = validateRequestUrl(sourceUrl);
    if (!urlCheck.ok) {
      setError(t("invalidUrl"));
      return;
    }
    const id = `req_${crypto.randomUUID().slice(0, 8)}`;
    const request: ProductRequest = {
      id,
      createdAt: new Date().toISOString().slice(0, 10),
      status: "submitted",
      marketplace: urlCheck.marketplace,
      sourceUrl: sourceUrl.trim() || undefined,
      productName: productName.trim() || t("unnamed"),
      imageName: imageName || undefined,
      imagePreview: imagePreview || undefined,
      preferredSize: preferredSize || undefined,
      preferredColor: preferredColor || undefined,
      quantity: Math.max(1, quantity),
      instructions: instructions || undefined,
      targetBudgetMmk: budget ? Number(budget) : undefined,
    };
    addRequest(request);
    router.push(`/request-product/${id}`);
  }

  return (
    <div className="zg-container grid gap-4 py-6 lg:grid-cols-[1.1fr_0.9fr]">
      <form className="rounded-[8px] bg-white p-4" onSubmit={submit}>
        <h1 className="text-2xl font-semibold text-navy">{t("title")}</h1>
        <p className="mt-2 text-sm text-muted">{t("intro")}</p>
        <p className="mt-2 text-xs text-muted">{t("noFetch")}</p>
        <div className="mt-4 space-y-3">
          <div>
            <Label htmlFor="sourceUrl">{t("url")}</Label>
            <Input
              id="sourceUrl"
              value={sourceUrl}
              onChange={(event) => setSourceUrl(event.target.value)}
              placeholder="https://www.amazon.in/..."
            />
          </div>
          <div>
            <Label htmlFor="productName">{t("name")}</Label>
            <Input
              id="productName"
              value={productName}
              onChange={(event) => setProductName(event.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="productImage">{t("image")}</Label>
            <input
              id="productImage"
              type="file"
              accept="image/*"
              onChange={(event) => onImage(event.target.files?.[0])}
            />
            {imageName ? <p className="mt-1 text-xs text-muted">{imageName}</p> : null}
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <Label htmlFor="size">{t("size")}</Label>
              <Input id="size" value={preferredSize} onChange={(event) => setPreferredSize(event.target.value)} />
            </div>
            <div>
              <Label htmlFor="color">{t("color")}</Label>
              <Input id="color" value={preferredColor} onChange={(event) => setPreferredColor(event.target.value)} />
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <Label htmlFor="quantity">{t("quantity")}</Label>
              <Input
                id="quantity"
                type="number"
                min={1}
                value={quantity}
                onChange={(event) => setQuantity(Number(event.target.value) || 1)}
              />
            </div>
            <div>
              <Label htmlFor="budget">{t("budget")}</Label>
              <Input
                id="budget"
                type="number"
                min={0}
                value={budget}
                onChange={(event) => setBudget(event.target.value)}
              />
            </div>
          </div>
          <div>
            <Label htmlFor="instructions">{t("instructions")}</Label>
            <Textarea
              id="instructions"
              value={instructions}
              onChange={(event) => setInstructions(event.target.value)}
            />
          </div>
          {error ? <p className="text-sm text-error">{error}</p> : null}
          <Button type="submit">{t("submit")}</Button>
        </div>
      </form>
      <aside className="rounded-[8px] bg-white p-4">
        <h2 className="font-semibold">{t("history")}</h2>
        <p className="mt-1 text-xs text-muted">{t("demoNote")}</p>
        {!hydrated ? null : requests.length ? (
          <div className="mt-3 space-y-2">
            {requests.map((request) => (
              <Link
                key={request.id}
                href={`/request-product/${request.id}`}
                className="block rounded-[8px] border border-line p-3 text-sm"
              >
                <p className="font-medium">{request.productName}</p>
                <p className="text-xs text-muted">{t(`status.${request.status}`)}</p>
                {request.targetBudgetMmk ? (
                  <p className="text-xs">{formatMmk(request.targetBudgetMmk, locale)}</p>
                ) : null}
              </Link>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-sm text-muted">{t("empty")}</p>
        )}
        <Link href="/support/chat?topic=request" className="mt-4 inline-block text-sm text-ocean">
          {t("help")}
        </Link>
      </aside>
    </div>
  );
}
