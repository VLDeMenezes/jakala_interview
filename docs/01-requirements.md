# Requirements

## Functional requirements

### Product listing

- The application must request products from `GET /api/v1/product`.
- The listing must display the products returned by the API.
- Each product must provide a link to its detail view.
- The layout must show at most three products per row and adapt to the viewport.
- The user must be able to filter visible products through a search field.

### Product detail

- The application must request a product from `GET /api/v1/product/:id`.
- The detail view must display the product information supplied by the API.
- The user must be able to return to the previous location or the listing.
- An unknown or unavailable product must produce a clear user-facing state.

## Non-functional requirements

- The interface must be responsive.
- The interface must follow the Figma mockups as the visual reference.
- The application must use strict TypeScript.
- Server state must be managed with TanStack Query.
- UI modules should have clear responsibilities and avoid unnecessary coupling.
- Interactive controls should be usable with keyboard navigation and semantic markup.
- Loading, empty, and error states must be explicit.

## Acceptance baseline

- A visitor can open the catalog and see API products.
- A visitor can search and see the filtered catalog.
- A visitor can open a product detail page.
- A visitor can return to the catalog or previous navigation context.
- The catalog remains usable on small, medium, and large viewports.
