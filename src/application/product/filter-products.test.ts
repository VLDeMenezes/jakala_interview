import { describe, expect, it } from "vitest";
import { filterProducts } from "./filter-products";
import type { Product } from "@/domain/product/types";

const products = [
  { name: "Rosa", binomialName: "Rosa gallica" },
  { name: "Tulipán", binomialName: "Tulipa gesneriana" },
].map((product, index) => ({
  id: String(index),
  price: 10,
  imageUrl: "https://example.com/flower.jpg",
  wateringsPerWeek: 2,
  fertilizerType: "nitrogen",
  heightInCm: 20,
  ...product,
})) satisfies Product[];

describe("filterProducts", () => {
  it("returns all products for an empty or whitespace query", () => {
    expect(filterProducts(products, "   ")).toEqual(products);
  });

  it("matches common and binomial names case-insensitively", () => {
    expect(filterProducts(products, "  GALlica ")).toEqual([products[0]]);
    expect(filterProducts(products, "tULIP")).toEqual([products[1]]);
  });

  it("returns no products when there is no match", () => {
    expect(filterProducts(products, "orquídea")).toEqual([]);
  });
});
