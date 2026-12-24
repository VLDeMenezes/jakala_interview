# Agent Instructions

## Project

Dulces Pétalos is an e-commerce web application for browsing a flower shop catalog. The initial release includes a product listing and a product detail view.

## Working principles

- Follow the specifications in `docs/` before implementing a feature.
- Keep requirements, architectural decisions, and acceptance criteria documented.
- Prefer small, cohesive modules with clear responsibilities.
- Apply SOLID principles pragmatically and avoid premature abstractions.
- Keep domain logic independent from framework and presentation concerns where practical.
- Use strict TypeScript and make data contracts explicit.
- Use TanStack Query for server state and API synchronization.
- Do not add functionality outside the agreed scope without documenting the change first.

## SDD workflow

1. Read the central project documentation.
2. Select or create the relevant feature specification under `docs/specs/`.
3. Clarify requirements, behavior, edge cases, and acceptance criteria.
4. Record significant technical decisions in `docs/04-technical-decisions.md`.
5. Implement the smallest coherent change.
6. Validate the acceptance criteria and update the specification status.

## Quality expectations

- Preserve responsive behavior across supported viewport sizes.
- Handle loading, empty, error, and invalid-resource states explicitly.
- Keep API access behind a clear boundary so the backend can change without spreading transport details through the UI.
- Prefer accessible semantic HTML and keyboard-friendly interactions.
- Add or update tests when behavior is non-trivial or likely to regress.

## Scope boundary

The first phase does not include checkout, authentication, user accounts, product administration, payments, or cart management.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
