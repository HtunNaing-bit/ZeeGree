import { Suspense } from "react";
import { CatalogExplorer } from "./catalog-explorer";
import type { ProductFilters } from "@/lib/search";
import { Skeleton } from "@/components/ui/skeleton";

export function CatalogPage({
  title,
  lockedCategory,
  preset,
}: {
  title: string;
  lockedCategory?: string;
  preset?: Partial<ProductFilters>;
}) {
  return (
    <div>
      <div className="zg-container pt-5">
        <h1 className="text-[28px] font-semibold tracking-tight md:text-[32px]">{title}</h1>
      </div>
      <Suspense
        fallback={
          <div className="zg-container grid grid-cols-2 gap-3 py-5">
            <Skeleton className="h-56" />
            <Skeleton className="h-56" />
          </div>
        }
      >
        <CatalogExplorer lockedCategory={lockedCategory} preset={preset} />
      </Suspense>
    </div>
  );
}
