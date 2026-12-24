import type { Metadata } from "next";
import type { Product } from "@/domain/product/types";

/**
 * Serializes structured data for an HTML script context. JSON.stringify alone
 * does not escape `<`, so untrusted product text could otherwise close the
 * script element prematurely.
 */
function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function createProductMetadata(product: Product): Metadata {
  return {
    title: product.name,
    description: `${product.name} (${product.binomialName}). Descubre su precio y cuidados en Dulces Pétalos.`,
    alternates: { canonical: `/products/${product.id}` },
    openGraph: {
      type: "website",
      title: product.name,
      description: `Conoce los cuidados de ${product.name} en Dulces Pétalos.`,
      images: [{ url: product.imageUrl, alt: product.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      images: [product.imageUrl],
    },
  };
}

export function createProductJsonLd(product: Product): string {
  return serializeJsonLd({
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: `${product.name} (${product.binomialName}).`,
    image: [product.imageUrl],
    sku: product.id,
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      price: product.price.toFixed(2),
      availability: "https://schema.org/InStock",
    },
  });
}
