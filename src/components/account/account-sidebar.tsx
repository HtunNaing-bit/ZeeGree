"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { useSessionStore } from "@/stores/session-store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  ["/account", "title"],
  ["/account/profile", "profile"],
  ["/orders", "orders"],
  ["/wishlist", "wishlist"],
  ["/request-product", "requests"],
  ["/compare", "compare"],
  ["/account/recent", "recent"],
  ["/account/addresses", "addresses"],
  ["/account/payments", "payments"],
  ["/account/outstanding", "outstanding"],
  ["/account/coupons", "coupons"],
  ["/account/notifications", "notifications"],
  ["/support", "support"],
  ["/account/settings", "language"],
] as const;

export function AccountSidebar() {
  const t = useTranslations("Account");
  const pathname = usePathname();
  const signedIn = useSessionStore((state) => state.signedIn);
  const signOut = useSessionStore((state) => state.signOut);

  return (
    <aside className="hidden bg-white p-3 lg:block">
      <p className="mb-2 text-sm font-semibold">{t("title")}</p>
      <p className="mb-3 text-xs text-muted">{t("demoNote")}</p>
      {!signedIn ? (
        <div className="mb-3 flex flex-col gap-2">
          <Link href="/login">
            <Button className="w-full">{t("signIn")}</Button>
          </Link>
          <Link href="/register">
            <Button className="w-full" variant="secondary">
              {t("register")}
            </Button>
          </Link>
        </div>
      ) : null}
      <nav className="space-y-0.5">
        {links.map(([href, key]) => (
          <Link
            key={href + key}
            href={href}
            className={cn(
              "block rounded-[4px] px-2 py-1.5 text-sm",
              pathname === href ? "bg-rose font-medium text-header" : "hover:bg-background",
            )}
          >
            {t(key)}
          </Link>
        ))}
      </nav>
      {signedIn ? (
        <Button className="mt-3 w-full" variant="secondary" onClick={signOut}>
          {t("signOut")}
        </Button>
      ) : null}
    </aside>
  );
}
