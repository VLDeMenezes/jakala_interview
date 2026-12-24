import type { Product } from "@/domain/product/types";

export function filterProducts(products: Product[], query: string): Product[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  if (!normalizedQuery) return products;

  return products.filter((product) =>
    `${product.name} ${product.binomialName}`.toLocaleLowerCase().includes(normalizedQuery),
  );
}
