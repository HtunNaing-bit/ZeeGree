"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

export function CategoryImage({
  src,
  alt,
  sizes,
  className,
  rounded = "rounded-[8px]",
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  rounded?: string;
}) {
  if (!src) {
    return <span className={cn("block bg-[#F7F7F7]", rounded, className)} aria-hidden="true" />;
  }
  return (
    <span className={cn("relative block overflow-hidden bg-[#F7F7F7]", rounded, className)}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </span>
  );
}
