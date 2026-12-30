import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { RequestDetailView } from "@/components/request/request-detail-view";
import { Skeleton } from "@/components/ui/skeleton";

async function RequestDetailContent({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  return <RequestDetailView id={id} />;
}

export default function RequestDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="zg-container py-6">
          <Skeleton className="h-64" />
        </div>
      }
    >
      <RequestDetailContent params={params} />
    </Suspense>
  );
}
