import { Suspense } from "react";
import { Header } from "./header";
import { Footer } from "./footer";
import { DemoBanner } from "./demo-banner";
import { OfflineBanner } from "./offline-banner";
import { ToastHost } from "./toast-host";
import { LowDataRoot } from "./low-data-root";
import { CompareBar } from "@/components/products/compare-bar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LowDataRoot />
      <DemoBanner />
      <OfflineBanner />
      <Suspense fallback={<div className="h-[72px] border-b border-line bg-white" />}>
        <Header />
      </Suspense>
      <main className="flex-1 pb-8 md:pb-12">{children}</main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <ToastHost />
      <Suspense fallback={null}>
        <CompareBar />
      </Suspense>
    </>
  );
}
