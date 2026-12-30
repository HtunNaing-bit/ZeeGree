"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { homeBrowseCategories } from "@/data/browse-categories";
import { CategoryImage } from "@/components/categories/category-image";
import { localize, type Locale } from "@/types/locale";

const SCROLL_KEY = "zeegree-home-category-scroll";

export function CategoryRail() {
  const locale = useLocale() as Locale;
  const t = useTranslations("Home");
  const scroller = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState(false);

  useEffect(() => {
    const node = scroller.current;
    if (!node) return;
    const saved = sessionStorage.getItem(SCROLL_KEY);
    if (saved) node.scrollLeft = Number(saved) || 0;
    const update = () => setCanScroll(node.scrollWidth > node.clientWidth + 8);
    update();
    const onScroll = () => sessionStorage.setItem(SCROLL_KEY, String(node.scrollLeft));
    node.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      node.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, []);

  function move(direction: number) {
    scroller.current?.scrollBy({ left: direction * 280, behavior: "smooth" });
  }

  return (
    <section className="bg-white">
      <div className="zg-container relative py-4 md:py-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-[18px] font-semibold text-charcoal md:text-[24px]">{t("shopByCategory")}</h2>
          <Link href="/categories" className="text-[13px] font-medium text-charcoal hover:text-primary">
            {t("viewAllCategories")}
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={t("previous")}
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-white md:flex"
            onClick={() => move(-1)}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div
            ref={scroller}
            className="category-rail min-w-0 flex-1"
            tabIndex={0}
            aria-label={t("shopByCategory")}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") move(1);
              if (event.key === "ArrowLeft") move(-1);
            }}
          >
            {homeBrowseCategories.map((category) => (
              <Link key={category.slug} href={category.href} className="group block min-h-11 text-center">
                <CategoryImage
                  src={category.image}
                  alt=""
                  className="mx-auto h-[56px] w-[56px] transition-transform duration-150 group-hover:scale-[1.04] md:h-[80px] md:w-[80px]"
                  sizes="84px"
                  rounded="rounded-[4px]"
                />
                <span className="mt-2 block text-[12px] leading-4 text-charcoal md:text-[13px]">
                  {localize(category.shortName, locale)}
                </span>
              </Link>
            ))}
          </div>
          <button
            type="button"
            aria-label={t("next")}
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-white md:flex"
            onClick={() => move(1)}
            disabled={!canScroll && false}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
