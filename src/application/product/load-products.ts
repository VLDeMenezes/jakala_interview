import type { Product } from "@/domain/product/types";
import type { ProductRepository } from "@/domain/product/product-repository";

export interface ProductLoadResult {
  products: Product[];
  source: "api" | "fallback";
}

export type ProductDataMode = "api" | "fallback" | "api-with-fallback";

export async function loadProducts(
  repository: ProductRepository,
  fallbackProducts: Product[],
  mode: ProductDataMode = "api-with-fallback",
): Promise<ProductLoadResult> {
  if (mode === "fallback") return { products: fallbackProducts, source: "fallback" };

  try {
    return { products: await repository.getProducts(), source: "api" };
  } catch {
    if (mode === "api") return { products: [], source: "api" };
    return { products: fallbackProducts, source: "fallback" };
  }
}
