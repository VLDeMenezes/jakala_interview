import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/domain/product/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="rounded-m bg-neutral-100 p-4 shadow-e1 transition-transform duration-200 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <h2 className="text-heading-6 font-bold">{product.name}</h2>
      <p className="mt-1 text-body-2 text-neutral-700">{product.binomialName}</p>
      <div className="relative mt-4 aspect-square overflow-hidden rounded-small">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-cover"
        />
        <span className="absolute bottom-2 left-2 rounded-full bg-neutral-100 px-4 py-2 text-body-2 font-bold">
          €{product.price.toFixed(2)}
        </span>
        <Link
          href={`/products/${product.id}`}
          aria-label={`Ver detalles de ${product.name}`}
          className="absolute bottom-2 right-2 flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-xl transition-colors hover:bg-primary-100 focus-visible:outline-2 focus-visible:outline-primary-500"
        >
          ↗
        </Link>
      </div>
    </article>
  );
}
