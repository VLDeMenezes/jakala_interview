import type { Product } from "@/domain/product/types";
import type { ProductRepository } from "@/domain/product/product-repository";

export function getProducts(repository: ProductRepository): Promise<Product[]> {
  return repository.getProducts();
}
