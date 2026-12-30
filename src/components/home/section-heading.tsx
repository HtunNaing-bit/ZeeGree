import { Link } from "@/i18n/navigation";

export function SectionHeading({
  title,
  href,
  action,
}: {
  title: string;
  href?: string;
  action?: string;
}) {
  return (
    <div className="mb-3 flex items-end justify-between gap-3 md:mb-4">
      <h2 className="min-w-0 text-[18px] font-semibold tracking-tight text-charcoal md:text-[24px]">
        {title}
      </h2>
      {href && action ? (
        <Link href={href} className="shrink-0 text-sm font-medium text-charcoal hover:text-primary">
          {action}
        </Link>
      ) : null}
    </div>
  );
}
