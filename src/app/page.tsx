import { createProductRepository } from "@/infrastructure/repositories/product-repository-factory";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { ProductSearch } from "@/features/catalog/components/product-search";
import { filterProducts } from "@/application/product/filter-products";
import { loadProducts, type ProductDataMode } from "@/application/product/load-products";
import { fallbackProducts } from "@/infrastructure/repositories/product-fallback-data";
import { CatalogEmpty, CatalogError } from "@/features/catalog/components/catalog-feedback";
// The catalog is remote runtime data and the search params are request-specific.
// Opt out of Next's instant prerender validation for this route.
export const instant = false;

interface HomeProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const { q = "" } = await searchParams;
  const mode = (process.env.PRODUCT_DATA_MODE ?? "api-with-fallback") as ProductDataMode;
  const { products, source } = await loadProducts(
    createProductRepository(),
    fallbackProducts,
    mode,
  );
  const visibleProducts = filterProducts(products, q);

  return (
    <main id="main-content" className="flex-1 bg-neutral-200 px-4 py-12 md:px-8 lg:px-12">
      <div className="mx-auto flex max-w-300 flex-col gap-12">
        <h1 className="sr-only">Flores para llenar de vida tus espacios</h1>
        <ProductSearch initialValue={q} />
        {source === "api" && products.length === 0 ? (
          <CatalogError />
        ) : visibleProducts.length > 0 ? (
          <ProductGrid products={visibleProducts} />
        ) : (
          <CatalogEmpty query={q} />
        )}
      </div>
    </main>
  );
}
