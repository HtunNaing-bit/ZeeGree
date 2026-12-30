import Image from "next/image";
import { categoryIcon } from "@/data/category-icons";
import { cn } from "@/lib/utils";

export function CategoryIcon({
  slug,
  alt = "",
  className,
  sizes = "80px",
}: {
  slug: string;
  alt?: string;
  className?: string;
  sizes?: string;
}) {
  return (
    <span className={cn("relative block", className)}>
      <Image
        src={categoryIcon(slug)}
        alt={alt}
        fill
        sizes={sizes}
        className="object-contain"
      />
    </span>
  );
}
