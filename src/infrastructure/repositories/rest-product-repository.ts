import type { ApiClient } from "../api/api-client";
import type { ProductRepository } from "@/domain/product/product-repository";
import type { ProductDto } from "../api/product-dto";
import { mapProductDtoToProduct, mapProductDtosToProducts } from "../api/product-mapper";

export function createRestProductRepository(apiClient: ApiClient): ProductRepository {
  return {
    async getProducts() {
      const products = await apiClient.get<ProductDto[]>("/api/v1/product");
      return mapProductDtosToProducts(products);
    },
    async getProductById(id) {
      const product = await apiClient.get<ProductDto>(`/api/v1/product/${id}`);
      return mapProductDtoToProduct(product);
    },
  };
}
