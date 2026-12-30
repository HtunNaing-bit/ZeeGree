import { ProductPhoto } from "@/components/products/product-photo";
import { Link } from "@/i18n/navigation";
import { localize, type Locale } from "@/types/locale";
import type { CustomerProduct } from "@/types/product";
import { formatMmk } from "@/lib/money";
import { productImage } from "@/lib/images";

export function DiscoveryPanels({
  locale,
  viewMore,
  panels,
}: {
  locale: Locale;
  viewMore: string;
  panels: {
    title: string;
    href: string;
    products: CustomerProduct[];
  }[];
}) {
  return (
    <section className="zg-container grid gap-3 py-3 sm:grid-cols-2 xl:grid-cols-4">
      {panels.map((panel) => (
        <article key={panel.title} className="rounded-[8px] bg-white p-3">
          <h2 className="mb-2 text-[15px] font-semibold text-navy">{panel.title}</h2>
          <div className="grid grid-cols-2 gap-2">
            {panel.products.slice(0, 4).map((product) => (
              <Link key={product.id} href={`/product/${product.slug}`} className="block min-w-0">
                <div className="relative aspect-square bg-white">
                  <ProductPhoto
                    src={productImage(product)}
                    alt={localize(product.name, locale)}
                    sizes="160px"
                  />
                </div>
                <p className="mt-1 line-clamp-2 break-words text-[12px] leading-4 text-charcoal">
                  {localize(product.name, locale)}
                </p>
                <p className="text-[13px] font-semibold text-charcoal">
                  {formatMmk(product.sellingPriceMmk, locale)}
                </p>
              </Link>
            ))}
          </div>
          <Link href={panel.href} className="mt-2 inline-block text-sm font-medium text-ocean">
            {viewMore}
          </Link>
        </article>
      ))}
    </section>
  );
}
