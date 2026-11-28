# Astral Pools and Plumbing W.L.L. — Revamp design brief

## Goal and working branch
Rebuild the existing Astral website into a production-grade, welcoming, premium contemporary Bahraini coastal brand experience. Work only on `revamp`; never modify or deploy `main` without separate approval. The existing React/Vite repository is the source of truth for company information and assets. Inspect the actual checkout before implementation; this brief does not assert that all filenames or dependencies are unchanged.

## Reference priority
1. This written brief governs factual content, logo, colors, fonts, language, accessibility and implementation requirements.
2. `references/01-approved-homepage-and-pages.png` is the primary approved visual direction (organic shapes, fluid sections, light coastal tone).
3. `references/02-multipage-and-mobile.png` supplements page composition and responsive direction.
4. `references/03-style-guide-visual.png` supplements UI aesthetics only. Its Poppins/Inter labels, palette values, generated logo and language control are NOT authoritative. Use the exact system below.

The reference mockups are concept images, not production screenshots, assets or factual sources. Do not crop mockups to create page backgrounds, trace generated UI text, use their invented testimonials/statistics/contact details, or label AI-generated scenery as a real project.

## Content and branding — non-negotiable
- Preserve the original `src/assets/astral-logo-transparent.png` byte-for-byte (verify actual path). No redrawing, recoloring, stretching or AI approximations. Maintain native aspect ratio. Use existing company wordmark text and full legal name; retain the original Arabic identity line if it is part of the existing brand lockup, but no Arabic-language interface, translated pages, RTL implementation or language switcher in this release.
- Use original website text from `src/App.jsx` (or current equivalent) and original SEO/contact facts from `index.html` as source of truth. Reorganize content for page structure without silently rewriting, deleting or fabricating it. Preserve all services, retail products, expertise, quality/safety, maintenance, vision/mission/values, clients, projects, organization structure, founding date and contact details. No invented metrics, testimonials, qualifications, project locations/completion dates, prices, or product specifications. If a fact is missing, omit it or flag for review.
- Create an inventory mapping each existing section and dataset to its new page. Preserve original project names and scopes. Retain authentic original photos for named project case studies, or use approved higher-resolution originals. Generated images may be used for generic hero/service/brand imagery only. No invented client endorsements.
- Reuse existing logo at an appropriate size, without placing it in another competing colored box or pill. Default to clean opaque white navbar; generous breathing room, dark navy wordmark and simple navigation. Check whether the source image has a baked-in navy background. If it does, do not pretend it is transparent; keep it intact and visually balance through sizing and spacing. No unapproved logo variant.

## Design concept — Arabian Coastal / Fluid Architecture
Light-first, contemporary Bahraini architectural language: calm water, natural daylight, soft limestone, subtle geometric mashrabiya details, understated premium materials, generous whitespace. Feel welcoming, serene and technically credible, not a hotel template. Use flowing image silhouettes, occasional organic curves and open editorial layouts. Avoid a grid of uniform boxed cards, excessive rounded panels, hard shadows, ornamental lanterns, repeated arch motifs, loud gradients, generic icon strips, heavy glass effects, and repeating large wave dividers everywhere. Reserve waves/curves for meaningful transitions. Preserve a strong grid/alignment system under the organic design. No mandatory splash/preloader. Keep copy separate from busy images whenever legibility is at risk.

## Exact design tokens
- Deep Navy `#061F52` — primary headings, footer, dark surfaces.
- Royal Blue `#12358D` — links, secondary actions.
- Ocean Aqua `#8FD5EF` — organic accents, subtle backgrounds.
- Signature Yellow `#F2BF4C` — primary action accent, used sparingly with navy text.
- Warm Pearl `#FAF7F2` — warm light surfaces.
- Pure White `#FFFFFF` — primary surfaces and header.
- Supporting neutral text/border values may be derived for contrast; do not replace brand palette. Target roughly 70% light surfaces, 19% navy/blue, 8% aqua, 3% yellow. Avoid yellow text on white and low-contrast aqua text.

### Typography
Use DM Sans for headings (500–600), Manrope for body and interface (400 regular, 500 nav, 600 actions). English-only UI. Self-host optimized WOFF2 fonts if appropriately licensed; include license notices, system fallbacks and `font-display: swap`. No Poppins/Inter or traditional serif headings from earlier mockups. Suggested desktop/mobile sizes: hero 76/42px; page title 64/36px; section title 48/30px; subheading 28/24px; body 17/16px; nav 14/16px; button 14/14px; caption 12/12px. Use fluid `clamp()` where appropriate; adapt to long original copy, avoid overflow, prefer heading line heights ~1.08–1.2 and body ~1.6–1.75. Avoid overly tight tracking. Target 1280–1440px maximum content width, responsive gutters 20–72px, generous 72–128px desktop section rhythm with smaller mobile equivalents. These spacing numbers are suggested defaults, not a mandate to force all content into the mockup's crop.

## Information architecture
Implement actual navigable pages (not just a single scrolling imitation), with shared shell and breadcrumbs where useful. Proposed routes; adjust to existing routing conventions while preserving legacy anchors/SEO as needed.
- `/` Home: original tagline, legal name and hero description; authentic positioning; project and contact CTAs; about summary, services overview, selected projects, engineering/assurance, client sectors, closing promise and contact footer.
- `/about` Company story, existing founding date, vision, mission, core values, why choose us, client proof; generous editorial composition.
- `/services` Complete original service categories, open alternating image/text layout, links to detail pages. `/services/:slug` for each service, using original verified text and relevant expertise/assurance data. No made-up technical claims.
- `/projects` All existing projects with optional accessible category filter if categories can be derived reliably. Use an asymmetric but readable gallery. `/projects/:slug` individual case studies, original name, scope and real photo(s). If only one image exists, do not invent a gallery.
- `/products` Complete original equipment/supply list and retail essentials. Spacious catalogue with consistent product images, not e-commerce. `/products/:slug` where useful; only verified product data; request supply enquiry instead of fabricated pricing/specs.
- `/company-structure` Preserve existing hierarchy and role names; make it legible as an organic, accessible hierarchy with a stacked mobile alternative.
- `/contact` Original verified contact information and direct tel/mail links; enquiry form only if submission destination and privacy expectations are configured. Otherwise use working direct contact actions; never fake success. No invented business hours, phone or email.

Navigation: Home, About Us, Services, Projects, Products, Company Structure, Contact, with a single primary enquiry CTA if useful. Group secondary destinations as needed to avoid crowding. On mobile use accessible menu with keyboard focus management, escape handling, and adequate tap targets. No dead links, nonfunctional search, language control or placeholder carousel controls.

## Asset strategy
Use new premium generated or commissioned imagery for generic hero and service pages: sunlit modern Gulf courtyard pool, infinity pool, water feature, wellness, technically plausible plant room, professional maintenance. Natural color grading, believable materials, uncluttered compositions, no excessive HDR, no artificial logo on clothing. Create consistent crop variants for desktop/mobile and use appropriate alt text. Keep original project images and product images unless approved replacements depict the actual same subject. Request missing imagery or use a clearly documented existing fallback. If no image-generation tool is available in Codex, do not claim to generate images; provide an asset manifest with prompts, dimensions and usage and use existing assets temporarily. Store newly approved source assets in repo-appropriate paths, optimize WebP/AVIF, responsive srcset/sizes, explicit aspect ratios, lazy load below fold, prioritize hero LCP.

## Engineering and delivery
- Start by inspecting repo, git status/branch, existing CI/deployment config, package scripts, source and asset inventory. Preserve existing deployment compatibility, analytics and SEO metadata unless a documented migration is approved. Existing stack is React/Vite; prefer retaining it for this branch. Astro was discussed as an optional alternative but not approved; do not migrate framework without asking. Use routing/static prerender if appropriate; ensure direct route reloads and hosting fallback work. Avoid unnecessary dependencies.
- Extract reusable layout, typography, service/project/product components and content data. Remove fixed ~3.9s splash/preloader and fragile deferred content rendering where possible. Semantic HTML, keyboard navigation, visible focus, reduced motion, meaningful alt text, accessible forms, WCAG 2.2 AA contrast targets. No horizontal overflow at 320px. Ensure no layout shift from images/fonts and no essential content hidden behind animation. Keep motion gentle and purposeful.
- Preserve canonical URL/domain, titles/descriptions, Open Graph, structured data, robots, sitemap, favicon, and original verified business information. Add page-specific metadata and sitemap routes as appropriate; preserve working legacy anchors/redirects. Ensure hosting can serve new routes.
- Plan first: report original content inventory, proposed routes, design component architecture, asset needs and migration risks. Then implement incrementally on revamp only. Do not push/deploy/merge automatically. Do not delete original assets without justification. Do not treat illustrative reference as proof of finished work.
- Validate using actual package scripts (e.g. `npm ci`, `npm run build`, `npm run dev` where available). Add relevant tests/checks; inspect rendered screenshots at ~1440, 1024, 768, 390 and 320 px when browser tooling is available; compare with reference for composition and warmth, not pixel-tracing. Verify every nav link, direct route, menu, contact action, image and keyboard interaction. Check browser console and build errors. Report exact checks performed and any blocked visual review, missing assets or hosting uncertainties. A build passing alone is not proof of design quality.

## Acceptance criteria
1. Original logo and verified content retained; original services/products/projects and company structure discoverable.
2. Premium welcoming cohesive light-first design; fluid composition, no generic box-heavy templates, exact brand tokens and selected fonts.
3. Fully navigable responsive pages with no broken links, fabricated claims or fake contact form behavior.
4. Authentic project photos clearly distinguished from illustrative/generated brand imagery.
5. Build succeeds, SEO/deploy compatibility reviewed, accessibility and responsive behavior tested; unresolved gaps explicitly reported.
6. All edits remain on revamp; no deployment or merge without approval.
