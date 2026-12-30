import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function BrandLogo({
  compact = false,
  light = false,
  className,
}: {
  compact?: boolean;
  light?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="ZeeGree"
      className={cn("inline-flex shrink-0 items-center", className)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={light ? "/brand/wordmark-white.svg" : "/brand/wordmark.svg"}
        alt=""
        width={compact ? 108 : 128}
        height={compact ? 28 : 32}
        className={cn("w-auto", compact ? "h-7" : "h-8")}
      />
    </Link>
  );
}

export const ZeegreeLogo = BrandLogo;

export function MadeInRakhineBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-[6px] bg-soft-red px-1.5 py-0.5 text-[12px] font-medium text-primary">
      {label}
    </span>
  );
}
