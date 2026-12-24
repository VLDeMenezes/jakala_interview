export function CatalogError() {
  return (
    <p role="alert" className="rounded-xs bg-error-100 px-6 py-5 text-center text-error-600">
      No pudimos cargar el catálogo. Inténtalo de nuevo más tarde.
    </p>
  );
}

export function CatalogEmpty({ query }: { query: string }) {
  return (
    <p role="status" className="py-16 text-center text-neutral-700">
      No encontramos productos para “{query}”.
    </p>
  );
}
