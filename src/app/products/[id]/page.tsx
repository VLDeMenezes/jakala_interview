import { getProductDetail } from "@/application/product/get-product-detail";
import { createProductRepository } from "@/infrastructure/repositories/product-repository-factory";
import { fallbackProducts } from "@/infrastructure/repositories/product-fallback-data";
import {
  ProductDetail,
  ProductDetailMessage,
} from "@/features/product-detail/components/product-detail";

export const instant = false;

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const mode = process.env.PRODUCT_DATA_MODE ?? "api-with-fallback";
  let product = mode !== "api" ? (fallbackProducts.find((item) => item.id === id) ?? null) : null;

  if (mode !== "fallback")
    try {
      const remoteProduct = await getProductDetail(createProductRepository(), id);
      if (remoteProduct) product = remoteProduct;
    } catch {
      // Keep the local catalog available while the remote API certificate is fixed.
    }

  if (!product)
    return <ProductDetailMessage role="alert">No encontramos este producto.</ProductDetailMessage>;
  return <ProductDetail product={product} />;
}
