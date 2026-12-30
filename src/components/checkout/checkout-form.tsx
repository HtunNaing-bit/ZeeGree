"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { addressSchema, type AddressInput } from "@/lib/checkout-schema";
import { townshipNames, townships } from "@/data/locations";
import { getProductById } from "@/data/products";
import { calculateCartTotals } from "@/lib/cart-math";
import {
  estimateGroupedShippingMmk,
  fulfillmentGroup,
  groupedShippingTotal,
} from "@/lib/fulfillment";
import { couponDiscountMmk } from "@/lib/coupons";
import { calculateDeposit } from "@/lib/deposit";
import { formatMmk } from "@/lib/money";
import { localize, type Locale } from "@/types/locale";
import { useCartStore } from "@/stores/cart-store";
import { useCheckoutStore } from "@/stores/checkout-store";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { MenuSelect } from "@/components/ui/menu-select";
import { z } from "zod";

const customerSchema = z.object({
  fullName: z.string().trim().min(2),
  phone: z.string().trim().regex(/^09\d{7,9}$/),
  email: z.string().trim().email().optional().or(z.literal("")),
});

export function CheckoutForm() {
  const t = useTranslations("Checkout");
  const v = useTranslations("Validation");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const checkout = useCheckoutStore();
  const items = useCartStore((state) => state.items);
  const couponCode = useCartStore((state) => state.couponCode);
  const [step, setStep] = useState(1);

  const customerForm = useForm({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      fullName: checkout.customerName,
      phone: checkout.phone,
      email: checkout.email,
    },
  });

  const addressForm = useForm<AddressInput>({
    resolver: zodResolver(addressSchema),
    defaultValues: checkout.address ?? {
      fullName: checkout.customerName,
      phone: checkout.phone,
      alternativePhone: "",
      state: "Rakhine",
      township: "Sittwe",
      ward: "",
      detailedAddress: "",
      landmark: "",
      instructions: "",
    },
  });
  const township = useWatch({ control: addressForm.control, name: "township" });

  useEffect(() => {
    if (step !== 2) return;
    const current = addressForm.getValues();
    addressForm.reset({
      ...current,
      fullName: current.fullName || checkout.customerName,
      phone: current.phone || checkout.phone,
    });
  }, [addressForm, checkout.customerName, checkout.phone, step]);

  const selected = items.filter((item) => item.selected && !item.savedForLater);
  const totals = useMemo(() => {
    const lines = selected.map((item) => ({
      unitPriceMmk: getProductById(item.productId)?.sellingPriceMmk ?? 0,
      quantity: item.quantity,
      selected: true,
    }));
    const products = selected
      .map((item) => getProductById(item.productId))
      .filter((product) => product != null);
    const subtotal = calculateCartTotals({ lines }).subtotalMmk;
    return calculateCartTotals({
      lines,
      discountMmk: couponDiscountMmk(couponCode, subtotal),
      shippingMmk: groupedShippingTotal(
        estimateGroupedShippingMmk({
          groups: products.map((product) => fulfillmentGroup(product)),
          township: checkout.address?.township,
          internationalReadyStock: products.some(
            (product) =>
              fulfillmentGroup(product) === "ready-stock" && product.countryOfOrigin === "IN",
          ),
        }),
      ),
    });
  }, [selected, couponCode, checkout.address?.township]);

  const depositEligible = selected.every(
    (item) => getProductById(item.productId)?.depositEligible,
  );
  const deposit = calculateDeposit({
    orderTotalMmk: totals.totalMmk,
    depositEligible,
    depositPercent: 30,
    paymentPlan: checkout.paymentPlan,
  });

  const stepLabels = [
    t("customer"),
    t("address"),
    t("delivery"),
    t("payment"),
    t("review"),
  ];

  return (
    <div className="zg-container grid gap-4 py-4 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="rounded-[12px] bg-white p-4">
      <h1 className="text-[22px] font-semibold">{t("title")}</h1>
      <ol className="mt-3 flex gap-1" aria-label={t("title")}>
        {stepLabels.map((label, index) => (
          <li
            key={label}
            className={`h-1 flex-1 rounded-full ${index < step ? "bg-primary" : "bg-line"}`}
          >
            <span className="sr-only">{label}</span>
          </li>
        ))}
      </ol>
      <p className="mt-2 text-sm text-muted">
        {step}/5 · {stepLabels[step - 1]}
      </p>

      {step === 1 ? (
        <form
          className="mt-5 space-y-3"
          onSubmit={customerForm.handleSubmit((values) => {
            checkout.setCustomer({
              customerName: values.fullName,
              phone: values.phone,
              email: values.email ?? "",
            });
            setStep(2);
          })}
        >
          <h2 className="font-medium">{t("customer")}</h2>
          <div>
            <Label htmlFor="fullName">{t("fullName")}</Label>
            <Input id="fullName" {...customerForm.register("fullName")} />
            {customerForm.formState.errors.fullName ? (
              <p className="text-xs text-error">{v("required")}</p>
            ) : null}
          </div>
          <div>
            <Label htmlFor="phone">{t("phone")}</Label>
            <Input id="phone" {...customerForm.register("phone")} />
            {customerForm.formState.errors.phone ? (
              <p className="text-xs text-error">{v("phone")}</p>
            ) : null}
          </div>
          <div>
            <Label htmlFor="email">{t("email")}</Label>
            <Input id="email" {...customerForm.register("email")} />
            {customerForm.formState.errors.email ? (
              <p className="text-xs text-error">{v("email")}</p>
            ) : null}
          </div>
          <Button type="submit">{t("continue")}</Button>
        </form>
      ) : null}

      {step === 2 ? (
        <form
          className="mt-5 space-y-3"
          onSubmit={addressForm.handleSubmit((values) => {
            checkout.setAddress(values);
            setStep(3);
          })}
        >
          <h2 className="font-medium">{t("address")}</h2>
          <p className="text-sm text-muted">{t("addressHelp")}</p>
          <div>
            <Label htmlFor="addressName">{t("fullName")}</Label>
            <Input id="addressName" {...addressForm.register("fullName")} />
          </div>
          <div>
            <Label htmlFor="addressPhone">{t("phone")}</Label>
            <Input id="addressPhone" {...addressForm.register("phone")} />
            {addressForm.formState.errors.phone ? (
              <p className="text-xs text-error">{v("phone")}</p>
            ) : null}
          </div>
          <div>
            <Label htmlFor="altPhone">{t("altPhone")}</Label>
            <Input id="altPhone" {...addressForm.register("alternativePhone")} />
          </div>
          <div>
            <Label htmlFor="state">{t("state")}</Label>
            <Input id="state" {...addressForm.register("state")} />
          </div>
          <div>
            <Label htmlFor="township">{t("township")}</Label>
            <MenuSelect
              label={t("township")}
              value={township}
              options={townships.map((township) => ({
                value: township,
                label:
                  locale === "en"
                    ? townshipNames[township].en
                    : townshipNames[township].my,
              }))}
              onChange={(value) =>
                addressForm.setValue("township", value, { shouldValidate: true })
              }
            />
          </div>
          <div>
            <Label htmlFor="ward">{t("ward")}</Label>
            <Input id="ward" {...addressForm.register("ward")} />
          </div>
          <div>
            <Label htmlFor="details">{t("details")}</Label>
            <Textarea id="details" {...addressForm.register("detailedAddress")} />
            {addressForm.formState.errors.detailedAddress ? (
              <p className="text-xs text-error">{v("address")}</p>
            ) : null}
          </div>
          <div>
            <Label htmlFor="landmark">{t("landmark")}</Label>
            <Input id="landmark" {...addressForm.register("landmark")} />
          </div>
          <div>
            <Label htmlFor="instructions">{t("instructions")}</Label>
            <Textarea id="instructions" {...addressForm.register("instructions")} />
          </div>
          <div className="flex gap-2">
            <Button type="button" variant="secondary" onClick={() => setStep(1)}>
              {t("back")}
            </Button>
            <Button type="submit">{t("continue")}</Button>
          </div>
        </form>
      ) : null}

      {step === 3 ? (
        <div className="mt-5 space-y-3">
          <h2 className="font-medium">{t("delivery")}</h2>
          {(["standard", "express", "pickup"] as const).map((method) => (
            <label
              key={method}
              className="flex items-center gap-2 rounded-[10px] border border-line bg-white p-3 text-sm"
            >
              <input
                type="radio"
                checked={checkout.deliveryMethod === method}
                onChange={() => checkout.setDeliveryMethod(method)}
              />
              {t(method)}
            </label>
          ))}
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => setStep(2)}>
              {t("back")}
            </Button>
            <Button onClick={() => setStep(4)}>{t("continue")}</Button>
          </div>
        </div>
      ) : null}

      {step === 4 ? (
        <div className="mt-5 space-y-3">
          <h2 className="font-medium">{t("payment")}</h2>
          <label className="flex items-center gap-2 rounded-[10px] border border-line bg-white p-3 text-sm">
            <input
              type="radio"
              checked={checkout.paymentPlan === "full"}
              onChange={() => checkout.setPaymentPlan("full")}
            />
            {t("fullPayment")}
          </label>
          <label className="flex items-center gap-2 rounded-[10px] border border-line bg-white p-3 text-sm">
            <input
              type="radio"
              checked={checkout.paymentPlan === "deposit"}
              onChange={() => checkout.setPaymentPlan("deposit")}
              disabled={!depositEligible}
            />
            {t("partialDeposit")}
          </label>
          {!depositEligible ? (
            <p className="text-xs text-muted">{t("depositUnavailable")}</p>
          ) : null}
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => setStep(3)}>
              {t("back")}
            </Button>
            <Button onClick={() => setStep(5)}>{t("continue")}</Button>
          </div>
        </div>
      ) : null}

      {step === 5 ? (
        <div className="mt-5 space-y-3">
          <h2 className="font-medium">{t("review")}</h2>
          <div className="rounded-[12px] border border-line bg-white p-4 text-sm">
            <p>
              {checkout.customerName} · {checkout.phone}
            </p>
            <p className="mt-2">
              {checkout.address?.fullName}, {checkout.address?.township},{" "}
              {checkout.address?.ward}
            </p>
            <p>{checkout.address?.detailedAddress}</p>
            <p className="mt-2">{t(checkout.deliveryMethod)}</p>
            <p>{checkout.paymentPlan === "deposit" ? t("partialDeposit") : t("fullPayment")}</p>
            <ul className="mt-3 space-y-1">
              {selected.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <li key={item.key} className="flex justify-between gap-3">
                    <span>
                      {localize(product.name, locale)} × {item.quantity}
                    </span>
                    <span>{formatMmk(product.sellingPriceMmk * item.quantity, locale)}</span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3">
              {t("shipping")}: {formatMmk(totals.shippingMmk, locale)}
            </p>
            <p className="mt-1 font-semibold">
              {t("orderTotal")}: {formatMmk(totals.totalMmk, locale)}
            </p>
            <p>
              {t("payNow")}: {formatMmk(deposit.payNowMmk, locale)}
            </p>
            <p>
              {t("remaining")}: {formatMmk(deposit.remainingBalanceMmk, locale)}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => setStep(4)}>
              {t("back")}
            </Button>
            <Button
              disabled={selected.length === 0 || !checkout.address}
              onClick={() => router.push("/checkout/payment")}
            >
              {t("continue")}
            </Button>
          </div>
        </div>
      ) : null}
      </div>
      <aside className="h-fit rounded-[12px] bg-white p-4 lg:sticky lg:top-[124px]">
        <p className="text-sm font-semibold">{t("review")}</p>
        <ul className="mt-3 space-y-2 text-sm">
          {selected.map((item) => {
            const product = getProductById(item.productId);
            if (!product) return null;
            return (
              <li key={item.key} className="flex justify-between gap-3">
                <span>
                  {localize(product.name, locale)} × {item.quantity}
                </span>
                <span className="shrink-0 whitespace-nowrap">
                  {formatMmk(product.sellingPriceMmk * item.quantity, locale)}
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-sm">
          {t("shipping")}: {formatMmk(totals.shippingMmk, locale)}
        </p>
        <p className="text-sm font-semibold">
          {t("orderTotal")}: {formatMmk(totals.totalMmk, locale)}
        </p>
        <p className="text-sm">
          {t("payNow")}: {formatMmk(deposit.payNowMmk, locale)}
        </p>
        <p className="text-sm">
          {t("remaining")}: {formatMmk(deposit.remainingBalanceMmk, locale)}
        </p>
      </aside>
    </div>
  );
}
