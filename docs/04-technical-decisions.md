# Technical Decisions

## Decision record format

Each decision records the chosen approach, context, consequences, and status. Revisit a decision when new evidence changes its assumptions.

## Decisions

### TD-001: Use a hybrid SDD structure

- **Status:** Accepted
- **Decision:** Keep project-wide context and architecture in central documents, and keep feature behavior in individual specifications under `docs/specs/`.
- **Reason:** This keeps shared constraints visible while allowing features to evolve independently.

### TD-002: Use Next.js as the application framework

- **Status:** Accepted
- **Decision:** Build the web application with Next.js and TypeScript.
- **Reason:** It provides the application foundation while leaving room for future routing, rendering, and deployment needs.

### TD-003: Use TanStack Query for server state

- **Status:** Accepted
- **Decision:** Manage product data, caching, loading, and error state with TanStack Query.
- **Reason:** Product data is remote state and should not be mixed with local UI state.

### TD-004: Keep the API behind a data-access boundary

- **Status:** Accepted
- **Decision:** UI components will not call the REST API directly.
- **Reason:** This limits coupling to the current backend contract and makes response mapping and testing more manageable.

### TD-005: Use a feature-based modular monolith with layered boundaries

- **Status:** Accepted
- **Decision:** Organize the application as a feature-based monolith while keeping domain contracts, application use cases, infrastructure adapters, and Next.js presentation concerns separate.
- **Reason:** This supports parallel work without introducing microfrontend or monorepo complexity prematurely.

### TD-006: Establish Vitest, React Testing Library, and Playwright

- **Status:** Accepted
- **Decision:** Use Vitest for unit tests, React Testing Library for component/integration tests, and Playwright for browser-level flows.
- **Reason:** The testing layers match the planned boundaries: pure domain behavior, rendered application behavior, and search/detail navigation journeys.

### TD-007: Resolve Home search through URL state in a Server Component

- **Status:** Accepted
- **Decision:** The Home reads `searchParams.q`, fetches the catalog on the server, and filters the mapped domain products before rendering.
- **Reason:** Search is a catalog filter rather than a remote query; URL state makes results shareable and preserves SEO-friendly server-rendered HTML without duplicating transport logic in the client.

### TD-008: Generate SEO metadata at the route boundary

- **Status:** Accepted
- **Decision:** Keep global metadata in the root layout and generate product metadata plus JSON-LD in the dynamic product route from the domain product model.
- **Reason:** Route boundaries know the canonical URL and resource identity, while the domain model already contains the attributes required by search previews. This keeps SEO concerns out of reusable visual components.
