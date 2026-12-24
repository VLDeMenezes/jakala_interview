# SEO Specification

## Status

Implemented.

## Purpose

Mejorar la indexación y la presentación de Dulces Pétalos en buscadores y redes sociales, manteniendo el catálogo y el detalle como páginas renderizadas en servidor.

## Requirements

- Definir metadata global en español con título plantilla, descripción, URL canónica configurable y directivas de indexación.
- Exponer en Home un único `h1`, una descripción del catálogo y una jerarquía semántica clara antes del listado.
- Generar metadata específica para cada producto existente: título, descripción, canonical, Open Graph y Twitter Card.
- Usar el nombre, precio, imagen y descripción del producto en el structured data `Product` del detalle.
- Evitar metadata de producto para identificadores inexistentes y conservar un estado visible de no encontrado.
- Añadir landmarks y contenido de navegación útiles para lectores y rastreadores sin cambiar el alcance funcional.

## Acceptance criteria

- El HTML inicial de Home contiene un `h1`, descripción y enlaces rastreables a productos.
- Cada detalle válido incluye `<title>`, description, canonical, Open Graph/Twitter y JSON-LD `Product`.
- Un producto inexistente no publica datos estructurados de producto.
- Las URLs absolutas se derivan de `NEXT_PUBLIC_SITE_URL`, con un fallback local seguro para desarrollo.
- La interfaz mantiene los estados actuales y sigue siendo responsive.

## Technical notes

- La metadata se implementa con `Metadata` y `generateMetadata` de Next.js App Router.
- El JSON-LD se serializa desde el mismo modelo de dominio que alimenta la vista, evitando contratos duplicados.
