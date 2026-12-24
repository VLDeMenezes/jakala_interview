interface ProductSearchProps {
  initialValue: string;
}

export function ProductSearch({ initialValue }: ProductSearchProps) {
  return (
    <form action="/" className="w-full max-w-150 m-auto">
      <label htmlFor="product-search" className="sr-only">
        Buscar productos
      </label>
      <div className="flex h-10 items-center gap-2 rounded-xs border border-neutral-300 bg-neutral-100 px-4 text-neutral-600 focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-alpha-10">
        <span aria-hidden="true" className="text-xl leading-none">
          ⌕
        </span>
        <input
          id="product-search"
          name="q"
          defaultValue={initialValue}
          placeholder="Busca en nuestra tienda"
          className="min-w-0 flex-1 bg-transparent text-body-2 outline-none placeholder:text-neutral-600"
        />
      </div>
    </form>
  );
}
