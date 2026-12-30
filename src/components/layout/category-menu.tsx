"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Menu } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { browseCategories } from "@/data/browse-categories";
import { CategoryImage } from "@/components/categories/category-image";
import { localize, type Locale } from "@/types/locale";
import { products } from "@/data/products";
import { productImage } from "@/lib/images";
import { ProductPhoto } from "@/components/products/product-photo";
import { cn } from "@/lib/utils";

export function CategoryMenu({
  variant = "nav",
}: {
  variant?: "header" | "nav";
}) {
  const t = useTranslations("Nav");
  const home = useTranslations("Home");
  const locale = useLocale() as Locale;
  const [open, setOpen] = useState(false);
  const [activeSlug, setActiveSlug] = useState(browseCategories[1]?.slug ?? "mobiles");
  const [coords, setCoords] = useState({ top: 0, left: 16 });
  const closeTimer = useRef<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonId = useId();
  const menuId = useId();

  const active = useMemo(
    () => browseCategories.find((category) => category.slug === activeSlug) ?? browseCategories[0],
    [activeSlug],
  );
  const featured = useMemo(() => {
    const slugs = [
      ...new Set(active?.groups.flatMap((group) => group.types.flatMap((type) => type.productSlugs)) ?? []),
    ];
    return slugs
      .map((slug) => products.find((product) => product.slug === slug))
      .filter((product) => product && productImage(product))
      .slice(0, 3);
  }, [active]);

  function placeMenu() {
    const rect = rootRef.current?.getBoundingClientRect();
    if (!rect) return;
    const width = Math.min(1180, window.innerWidth - 32);
    const left = Math.min(Math.max(16, rect.left), window.innerWidth - width - 16);
    setCoords({ top: rect.bottom + 6, left });
  }

  function openMenu() {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    placeMenu();
    setOpen(true);
  }

  function closeMenuSoon() {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 160);
  }

  useEffect(() => {
    function onPointer(event: MouseEvent) {
      const target = event.target as Node;
      if (!rootRef.current?.contains(target) && !menuRef.current?.contains(target)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={closeMenuSoon}
    >
      <button
        id={buttonId}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="true"
        className={
          variant === "header"
            ? "inline-flex h-10 items-center gap-1 rounded-[8px] px-2 text-sm text-charcoal hover:bg-background"
            : "inline-flex h-11 shrink-0 items-center gap-1 whitespace-nowrap px-3 text-[14px] font-medium text-charcoal hover:text-primary"
        }
        onClick={() => {
          placeMenu();
          setOpen((value) => !value);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            openMenu();
          }
        }}
      >
        {variant === "nav" ? <Menu className="h-4 w-4" strokeWidth={1.75} /> : null}
        <span>{t("allCategories")}</span>
        <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.75} />
      </button>
      {open && active
        ? createPortal(
            <>
            <button
              type="button"
              aria-label={t("allCategories")}
              className="fixed inset-0 z-[65] bg-[#171717]/40"
              onClick={() => setOpen(false)}
            />
            <div
              ref={menuRef}
              id={menuId}
              role="menu"
              aria-labelledby={buttonId}
              style={{ top: coords.top, left: coords.left }}
              className="fixed z-[70] grid h-[min(78vh,620px)] w-[min(1180px,calc(100vw-32px))] grid-cols-[228px_minmax(0,1fr)_260px] overflow-hidden rounded-[8px] border border-line bg-white text-charcoal shadow-[0_12px_32px_rgba(23,23,23,0.08)]"
              onMouseEnter={openMenu}
              onMouseLeave={closeMenuSoon}
            >
              <div className="overflow-y-auto border-r border-line py-2">
                {browseCategories.map((category) => {
                  const selected = category.slug === active.slug;
                  return (
                    <button
                      key={category.slug}
                      type="button"
                      role="menuitem"
                      className={cn(
                        "flex w-full items-center gap-2 px-3 py-1 text-left text-[13px]",
                        selected ? "bg-background font-medium text-charcoal" : "text-muted hover:bg-background hover:text-charcoal",
                      )}
                      onMouseEnter={() => setActiveSlug(category.slug)}
                      onFocus={() => setActiveSlug(category.slug)}
                      onClick={() => setActiveSlug(category.slug)}
                    >
                      <CategoryImage src={category.image} alt="" className="h-7 w-7 shrink-0" sizes="28px" rounded="rounded-[4px]" />
                      <span className="min-w-0 truncate">{localize(category.name, locale)}</span>
                    </button>
                  );
                })}
              </div>
              <div className="overflow-y-auto p-5">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <p className="text-[16px] font-semibold">{localize(active.name, locale)}</p>
                  <Link
                    href={active.href}
                    className="text-[13px] font-medium text-charcoal hover:text-primary"
                    onClick={() => setOpen(false)}
                  >
                    {home("viewAll")}
                  </Link>
                </div>
                {active.groups.length ? (
                  <div className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-3">
                    {active.groups.map((group) => (
                      <div key={group.slug}>
                        <p className="mb-2 text-[13px] font-semibold text-charcoal">{localize(group.name, locale)}</p>
                        <div className="space-y-1.5">
                          {group.types.map((item) => (
                            <Link
                              key={item.slug}
                              href={item.href ?? `/search?browse=${active.slug}&type=${item.slug}`}
                              role="menuitem"
                              className="block text-[13px] text-muted hover:text-charcoal"
                              onClick={() => setOpen(false)}
                            >
                              {localize(item.name, locale)}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[13px] text-muted">{home("recommended")}</p>
                )}
                {featured.length ? (
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {featured.map((product) =>
                      product ? (
                        <Link
                          key={product.id}
                          href={`/product/${product.slug}`}
                          className="rounded-[6px] bg-background p-2"
                          onClick={() => setOpen(false)}
                        >
                          <span className="relative block aspect-square overflow-hidden rounded-[4px] bg-white">
                            <ProductPhoto src={productImage(product)} alt="" sizes="120px" />
                          </span>
                          <span className="mt-2 line-clamp-2 text-[12px] leading-4">{localize(product.name, locale)}</span>
                        </Link>
                      ) : null,
                    )}
                  </div>
                ) : null}
              </div>
              <div className="overflow-y-auto border-l border-line bg-background p-4">
                <CategoryImage
                  src={active.image}
                  alt=""
                  className="aspect-[4/3] w-full"
                  sizes="240px"
                  rounded="rounded-[6px]"
                />
                <p className="mt-3 text-[13px] font-semibold">{localize(active.shortName, locale)}</p>
                <div className="mt-3 space-y-2">
                  {featured.map((product) =>
                    product ? (
                      <Link
                        key={product.id}
                        href={`/product/${product.slug}`}
                        className="flex items-center gap-2"
                        onClick={() => setOpen(false)}
                      >
                        <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[4px] bg-white">
                          <ProductPhoto src={productImage(product)} alt="" sizes="48px" />
                        </span>
                        <span className="line-clamp-2 text-[12px] leading-4">{localize(product.name, locale)}</span>
                      </Link>
                    ) : null,
                  )}
                </div>
              </div>
            </div>
            </>,
            document.body,
          )
        : null}
    </div>
  );
}
