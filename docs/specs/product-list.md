# Product List Specification

## Status

Draft. The product data contract is defined; visual details and interaction tuning remain to be confirmed against the Figma mockups.

## Purpose

Allow visitors to browse the flower shop catalog and narrow the visible products through search.

## Requirements

- Fetch products from `GET /api/v1/product`.
- Render a product card for each available product.
- Show the product name, image, price, and relevant catalog information from the product contract.
- Link each card to the corresponding product detail route.
- Provide a search control for filtering products.
- Display no more than three products per row.
- Adapt the layout to different viewport sizes.

## Expected states

- Loading products.
- Products successfully loaded.
- No products available.
- No products matching the search.
- Product request failed.

## Acceptance criteria

- A visitor can identify the product name and primary visual information from each card.
- Searching updates the visible product set without a full page reload.
- Selecting a product opens its detail view.
- The layout remains readable and usable across supported viewport sizes.

## Open details

- Search matching rules and debounce behavior.
- Empty-state copy.
- Exact responsive breakpoints from the mockups.
