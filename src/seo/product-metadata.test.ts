import { describe, expect, it } from "vitest";
import { createProductJsonLd, createProductMetadata } from "./product-metadata";
import type { Product } from "@/domain/product/types";

const product: Product = {
  id: "rosa-1",
  name: "Rosa de jardín",
  binomialName: "Rosa gallica",
  price: 12.5,
  imageUrl: "https://dulces-petalos.jakala.es/rosa.jpg",
  wateringsPerWeek: 3,
  fertilizerType: "nitrogen",
  heightInCm: 45,
};

describe("product SEO metadata", () => {
  it("describes a product with its canonical URL and social previews", () => {
    const metadata = createProductMetadata(product);

    expect(metadata.title).toBe(product.name);
    expect(metadata.description).toContain(product.binomialName);
    expect(metadata.alternates?.canonical).toBe("/products/rosa-1");
    expect(metadata.openGraph).toMatchObject({
      type: "website",
      title: product.name,
    });
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image" });
  });

  it("creates valid Product structured data", () => {
    const data = JSON.parse(createProductJsonLd(product));

    expect(data).toMatchObject({
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      sku: product.id,
      image: [product.imageUrl],
      offers: {
        "@type": "Offer",
        priceCurrency: "EUR",
        price: "12.50",
        availability: "https://schema.org/InStock",
      },
    });
  });

  it("keeps product text inside the JSON-LD script context", () => {
    const unsafeProduct = {
      ...product,
      name: "</script><script>alert('xss')</script>",
    };

    const serialized = createProductJsonLd(unsafeProduct);

    expect(serialized).not.toContain("</script>");
    expect(serialized).toContain("\\u003c/script\\u003e");
    expect(JSON.parse(serialized).name).toBe(unsafeProduct.name);
  });
});
