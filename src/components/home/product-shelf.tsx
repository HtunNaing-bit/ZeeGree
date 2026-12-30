"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import type { CustomerProduct } from "@/types/product";
import { ProductCard } from "@/components/products/product-card";
import { SectionHeading } from "./section-heading";

export function ProductShelf({
  title,
  href,
  action,
  products,
}: {
  title: string;
  href?: string;
  action?: string;
  products: CustomerProduct[];
}) {
  const t = useTranslations("Home");
  const scroller = useRef<HTMLDivElement>(null);

  function scrollBy(direction: number) {
    scroller.current?.scrollBy({
      left: direction * (scroller.current.clientWidth * 0.8),
      behavior: "smooth",
    });
  }

  if (!products.length) return null;

  return (
    <section>
      <div className="zg-container py-4 md:py-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <SectionHeading title={title} href={href} action={action} />
          </div>
          <div className="hidden gap-1 md:flex">
            <button
              type="button"
              aria-label={t("previous")}
              className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-line bg-white"
              onClick={() => scrollBy(-1)}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label={t("next")}
              className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-line bg-white"
              onClick={() => scrollBy(1)}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div ref={scroller} className="product-shelf">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} compact />
          ))}
        </div>
      </div>
    </section>
  );
}
