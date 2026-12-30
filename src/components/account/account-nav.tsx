"use client";

import {
  Bell,
  ChevronRight,
  Clock3,
  CreditCard,
  GitCompare,
  Heart,
  HelpCircle,
  History,
  Languages,
  Lock,
  MapPin,
  MessageSquare,
  Package,
  RotateCcw,
  Shield,
  ShoppingBag,
  Ticket,
  UserRound,
  WifiOff,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useSessionStore } from "@/stores/session-store";
import { usePrefsStore } from "@/stores/prefs-store";
import { Button } from "@/components/ui/button";

function maskPhone(phone: string) {
  if (phone.length < 6) return phone;
  return `${phone.slice(0, 3)}****${phone.slice(-2)}`;
}

function Row({
  href,
  icon: Icon,
  label,
  trailing,
}: {
  href: string;
  icon: typeof Heart;
  label: string;
  trailing?: string;
}) {
  return (
    <Link href={href} className="flex min-h-12 items-center gap-3 px-4 text-[15px]">
      <Icon className="h-5 w-5 text-charcoal" />
      <span className="min-w-0 flex-1">{label}</span>
      {trailing ? <span className="text-[13px] text-muted">{trailing}</span> : null}
      <ChevronRight className="h-4 w-4 text-muted" />
    </Link>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-4 overflow-hidden rounded-[12px] bg-white">
      <h2 className="px-4 pt-3 text-[13px] font-medium text-muted">{title}</h2>
      <div className="divide-y divide-line">{children}</div>
    </section>
  );
}

export function AccountNav() {
  const t = useTranslations("Account");
  const ordersT = useTranslations("Orders");
  const signedIn = useSessionStore((state) => state.signedIn);
  const displayName = useSessionStore((state) => state.displayName);
  const phone = useSessionStore((state) => state.phone);
  const orders = useSessionStore((state) => state.orders);
  const signOut = useSessionStore((state) => state.signOut);
  const lowDataMode = usePrefsStore((state) => state.lowDataMode);

  const counts = {
    toPay: orders.filter((order) => order.status === "awaiting-payment" || order.status === "pending-verification").length,
    processing: orders.filter((order) => order.status === "processing").length,
    shipping: orders.filter((order) => order.status === "in-transit" || order.status === "ready-for-delivery").length,
    delivered: orders.filter((order) => order.status === "delivered").length,
  };

  return (
    <div className="py-1">
      <section className="rounded-[12px] bg-white p-4">
        <div className="flex items-center gap-3">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-background">
            <UserRound className="h-7 w-7 text-muted" />
          </span>
          <div className="min-w-0 flex-1">
            {signedIn ? (
              <>
                <p className="text-[18px] font-semibold">{displayName}</p>
                <p className="text-[13px] text-muted">{maskPhone(phone)}</p>
              </>
            ) : (
              <>
                <p className="text-[18px] font-semibold">{t("welcome")}</p>
                <p className="text-[13px] text-muted">{t("demoNote")}</p>
              </>
            )}
          </div>
        </div>
        {!signedIn ? (
          <div className="mt-4 flex gap-2">
            <Link href="/login" className="flex-1">
              <Button className="w-full">{t("signIn")}</Button>
            </Link>
            <Link href="/register" className="flex-1">
              <Button className="w-full" variant="secondary">
                {t("createAccount")}
              </Button>
            </Link>
          </div>
        ) : (
          <div className="mt-4 flex gap-2">
            <Link href="/account/profile" className="flex-1">
              <Button className="w-full" variant="secondary">
                {t("editProfile")}
              </Button>
            </Link>
            <Link href="/account/settings" className="flex-1">
              <Button className="w-full" variant="secondary">
                {t("preferences")}
              </Button>
            </Link>
          </div>
        )}
        <p className="mt-3 rounded-[8px] bg-soft-red px-3 py-2 text-[12px] text-primary">{t("demoMode")}</p>
      </section>

      <section className="mt-4 rounded-[12px] bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[16px] font-semibold">{t("orders")}</h2>
          <Link href="/orders" className="text-[13px] text-primary">
            {t("viewAll")}
          </Link>
        </div>
        <div className="grid grid-cols-4 gap-2 text-center">
          {[
            ["/orders?tab=to-pay", ordersT("tabToPay"), counts.toPay, CreditCard],
            ["/orders?tab=processing", ordersT("tabProcessing"), counts.processing, Package],
            ["/orders?tab=shipping", ordersT("tabShipping"), counts.shipping, ShoppingBag],
            ["/orders?tab=delivered", ordersT("tabDelivered"), counts.delivered, History],
          ].map(([href, label, count, Icon]) => {
            const Glyph = Icon as typeof Package;
            return (
              <Link key={String(label)} href={String(href)} className="rounded-[10px] bg-background px-1 py-3">
                <Glyph className="mx-auto h-5 w-5" />
                <span className="mt-1 block text-[16px] font-semibold">{count as number}</span>
                <span className="block text-[11px] leading-4 text-muted">{label as string}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <Group title={t("shopping")}>
        <Row href="/wishlist" icon={Heart} label={t("wishlist")} />
        <Row href="/account/recent" icon={Clock3} label={t("recent")} />
        <Row href="/request-product" icon={MessageSquare} label={t("requests")} />
        <Row href="/compare" icon={GitCompare} label={t("compare")} />
        <Row href="/orders" icon={RotateCcw} label={t("buyAgain")} />
      </Group>

      <Group title={t("paymentsGroup")}>
        <Row href="/account/outstanding" icon={CreditCard} label={t("outstanding")} />
        <Row href="/account/payments" icon={History} label={t("payments")} />
        <Row href="/orders" icon={RotateCcw} label={t("refunds")} />
      </Group>

      <Group title={t("preferencesGroup")}>
        <Row href="/account/addresses" icon={MapPin} label={t("addresses")} />
        <Row href="/account/settings" icon={Languages} label={t("language")} />
        <Row href="/account/notifications" icon={Bell} label={t("notifications")} />
        <Row href="/account/settings" icon={WifiOff} label={t("lowData")} trailing={lowDataMode ? t("on") : t("off")} />
        <Row href="/account/settings" icon={Shield} label={t("privacy")} />
        <Row href="/account/settings" icon={Lock} label={t("security")} />
      </Group>

      <Group title={t("supportGroup")}>
        <Row href="/support/chat" icon={MessageSquare} label={t("support")} />
        <Row href="/support" icon={Ticket} label={t("tickets")} />
        <Row href="/support" icon={HelpCircle} label={t("helpCenter")} />
        <Row href="/orders" icon={RotateCcw} label={t("returnRequests")} />
        <Row href="/about" icon={Package} label={t("about")} />
      </Group>

      {signedIn ? (
        <Button className="mt-4 w-full" variant="secondary" onClick={signOut}>
          {t("signOut")}
        </Button>
      ) : null}
    </div>
  );
}
