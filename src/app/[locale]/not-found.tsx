import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <div className="zg-container py-16 text-center">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <Link href="/" className="mt-4 inline-block text-sm text-primary">
        ZeeGree
      </Link>
    </div>
  );
}
