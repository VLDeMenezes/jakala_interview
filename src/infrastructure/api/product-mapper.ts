import type { Product } from "@/domain/product/types";
import type { ProductDto } from "./product-dto";

export function mapProductDtoToProduct(dto: ProductDto): Product {
  return {
    id: dto.id,
    name: dto.name,
    binomialName: dto.binomialName,
    price: dto.price,
    imageUrl: dto.imgUrl,
    wateringsPerWeek: dto.wateringsPerWeek,
    fertilizerType: dto.fertilizerType,
    heightInCm: dto.heightInCm,
  };
}

export function mapProductDtosToProducts(dtos: ProductDto[]): Product[] {
  return dtos.map(mapProductDtoToProduct);
}
