"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Heart, MapPin, Menu, Package, ShoppingBag, UserRound } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { ZeegreeLogo } from "@/components/brand/logo";
import { LanguageSwitcher } from "./language-switcher";
import { SearchBox } from "./search-box";
import { CategoryMenu } from "./category-menu";
import { LocationPicker } from "./location-picker";
import { MobileDrawer } from "./mobile-drawer";
import { deliveryLocations, isVerifiedDeliveryLocation } from "@/data/locations";
import { usePrefsStore } from "@/stores/prefs-store";
import { useCartStore } from "@/stores/cart-store";
import { useHydrated } from "@/hooks/use-hydrated";
import type { Locale } from "@/types/locale";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/categories?category=for-you", key: "forYou" },
  { href: "/new-arrivals", key: "newArrivals" },
  { href: "/deals", key: "deals" },
  { href: "/local-mart", key: "localMart" },
  { href: "/ready-stock", key: "readyStock" },
  { href: "/pre-orders", key: "preorders" },
  { href: "/request-product", key: "requestProduct" },
  { href: "/support", key: "customerSupport" },
] as const;

function CartLink({ count, hydrated, label }: { count: number; hydrated: boolean; label: string }) {
  return (
    <Link href="/cart" aria-label={label} className="relative flex h-10 w-10 items-center justify-center text-charcoal">
      <ShoppingBag className="h-5 w-5" strokeWidth={1.75} />
      {hydrated && count > 0 ? (
        <span className="absolute right-1 top-1 min-w-4 rounded-full bg-primary px-1 text-center text-[10px] font-semibold text-white">
          {count}
        </span>
      ) : null}
    </Link>
  );
}

export function Header() {
  const t = useTranslations("Header");
  const nav = useTranslations("Nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const hydrated = useHydrated();
  const locationId = usePrefsStore((state) => state.locationId);
  const cartCount = useCartStore((state) =>
    state.items
      .filter((item) => !item.savedForLater)
      .reduce((sum, item) => sum + item.quantity, 0),
  );
  const location = deliveryLocations.find((item) => item.id === locationId);
  const locationName = location
    ? locale === "en"
      ? location.name.en
      : location.name.my
    : "";
  const [collapsed, setCollapsed] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isLocalMart = pathname === "/local-mart" || pathname.startsWith("/local-mart");

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const next = window.scrollY;
      setCollapsed(next > 64 && next >= last);
      last = next;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white">
      <div className="md:hidden">
        <div className="px-3 pb-2 pt-1.5">
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label={nav("menu")}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center"
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            </button>
            <ZeegreeLogo compact className="mr-auto" />
            <Link href="/account" aria-label={t("account")} className="flex h-10 w-10 items-center justify-center">
              <UserRound className="h-5 w-5" strokeWidth={1.75} />
            </Link>
            <CartLink count={cartCount} hydrated={hydrated} label={t("cart")} />
          </div>
          <div className="mt-1">
            <SearchBox compact />
          </div>
          {!collapsed ? (
            <div className="mt-1.5 flex items-center justify-between gap-2">
              <button
                type="button"
                className="flex min-h-7 min-w-0 items-center gap-1 text-[12px] text-charcoal"
                onClick={() => setLocationOpen(true)}
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={1.75} />
                <span className="truncate">{hydrated ? locationName || t("deliverTo") : t("deliverTo")}</span>
                <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted" />
              </button>
              <LanguageSwitcher compact />
            </div>
          ) : null}
        </div>
      </div>

      <div className="hidden md:block">
        <div className="zg-container flex h-[72px] items-center gap-4">
          <ZeegreeLogo className="shrink-0" />
          <button
            type="button"
            className="hidden w-[9.75rem] shrink-0 text-left lg:block"
            onClick={() => setLocationOpen(true)}
          >
            <p className="flex items-center gap-1 text-[12px] leading-4 text-muted">
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
              {t("deliverTo")}
            </p>
            <p className="truncate text-sm font-medium">{hydrated ? locationName : t("deliverTo")}</p>
          </button>
          <div className="min-w-0 flex-1">
            <SearchBox integrated />
          </div>
          <LanguageSwitcher />
          <Link
            href="/account"
            className="hidden items-center gap-1.5 text-[14px] font-medium text-charcoal xl:inline-flex"
          >
            <UserRound className="h-5 w-5" strokeWidth={1.75} />
            {t("account")}
          </Link>
          <Link href="/account" aria-label={t("account")} className="p-1.5 text-charcoal xl:hidden">
            <UserRound className="h-5 w-5" strokeWidth={1.75} />
          </Link>
          <Link
            href="/orders"
            className="hidden items-center gap-1.5 text-[14px] font-medium text-charcoal xl:inline-flex"
          >
            <Package className="h-5 w-5" strokeWidth={1.75} />
            {t("orders")}
          </Link>
          <Link href="/orders" aria-label={t("orders")} className="p-1.5 text-charcoal xl:hidden">
            <Package className="h-5 w-5" strokeWidth={1.75} />
          </Link>
          <Link
            href="/wishlist"
            className="hidden items-center gap-1.5 text-[14px] font-medium text-charcoal lg:inline-flex"
          >
            <Heart className="h-5 w-5" strokeWidth={1.75} />
            {t("wishlist")}
          </Link>
          <Link href="/wishlist" aria-label={t("wishlist")} className="p-1.5 text-charcoal lg:hidden">
            <Heart className="h-5 w-5" strokeWidth={1.75} />
          </Link>
          <Link
            href="/cart"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-charcoal"
          >
            <span className="relative">
              <ShoppingBag className="h-5 w-5" strokeWidth={1.75} />
              {hydrated && cartCount > 0 ? (
                <span className="absolute -right-2 -top-2 min-w-4 rounded-full bg-primary px-1 text-center text-[10px] font-semibold text-white">
                  {cartCount}
                </span>
              ) : null}
            </span>
            <span className="hidden lg:inline">{t("cart")}</span>
          </Link>
        </div>
        <nav className="border-t border-line bg-white">
          <div className="zg-container zg-hscroll flex h-11 items-center gap-1 text-[14px]">
            <CategoryMenu variant="nav" />
            {navItems.map((item) => {
              const path = item.href.split("?")[0];
              const active =
                item.key === "forYou"
                  ? pathname === "/categories" && searchParams.get("category") === "for-you"
                  : pathname === path || pathname.startsWith(`${path}/`);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={cn(
                    "relative shrink-0 whitespace-nowrap px-3 py-2.5 text-charcoal transition-colors duration-150 hover:text-primary",
                    active && "font-medium text-charcoal",
                  )}
                >
                  {nav(item.key)}
                  {active ? <span className="absolute inset-x-3 bottom-0 h-0.5 bg-primary" /> : null}
                </Link>
              );
            })}
          </div>
        </nav>
        {location && !isVerifiedDeliveryLocation(location.id) ? (
          <p className="bg-white px-4 py-1 text-center text-[13px] text-muted">
            {t("coveragePending", { place: locationName })}
          </p>
        ) : null}
      </div>
      <MobileDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      <LocationPicker
        open={locationOpen}
        onClose={() => setLocationOpen(false)}
        allowClear={isLocalMart}
        onSelect={(id) => {
          if (!isLocalMart) return;
          router.push(id ? `/local-mart?township=${id}` : "/local-mart?township=all");
        }}
      />
    </header>
  );
}
