# Arabian Coastal Revamp Implementation Plan

**Goal:** Rebuild Astral's website as an accessible, light-first, multipage coastal experience while preserving verified content and assets.

**Architecture:** Retain React/Vite, shared shell and existing content datasets. Add explicit route resolution and prerender each route with route-specific SEO, preserving legacy anchors and Vercel compatibility.

**Tech stack:** React, Vite, Vitest, CSS, existing Vercel deployment.

**Spec:** `design/REVAMP.md` and the approved architecture in the conversation.

## Constraints

Work on revamp only; do not deploy, push or merge. Preserve original project photos, logo and factual content; use generated imagery only generically. English-only UI, exact palette, DM Sans and Manrope. No fake forms, claims or placeholder controls.

## Tasks

- [ ] Inventory historical content, original images, contact details, legacy anchors and hosting behavior.
- [ ] Add route and content tests, recover historical data and build shared navigation and page templates.
- [ ] Implement home, about, service, project, product, organization and contact views with responsive design tokens and accessible interactions.
- [ ] Generate static route HTML and per-page metadata, update sitemap and validate direct route access.
- [ ] Run tests and production build; inspect at desktop, tablet and mobile widths; fix issues and report any remaining limitations.
