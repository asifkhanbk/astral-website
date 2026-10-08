# Cinematic Astral Brand Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Rebuild Astral's homepage into an elegant cinematic brand experience using existing photography and Arabic branding.

**Architecture:** Keep React/Vite and the existing pathname-based routing. Extract a shared header and brand lockup, isolate hero playback behavior in its own component, compose a focused homepage, and move the retail catalogue to `/products`. Retain the portfolio's data and shared footer.

**Tech Stack:** React, CSS, Vite, Vitest, Testing Library, native video/visibility APIs, isolated local video encoder.

**Spec:** `docs/superpowers/specs/2026-10-08-cinematic-brand-redesign-design.md`

## Global Constraints

- Headline exactly: “Extraordinary spaces begin with water.”
- Arabic brand text exactly: أسترال لبرك السباحة والسباكة ذ.م.م; reuse the current bold inherited system-font rendering with Arabic language and RTL direction.
- Use existing verified imagery and content; no invented project identity, metrics, awards, endorsements, or credentials.
- Single-viewport video hero with normal scrolling; no pinning or scroll-controlled playback.
- Work on `development` only; no production merge, push, or deployment.
- Reduced motion and exposed save-data preference show the poster without attaching video sources. All HTML copy stays visible.
- Keep navigation available throughout; use native muted/loop/playsInline video and an accessible pause/play control.
- No new animation dependencies, backend, CMS, authentication, commerce, or deployment. Local video assets are required.
- Preserve `/projects`; implement `/products` with the existing catalogue and a deployment rewrite.
- Preserve the existing uncommitted `src/App.css` changes and untracked image assets. Review them before editing; never reset or include unrelated changes in commits.

## Review Focus

- Direct entry to `/products` or `/projects`: links back to homepage sections must work, with route-specific active navigation.
- Reduced-motion preference changes while open: the hero must settle into static flow and detach video sources.
- Mid-scroll resize or rotation: the chosen media crop and HTML content remain readable without trapped scrolling.
- Missing image or blocked autoplay: headline, navigation, CTA, and poster/background remain readable; play rejection is handled.
- Keyboard/mobile menu navigation: Escape, focus restoration, section links, and Arabic text remain usable without overflow.

## File Responsibilities

- Create `src/components/BrandLockup.jsx`: reusable existing logo and bilingual identity, `BrandLockup({ compact = false })`.
- Create `src/components/SiteHeader.jsx`: `SiteHeader({ currentPage })`, where currentPage is `home`, `projects`, or `products`; owns menu interaction and header scroll state.
- Create `src/components/SiteHeader.test.jsx`: keyboard and cross-page navigation checks.
- Create `src/components/CinematicHero.jsx` and `.css`: `CinematicHero()`, owns video playback, visibility handling, pause control, and poster fallbacks.
- Create `src/components/CinematicHero.test.jsx`: motion preference, lifecycle, playback rejection, and fallback checks.
- Create `src/pages/HomePage.jsx` and `.css`: `HomePage()`, composes hero, projects, engineering story, capabilities, trust, and footer.
- Create `src/pages/HomePage.test.jsx`: section order, links, and approved copy.
- Create `src/data/company.js`: existing service/capability and client-reference content, copied without added claims.
- Create `src/data/products.js`: `products` and `retailEssentials`, moved from App with current asset imports.
- Create `src/pages/ProductsPage.jsx` and `.css`: `ProductsPage()`, catalogue and shared footer.
- Create `src/pages/ProductsPage.test.jsx`: catalogue preservation and contact links.
- Modify `src/App.jsx`: slim pathname routing and shared header composition; remove retired homepage/preloader code.
- Modify `src/App.css`: shared styles only where needed; preserve current portfolio work and avoid broad selectors affecting it.
- Modify `src/components/SiteFooter.jsx`: reuse BrandLockup and approved closing copy.
- Modify `src/components/SiteFooter.test.jsx`: update only expectations affected by approved copy/branding.
- Create `src/App.test.jsx`: direct route entry coverage.
- Modify `vercel.json` and `public/sitemap.xml`: `/products` rewrite and sitemap entry consistent with the current hostname.

### Task 1: Asset choice and shared site shell

**Interfaces:** Produces `BrandLockup({ compact = false })` and `SiteHeader({ currentPage })`. Existing `ProjectsPage()` and `SiteFooter()` remain reusable.

- [x] Inspect the uncommitted stylesheet diff and current header/menu behavior before extracting it.
- [x] Visually inspect `hero-premium-pool.webp`, `equipment-room.webp`, `site-service.webp`, and current featured project images. Record the selected hero image and mobile crop in this plan; use the default hero candidate unless its composition fails. Do not assign an unsupported project caption.
- [x] Write header tests asserting `/projects`, `/products`, and `/#contact` destinations from secondary pages; opening the mobile menu, pressing Escape, and returning focus to its toggle; exact Arabic text with `lang="ar"` and `dir="rtl"`.
- [x] Run `npm test -- src/components/SiteHeader.test.jsx`; confirm new behavior tests fail before implementation.
- [x] Extract BrandLockup and SiteHeader. Keep nav items Work, About, Capabilities, Products, Contact, targeting `/projects`, `/#about`, `/#services`, `/products`, and `/#contact` from secondary pages, and local anchors on home. Mark route links active with `aria-current="page"`; preserve existing focus behavior and provide a visible menu button label.
- [x] Reuse BrandLockup in the footer; keep verified contact values. Set closing text to “Let’s shape your next exceptional space.”
- [x] Run header and footer tests; require passing assertions and no accessibility regressions.
- [x] Commit only this task's files and intentional related stylesheet hunks.

### Task 2: Rendered video and cinematic hero

**Interfaces:** Consumes BrandLockup and the selected photo; produces `CinematicHero()` for HomePage. Root is `section#home`; CTA is an anchor to `/projects`.

- [x] Locate a usable local encoder or install an isolated encoder in the workspace/temporary directory if required. Use normal dependency approval for restricted downloads; do not modify system tooling or package dependencies for the website.
- [x] Create `scripts/render-hero-video.py`: render the selected photo into a silent 10–12 second loop, smoothly reversing a modest camera pullback with subtle water-only reflections. Keep architecture stable, text outside the video, and endpoint frames matched. Save desktop/mobile MP4 files under `public/media/` and a matching poster under `src/assets/`; document the exact encoder invocation in the script.
- [x] Verify H.264, yuv420p, 24fps, fast-start, dimensions and duration with encoder inspection. Target 1920×1080 desktop ≤6 MB and 720px-wide mobile ≤3 MB. Inspect decoded opening/midpoint/loop frames and playback; correct visible seams or distorted architecture before integration.
- [x] Write hero tests for exact headline/CTA, native muted/loop/playsInline attributes, pause/play accessible control, blocked autoplay, media error, and poster retention. Mock `play()`/`pause()` and IntersectionObserver rather than asserting actual decoding in jsdom.
- [x] Add tests for reduced-motion/save-data source omission, live preference changes, manual pause persisting after offscreen return, document visibility pausing, and observer/listener cleanup. Missing matchMedia defaults to poster mode.
- [x] Run `npm test -- src/components/CinematicHero.test.jsx`; confirm tests fail for missing behavior before implementation.
- [x] Implement `CinematicHero()` with matching poster behind the selected video source and readable HTML logo/Arabic/headline/CTA. Use a single viewport composition, a subtle contrast gradient, no timed preloader, and ordinary scrolling into the portfolio.
- [x] Attach only the appropriate desktop/mobile source when motion is allowed. Use IntersectionObserver and document visibility to pause/resume, catch play rejection, and preserve manual pause. Live reduced motion pauses and removes sources. Clean up observers/listeners on unmount.
- [x] Use a labeled pause/play button, visible keyboard focus, eager poster loading, and reserved media dimensions. Ensure media failure cannot hide HTML content; crop mobile imagery deliberately and avoid Arabic clipping.
- [x] Run hero tests; require all playback/fallback cases to pass.
- [x] Inspect video hero in browser at desktop/mobile widths, reduced motion, and blocked playback. Review loop continuity, text contrast, and scrolling into the next section.
- [x] Commit only rendering script, generated media, hero files, and task-specific corrections.

### Task 3: Editorial homepage and secondary catalogue

**Interfaces:** Consumes CinematicHero, SiteFooter, and existing `projects`/`featuredProjectSlugs`; produces HomePage, ProductsPage, and data exports `products`, `retailEssentials`, `capabilities`, `clientGroups`.

- [x] Move approved content from App into data files without changing business facts; keep imports associated with the correct products.
- [x] Write homepage tests asserting exact hero copy, section sequence (`home`, `projects`, `about`, `services`, `clients`, `contact`), portfolio/product links, and no retail catalogue on home. Write catalogue tests for every existing product/category and contact destinations `/#contact`.
- [x] Run `npm test -- src/pages/HomePage.test.jsx src/pages/ProductsPage.test.jsx`; confirm missing page behavior fails.
- [x] Implement HomePage: static editorial selected projects using existing featured data; “Behind the calm” in `#about` with engineering imagery; concise capabilities in `#services`; existing client references in `#clients`; SiteFooter. Use real headings, lazy lower-page images, meaningful alternatives, and reserved image space. Render sections directly rather than delaying anchor targets until idle.
- [x] Implement ProductsPage using the current product data and retail essentials, contact links to `/#contact`, and SiteFooter. Preserve current catalogue information without adding checkout or stock indicators.
- [x] Scope new styles to page/component classes so the existing ProjectsPage does not inherit accidental layout changes. Use ocean blue/ivory, generous spacing, large imagery, and restrained transitions; ensure reduced motion disables decorative reveals.
- [x] Run page tests and existing project/footer tests; require passing behavior.
- [x] Visually inspect homepage and catalogue at 1440px, 768px, and 390px; verify readable Arabic, no horizontal overflow, contrasting text, and working anchors.
- [x] Commit only task-specific files and intentional shared changes.

### Task 4: Route integration and full verification

**Interfaces:** Consumes SiteHeader, HomePage, ProductsPage, and existing ProjectsPage. App resolves trailing-slash-normalized paths and composes the shared header with the chosen page.

- [x] Write App tests using history URLs `/`, `/projects`, `/projects/`, `/products`, `/products/`, and `/#contact`; assert correct content, active route navigation, and accessible direct-entry contact target.
- [x] Run `npm test -- src/App.test.jsx`; confirm catalogue/new-home routing fails before integration.
- [x] Replace old App homepage/preloader code with explicit path dispatch while preserving analytics and required page effects. Ensure any existing `.reveal` content on portfolio/footer stays visible without the retired observer. Avoid silently requiring homepage effects for secondary-page content.
- [x] Add `/products` to Vercel rewrites and the sitemap using the existing site's domain convention. Preserve current project rewrite.
- [x] Run `npm test` and `npm run build`; require the complete suite and production build to pass. Repair regressions rather than weakening tests; update only assertions intentionally superseded by the redesign.
- [x] Run the Vite preview and verify direct route entry, mobile menu keyboard operation, contact/portfolio links, video pause/resume, offscreen and tab visibility changes, resized viewport, and reduced-motion toggle. Capture beginning/midpoint/loop-boundary hero and lower-page screenshots.
- [x] Review the changed files, `git diff --check`, and final status; confirm original unrelated work remains intact and unsupported company claims were not introduced.
- [x] Commit integration files and final task corrections. Report verification results and any limitations; do not deploy without a deployment request.

## Plan Self-Review

Spec coverage: video/Arabic identity/playback/fallbacks in Tasks 1–2; page sequence/catalogue/verified content in Task 3; routing/deployment configuration and final validation in Task 4. All five Review Focus conditions have explicit owning tests or browser checks. No product code is changed during planning.

## Execution Handoff

Review this plan before implementation. Recommend native execution because the four tasks share the site shell, CSS, and route integration closely; keeping implementation in one session reduces coordination overhead. The alternative is task-by-task subagent implementation with fresh reviews. Both follow the approved specification and verification gates.

## Execution record

Implemented on `development` without a push, merge, or deployment. Selected `hero-premium-pool.webp`; mobile video crop centered at 65% of the original width. Reused the original photograph as the desktop poster and extracted a matching mobile poster from the mobile video. The isolated renderer produced 12-second H.264/yuv420p/24fps fast-start loops: desktop 1920×1080 (2,387,034 bytes), mobile 720×1280 (1,028,033 bytes). Both fully decode.

Browser checks covered desktop 1440×900, tablet 768×1024, mobile 390×844, actual playback and pause/play, offscreen pause, mobile menu anchors, direct portfolio/catalogue entry, contact links, and overflow. Reduced-motion, save-data, media failure, autoplay rejection, visibility, and lifecycle behavior have automated regression coverage. Initial full browser visual checks were grouped at route integration rather than introducing a temporary app entry. CSS-only legacy inheritance corrections were verified visually.

Preserved the existing uncommitted portfolio CSS deletion and four untracked PNG assets. Tests: 35 passing; Vite production build passing. Independent review found mobile destination-focus and no-observer playback issues; both were reproduced with failing regressions and corrected. Matching mobile poster removes a crop shift during playback startup.

User follow-up: replace the photographic loop with a platform-generated cinematic video (Seedance or similar). Existing playback component and development-only constraint remain applicable; generation access and creative direction are being resolved.
