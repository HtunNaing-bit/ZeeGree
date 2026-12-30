import { Suspense } from "react";
import { OrdersView } from "@/components/orders/orders-view";
import { Skeleton } from "@/components/ui/skeleton";

export default function OrdersPage() {
  return (
    <Suspense
      fallback={
        <div className="zg-container py-6">
          <Skeleton className="h-40" />
        </div>
      }
    >
      <OrdersView />
    </Suspense>
  );
}
