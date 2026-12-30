"use client";

import { useTranslations } from "next-intl";

export default function AddressesPage() {
  const t = useTranslations("Account");
  const checkout = useTranslations("Checkout");
  return (
    <div className="zg-container max-w-lg py-6">
      <h1 className="text-2xl font-semibold">{t("addresses")}</h1>
      <div className="mt-4 rounded-[12px] border border-line bg-white p-4 text-sm">
        <p className="font-medium">Demo Customer</p>
        <p>09123456789</p>
        <p>Sittwe, Ward 3</p>
        <p>Near Myoma Market, house with blue gate</p>
        <p className="mt-2 text-muted">{checkout("addressHelp")}</p>
      </div>
    </div>
  );
}
