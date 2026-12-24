import { describe, expect, it, vi } from "vitest";
import { loadProducts } from "./load-products";
import type { ProductRepository } from "@/domain/product/product-repository";
import type { Product } from "@/domain/product/types";

const product = { id: "1", name: "Rosa" } as Product;
const fallback = [product];

function repository(result: ReturnType<typeof vi.fn>): ProductRepository {
  return { getProducts: result, getProductById: vi.fn() };
}

describe("loadProducts", () => {
  it("returns API products when the request succeeds", async () => {
    const getProducts = vi.fn().mockResolvedValue([product]);

    await expect(loadProducts(repository(getProducts), fallback)).resolves.toEqual({
      products: [product],
      source: "api",
    });
  });

  it("uses fallback data when the API fails in api-with-fallback mode", async () => {
    const getProducts = vi.fn().mockRejectedValue(new Error("offline"));

    await expect(loadProducts(repository(getProducts), fallback)).resolves.toEqual({
      products: fallback,
      source: "fallback",
    });
  });

  it("returns an empty API result when fallback is disabled", async () => {
    const getProducts = vi.fn().mockRejectedValue(new Error("offline"));

    await expect(loadProducts(repository(getProducts), fallback, "api")).resolves.toEqual({
      products: [],
      source: "api",
    });
  });

  it("does not call the repository in fallback mode", async () => {
    const getProducts = vi.fn();

    await expect(loadProducts(repository(getProducts), fallback, "fallback")).resolves.toEqual({
      products: fallback,
      source: "fallback",
    });
    expect(getProducts).not.toHaveBeenCalled();
  });
});
