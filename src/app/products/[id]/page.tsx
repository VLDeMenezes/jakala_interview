import { getProductDetail } from "@/application/product/get-product-detail";
import { createProductRepository } from "@/infrastructure/repositories/product-repository-factory";
import { fallbackProducts } from "@/infrastructure/repositories/product-fallback-data";
import { createProductJsonLd, createProductMetadata } from "@/seo/product-metadata";
import type { Product } from "@/domain/product/types";
import {
  ProductDetail,
  ProductDetailMessage,
} from "@/features/product-detail/components/product-detail";

export const instant = false;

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
  return createProductMetadata(product);
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await findProduct(id);

  if (!product)
    return <ProductDetailMessage role="alert">No encontramos este producto.</ProductDetailMessage>;

  const productJsonLd = createProductJsonLd(product);

  return (
    <>
      <ProductDetail product={product} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: productJsonLd }} />
    </>
  );
}
