# Home Specification

## Status

Implemented.

## User story

Como visitante de Dulces Pétalos, quiero explorar el catálogo desde el Home, buscar por nombre y abrir el detalle de una flor, para descubrir rápidamente productos disponibles en cualquier dispositivo.

## Requirements

- Mostrar el header global definido en el layout.
- Mostrar un buscador accesible cuyo valor se sincroniza con el parámetro `q` de la URL.
- Obtener el catálogo desde `GET /api/v1/product` en un Server Component para favorecer SEO y carga inicial.
- Filtrar por nombre común o binomial, ignorando mayúsculas y espacios externos.
- Mostrar tarjetas con nombre, nombre binomial, imagen, precio y enlace al detalle.
- Usar una columna en móvil, dos en tablet y hasta tres en escritorio.
- Mostrar un estado explícito cuando no hay coincidencias.

## Acceptance criteria

- El Home carga productos sin que la UI realice llamadas directas al API.
- En viewport móvil se ve una tarjeta por fila; en tablet dos; en escritorio hasta tres.
- Enviar el buscador actualiza la URL y conserva el término al renderizar los resultados.
- Una tarjeta enlaza a `/products/:id`.
- Un término sin coincidencias comunica el resultado al usuario.

## Technical notes

- Los componentes visuales son pequeños y están separados por responsabilidad: header, búsqueda, grid y tarjeta.
- La fuente remota de imágenes está limitada al host de la API mediante `remotePatterns`.
