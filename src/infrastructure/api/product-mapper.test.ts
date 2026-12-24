import { describe, expect, it } from "vitest";
import { mapProductDtoToProduct, mapProductDtosToProducts } from "./product-mapper";
import type { ProductDto } from "./product-dto";

const productDto: ProductDto = {
  id: "product-1",
  name: "Orquídea",
  binomialName: "Ophrys tenthredinifera",
  price: 4.95,
  imgUrl: "https://example.com/orchid.jpg",
  wateringsPerWeek: 1,
  fertilizerType: "phosphorus",
  heightInCm: 30,
};

describe("product mapper", () => {
  it("maps the REST image field to the domain image field", () => {
    expect(mapProductDtoToProduct(productDto)).toEqual({
      id: "product-1",
      name: "Orquídea",
      binomialName: "Ophrys tenthredinifera",
      price: 4.95,
      imageUrl: "https://example.com/orchid.jpg",
      wateringsPerWeek: 1,
      fertilizerType: "phosphorus",
      heightInCm: 30,
    });
  });

  it("maps a product collection while preserving its order", () => {
    expect(mapProductDtosToProducts([productDto, { ...productDto, id: "product-2" }])).toHaveLength(
      2,
    );
    expect(mapProductDtosToProducts([productDto])[0]?.id).toBe("product-1");
  });
});
