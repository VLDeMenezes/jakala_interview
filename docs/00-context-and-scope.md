# Context and Scope

## Context

Dulces Pétalos needs a web application to present its flower catalog. The first phase is intentionally small, but the project should establish conventions that support future features and collaboration.

The Figma mockups are the visual reference for the interface. The application will consume the existing REST API rather than implement a backend in this project.

## Goal

Provide a responsive catalog experience where a visitor can discover products, search the catalog, and inspect an individual product.

## In scope

- Product listing retrieved from the REST API.
- Product filtering through a search field.
- Product cards linking to product details.
- Product detail view for a specific product.
- Navigation back to the previous location or listing.
- Responsive layout with a maximum of three products per row.
- Documentation and architecture suitable for future evolution.

## Out of scope for phase one

- Shopping cart.
- Checkout and payments.
- Authentication and customer accounts.
- Product administration.
- Orders, inventory, and delivery management.

## Success signals

- The two primary views match the approved visual reference.
- Users can move from the catalog to a product and back without losing a sensible navigation context.
- Search results are clear and predictable.
- API, loading, empty, error, and invalid-product states are handled intentionally.
- New functionality can be specified and implemented without changing unrelated areas.
