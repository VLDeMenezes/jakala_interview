import { getProductDetail } from "@/application/product/get-product-detail";
import { createProductRepository } from "@/infrastructure/repositories/product-repository-factory";
import { fallbackProducts } from "@/infrastructure/repositories/product-fallback-data";
import type { Metadata } from "next";
import type { Product } from "@/domain/product/types";
import {
  ProductDetail,
  ProductDetailMessage,
} from "@/features/product-detail/components/product-detail";

export const instant = false;

/**
 * JSON-LD se inserta en un elemento script, por lo que JSON.stringify por sí
 * solo no es suficiente: una cadena que contenga `</script>` podría romper el
 * contexto HTML. Estos caracteres se representan como escapes Unicode válidos
 * para JSON y no modifican el valor que leerán los buscadores.
 */
function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

async function findProduct(id: string): Promise<Product | null> {
  const mode = process.env.PRODUCT_DATA_MODE ?? "api-with-fallback";
  let product = mode !== "api" ? (fallbackProducts.find((item) => item.id === id) ?? null) : null;
  if (mode !== "fallback") {
    try {
      product = (await getProductDetail(createProductRepository(), id)) ?? product;
    } catch {
      // Fallback data remains available when the API is unavailable.
    }
  }
  return product;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = await findProduct(id);
  if (!product) return { title: "Producto no encontrado", robots: { index: false, follow: false } };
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
    twitter: { card: "summary_large_image", title: product.name, images: [product.imageUrl] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await findProduct(id);

  if (!product)
    return <ProductDetailMessage role="alert">No encontramos este producto.</ProductDetailMessage>;

  const productJsonLd = serializeJsonLd({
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

  return (
    <>
      <ProductDetail product={product} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: productJsonLd }} />
    </>
  );
}
