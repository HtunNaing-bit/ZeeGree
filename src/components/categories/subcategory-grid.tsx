"use client";

import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { browseResultsHref, type BrowseGroup } from "@/data/browse-categories";
import { CategoryImage } from "./category-image";
import { localize, type Locale } from "@/types/locale";

export function SubcategoryGrid({
  categorySlug,
  groups,
}: {
  categorySlug: string;
  groups: BrowseGroup[];
}) {
  const locale = useLocale() as Locale;
  return (
    <div className="space-y-5">
      {groups.map((group) => (
        <section key={group.slug}>
          <h2 className="mb-3 text-[14px] font-semibold text-charcoal md:text-[16px]">
            {localize(group.name, locale)}
          </h2>
          <div className="grid grid-cols-2 gap-x-3 gap-y-4 min-[360px]:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {group.types.map((item) => (
              <Link
                key={item.slug}
                href={item.href ?? browseResultsHref(categorySlug, item.slug)}
                className="min-h-11 text-center"
              >
                <CategoryImage
                  src={item.image}
                  alt=""
                  sizes="120px"
                  className="aspect-square w-full"
                />
                <span className="mt-2 line-clamp-2 block min-h-8 text-[12px] leading-4 text-charcoal md:text-[13px]">
                  {localize(item.name, locale)}
                </span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
