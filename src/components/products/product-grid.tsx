import type { CustomerProduct } from "@/types/product";
import { ProductCard } from "./product-card";

export function ProductGrid({ products }: { products: CustomerProduct[] }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
