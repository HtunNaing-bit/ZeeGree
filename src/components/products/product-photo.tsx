"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { imageFitClass } from "@/lib/images";
import { cn } from "@/lib/utils";

export function ProductPhoto({
  src,
  alt,
  sizes,
  className,
  quality = 75,
  preload = false,
}: {
  src: string | null;
  alt: string;
  sizes: string;
  className?: string;
  quality?: number;
  preload?: boolean;
}) {
  const t = useTranslations("Product");

  if (!src) {
    return (
      <span
        className={cn(
          "flex h-full w-full items-center justify-center bg-[#F7F7F7] px-3 text-center text-[12px] leading-4 text-muted",
          className,
        )}
      >
        {t("imageUnavailable")}
      </span>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      quality={quality}
      preload={preload}
      loading={preload ? undefined : "lazy"}
      className={cn(imageFitClass(src), "transition-transform duration-200 group-hover:scale-[1.03]", className)}
    />
  );
}
