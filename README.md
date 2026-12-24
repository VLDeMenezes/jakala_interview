# Dulces Pétalos

Dulces Pétalos is a product catalog web application for a flower shop. The first phase focuses on a clear, responsive browsing experience backed by the Dulces Pétalos REST API.

## Initial scope

- Browse all products from the API.
- Search products from the catalog view.
- Open a product detail view.
- Return to the previous location or the product listing.
- Display no more than three products per row while adapting to different screen sizes.

Checkout, authentication, customer accounts, payments, cart management, and product administration are outside the first phase.

## Technology direction

- Next.js
- TypeScript
- TanStack Query
- REST API integration
- Responsive UI based on the provided Figma mockups

## API

Base URL: `https://dulces-petalos.jakala.es/`

- Product listing: `GET /api/v1/product`
- Product detail: `GET /api/v1/product/:id`

## Documentation

The project uses a hybrid Software Design Document (SDD) approach:

- Central documents define context, requirements, architecture, API contracts, and technical decisions.
- Feature specifications under `docs/specs/` define behavior and acceptance criteria for individual capabilities.

Read the documentation in this order:

1. [`docs/00-context-and-scope.md`](docs/00-context-and-scope.md)
2. [`docs/01-requirements.md`](docs/01-requirements.md)
3. [`docs/02-architecture.md`](docs/02-architecture.md)
4. [`docs/03-api-and-data-model.md`](docs/03-api-and-data-model.md)
5. [`docs/04-technical-decisions.md`](docs/04-technical-decisions.md)
6. Feature specifications in [`docs/specs/`](docs/specs/)

## Project status

The project is currently in the documentation and planning phase. Application code and project tooling will be introduced after the SDD baseline is reviewed.
