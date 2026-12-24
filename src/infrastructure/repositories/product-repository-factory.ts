import { createRestApiClient } from "@/infrastructure/api/rest-api-client";
import { createRestProductRepository } from "@/infrastructure/repositories/rest-product-repository";

export function createProductRepository() {
  return createRestProductRepository(
    createRestApiClient(process.env.PRODUCT_API_BASE_URL ?? "https://dulces-petalos.jakala.es"),
  );
}
