import type { Product } from "@/domain/product/types";
import type { ProductRepository } from "@/domain/product/product-repository";

export function getProductDetail(
  repository: ProductRepository,
  id: string,
): Promise<Product | null> {
  return repository.getProductById(id);
}
