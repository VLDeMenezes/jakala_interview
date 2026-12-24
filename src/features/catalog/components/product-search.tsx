"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useDebounce } from "@/hooks/use-debounce";

interface ProductSearchProps {
  initialValue: string;
}

export function ProductSearch({ initialValue }: ProductSearchProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [value, setValue] = useState(initialValue);
  const debouncedValue = useDebounce(value, 300);

  useEffect(() => {
    const query = debouncedValue.trim();
    const nextUrl = query ? `${pathname}?q=${encodeURIComponent(query)}` : pathname;
    router.replace(nextUrl, { scroll: false });
  }, [debouncedValue, pathname, router]);

  return (
    <form
      role="search"
      onSubmit={(event) => event.preventDefault()}
      className="m-auto w-full max-w-150"
    >
      <label htmlFor="product-search" className="sr-only">
        Buscar productos
      </label>
      <div className="flex h-10 items-center gap-2 rounded-xs border border-neutral-300 bg-neutral-100 px-4 text-neutral-600 transition-[border-color,box-shadow] duration-200 focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-alpha-10">
        <span aria-hidden="true" className="text-xl leading-none">
          ⌕
        </span>
        <input
          id="product-search"
          name="q"
          type="search"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Busca en nuestra tienda"
          autoComplete="off"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent text-body-2 outline-none placeholder:text-neutral-600"
        />
      </div>
    </form>
  );
}
