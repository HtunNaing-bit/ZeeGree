import { Suspense } from "react";
import { OrderDetail } from "@/components/orders/order-detail";
import { demoOrders } from "@/data/orders";

export function generateStaticParams() {
  return demoOrders.map((order) => ({ id: order.id }));
}

export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
      <Suspense fallback={<div className="zg-container py-8" />}>
      <OrderDetail params={params} />
    </Suspense>
  );
}
