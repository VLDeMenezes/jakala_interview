import type { Product } from "@/domain/product/types";
import { ProductCard } from "./product-card";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <section
      aria-label="Catálogo de flores"
      className="grid animate-[catalog-fade-in_220ms_ease-out] grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  );
}
