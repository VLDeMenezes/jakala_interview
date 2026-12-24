import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Product } from "@/domain/product/types";

const fertilizerLabels: Record<string, string> = {
  phosphorus: "fósforo",
  nitrogen: "nitrógeno",
};

export function ProductDetail({ product }: { product: Product }) {
  const fertilizer = fertilizerLabels[product.fertilizerType] ?? product.fertilizerType;

  return (
    <main className="flex-1 bg-neutral-200 px-4 py-12 md:px-8 lg:px-12">
      <div className="mx-auto max-w-300">
        <nav
          aria-label="Migas de pan"
          className="mb-12 flex items-center gap-3 text-body-2 text-neutral-700"
        >
          <Link href="/" className="hover:text-primary-500">
            Inicio
          </Link>
          <span aria-hidden="true">›</span>
          <span aria-current="page">{product.name}</span>
        </nav>
        <section className="grid items-start gap-10 md:grid-cols-[minmax(0,600px)_1fr] md:gap-12">
          <div className="relative aspect-square overflow-hidden rounded-small">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 767px) 100vw, 600px"
              className="object-cover"
            />
          </div>
          <div className="pt-2 md:pt-4">
            <h1 className="text-heading-2 font-bold">{product.name}</h1>
            <p className="mt-2 text-body-1 text-neutral-700">{product.binomialName}</p>
            <p className="mt-8 text-heading-5 font-bold">€{product.price.toFixed(2)}</p>
            <ul className="mt-8 space-y-3 text-body-2">
              <li>
                · Regar {product.wateringsPerWeek}{" "}
                {product.wateringsPerWeek === 1 ? "vez" : "veces"} por semana
              </li>
              <li>· Fertilizar con {fertilizer}</li>
            </ul>
            <button
              disabled
              aria-disabled="true"
              type="button"
              className="mt-8 rounded-full bg-secondary-600 px-5 py-3 text-body-2 text-neutral-100 transition-transform active:scale-[.98] hover:bg-secondary-500 focus-visible:outline-2 focus-visible:outline-secondary-500 cursor-not-allowed"
            >
              Añadir al carrito
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}

export function ProductDetailMessage({
  children,
  role = "status",
}: {
  children: ReactNode;
  role?: "status" | "alert";
}) {
  return (
    <main className="flex-1 bg-neutral-200 px-4 py-24 text-center">
      <p role={role} className="text-neutral-700">
        {children}
      </p>
      <Link href="/" className="mt-6 inline-block text-secondary-500 underline">
        Volver al catálogo
      </Link>
    </main>
  );
}
