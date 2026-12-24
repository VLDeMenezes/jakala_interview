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
