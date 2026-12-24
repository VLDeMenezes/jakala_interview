# Architecture

## Direction

The application will use a layered frontend structure that separates presentation, application behavior, and API access. The exact folder layout will be finalized when the Next.js project is initialized.

## Responsibility boundaries

- **Presentation:** routes, components, layout, styling, and accessibility behavior.
- **Application:** use-case-oriented hooks and view models that coordinate UI needs.
- **Data access:** API client functions, request parsing, and query configuration.
- **Domain contracts:** product types and rules that are independent of transport details where practical.

## Server state

TanStack Query will own remote product data, including query keys, caching, loading states, refetching, and errors. Components should consume query results through focused application hooks instead of constructing HTTP requests directly.

## Evolution principles

- Keep route-level composition separate from reusable product UI.
- Centralize API configuration and response mapping.
- Keep feature-specific behavior close to its feature until reuse is demonstrated.
- Introduce abstractions when they clarify a stable boundary, not only to increase indirection.
