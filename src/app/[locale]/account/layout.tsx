import { AccountSidebar } from "@/components/account/account-sidebar";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="zg-container grid gap-4 py-4 lg:grid-cols-[220px_1fr]">
      <AccountSidebar />
      <div className="min-w-0 [&_.zg-container]:w-full">{children}</div>
    </div>
  );
}
