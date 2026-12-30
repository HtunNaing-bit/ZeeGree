"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./language-switcher";
import { usePrefsStore } from "@/stores/prefs-store";
import { useSessionStore } from "@/stores/session-store";

const groups = [
  {
    title: "shopGroup",
    items: [
      ["/", "home"],
      ["/categories?category=for-you", "forYou"],
      ["/categories", "allCategories"],
      ["/local-mart", "localMart"],
      ["/ready-stock", "readyStock"],
      ["/pre-orders", "preorders"],
      ["/deals", "deals"],
      ["/request-product", "requestProduct"],
    ],
  },
  {
    title: "accountGroup",
    items: [
      ["/orders", "myOrders"],
      ["/wishlist", "wishlist"],
      ["/account/recent", "recentlyViewed"],
      ["/account/payments", "paymentHistory"],
      ["/account/settings", "settings"],
    ],
  },
  {
    title: "helpGroup",
    items: [
      ["/support", "customerSupport"],
      ["/shipping", "shippingInfo"],
      ["/returns", "returnsRefunds"],
      ["/privacy", "privacyPolicy"],
      ["/terms", "termsConditions"],
    ],
  },
] as const;

export function MobileDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const t = useTranslations("Nav");
  const account = useTranslations("Account");
  const common = useTranslations("Common");
  const signedIn = useSessionStore((state) => state.signedIn);
  const displayName = useSessionStore((state) => state.displayName);
  const lowDataMode = usePrefsStore((state) => state.lowDataMode);
  const setLowDataMode = usePrefsStore((state) => state.setLowDataMode);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const pushed = useRef(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!pushed.current) {
      window.history.pushState({ zgMenu: true }, "");
      pushed.current = true;
    }
    const onPop = () => {
      pushed.current = false;
      onClose();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !panelRef.current) return;
      const nodes = panelRef.current.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled]), select, input",
      );
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("popstate", onPop);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [open, onClose]);

  function closeMenu(navigate = false) {
    onClose();
    if (pushed.current && window.history.state?.zgMenu) {
      pushed.current = false;
      if (navigate) window.history.replaceState(null, "");
      else window.history.back();
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] md:hidden">
      <button
        type="button"
        aria-label={common("close")}
        className="absolute inset-0 bg-charcoal/40"
        onClick={() => closeMenu()}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="absolute inset-y-0 left-0 flex w-[min(22rem,88vw)] flex-col bg-white"
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div className="min-w-0">
            <p id={titleId} className="truncate text-[16px] font-semibold text-charcoal">
              {signedIn ? displayName || account("title") : t("signInProfile")}
            </p>
            <Link
              href={signedIn ? "/account" : "/login"}
              className="text-[13px] text-primary"
              onClick={() => closeMenu(true)}
            >
              {signedIn ? account("profile") : account("signIn")}
            </Link>
          </div>
          <button
            ref={closeRef}
            type="button"
            aria-label={common("close")}
            className="flex h-10 w-10 items-center justify-center"
            onClick={() => closeMenu()}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-2 py-3">
          {groups.map((group) => (
            <section key={group.title} className="mb-4">
              <h2 className="px-3 pb-1 text-[12px] font-medium text-muted">{t(group.title)}</h2>
              {group.items.map(([href, key]) => (
                <Link
                  key={href}
                  href={href}
                  className="flex min-h-11 items-center rounded-[8px] px-3 text-[15px] text-charcoal hover:bg-background"
                  onClick={() => closeMenu(true)}
                >
                  {t(key)}
                </Link>
              ))}
            </section>
          ))}
          <section className="mb-4 px-3">
            <h2 className="pb-2 text-[12px] font-medium text-muted">{t("language")}</h2>
            <LanguageSwitcher />
          </section>
          <label className="flex min-h-11 items-center justify-between px-3 text-[15px]">
            <span>{t("lowData")}</span>
            <input
              type="checkbox"
              checked={lowDataMode}
              onChange={(event) => setLowDataMode(event.target.checked)}
            />
          </label>
        </div>
      </div>
    </div>
  );
}
