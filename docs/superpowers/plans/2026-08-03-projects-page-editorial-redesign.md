# Projects Page Editorial Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bring the Projects page up to the homepage’s premium, image-led design standard and remove the duplicate footer wave on both routes.

**Architecture:** Extract the closing statement and contact footer into one shared `SiteFooter` component used by the homepage and Projects page. Restructure `ProjectsPage` into a photographic hero, three alternating enhanced-image features, and an asymmetric gallery for the remaining ten projects. Keep project content sourced exclusively from `src/data/projects.js`.

**Tech Stack:** React, Vite, CSS, Vitest, Testing Library

## Global Constraints

- Use Marassi Shore’s enhanced image as the full-bleed Projects-page hero.
- Feature One & Only Resort, Marassi Shore, and Seef Terrasse with their enhanced images.
- Show every one of the 13 projects exactly once in project listings; the hero is decorative context and does not count as a listing.
- Keep project content limited to project number, name, work type, and existing alt text.
- Keep the Projects page cardless and image-led.
- Use alternating feature alignment on desktop and a single-column sequence on mobile.
- Disable image zoom on mobile and under `prefers-reduced-motion`.
- Use one shared footer component on both routes.
- Remove the CSS-generated `.contact-wave`; the footer source photograph’s embedded wave is the only visible wave.
- Do not add filters, search, detail routes, project facts, or new dependencies.

---

### Task 1: Extract the shared footer and remove the duplicate wave

**Files:**
- Create: `src/components/SiteFooter.jsx`
- Create: `src/components/SiteFooter.test.jsx`
- Modify: `src/App.jsx`
- Modify: `src/pages/ProjectsPage.jsx`
- Modify: `src/App.css`

**Interfaces:**
- Produces: `SiteFooter(): JSX.Element`
- Consumes: existing logo and `footer-premium-pool.webp` assets

- [ ] **Step 1: Write failing shared-footer tests**

Create `src/components/SiteFooter.test.jsx`:

```jsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SiteFooter } from './SiteFooter';

describe('SiteFooter', () => {
  it('renders the shared promise, contact details, and footer photograph', () => {
    const { container } = render(<SiteFooter />);
    expect(screen.getByText('Our Promise')).toBeInTheDocument();
    expect(screen.getByText('Contact Us')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Refined indoor-outdoor pool with architectural lighting' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Telephone +973 7708 8685' })).toHaveAttribute('href', 'tel:+97377088685');
    expect(container.querySelector('.contact-wave')).not.toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test and verify it fails**

Run: `npm test -- src/components/SiteFooter.test.jsx`

Expected: FAIL because `SiteFooter.jsx` does not exist.

- [ ] **Step 3: Implement `SiteFooter`**

Move the existing `<section id="closing-note">` and `<section id="contact">` markup from `App.jsx` into `SiteFooter.jsx`. Import `MapPin`, `Mail`, and `Phone` from `lucide-react`, `logo`, and `footerPool` directly. Reproduce the existing Astral lockup markup inside the footer component and omit `<div className="contact-wave" />` entirely.

- [ ] **Step 4: Use the component on both routes**

Replace the two homepage sections with `<SiteFooter />`. Render `<SiteFooter />` after the Projects page `<main>` so both routes use the same component instance and styles.

- [ ] **Step 5: Remove the generated wave CSS**

Delete the complete `.contact-wave` rule and its responsive overrides. Keep `.contact::before` as the single readability overlay, then tune its gradient stop so the photograph remains visible above and the embedded blue region remains readable below:

```css
.contact::before {
  background: linear-gradient(180deg, rgba(3, 14, 38, 0.04), rgba(3, 14, 38, 0.28) 46%, rgba(3, 14, 38, 0.72) 72%, rgba(3, 14, 38, 0.9));
}
```

- [ ] **Step 6: Run focused tests and build**

Run: `npm test -- src/components/SiteFooter.test.jsx && npm run build`

Expected: the footer test passes and the production build exits with code 0.

- [ ] **Step 7: Commit**

```bash
git add src/components/SiteFooter.jsx src/components/SiteFooter.test.jsx src/pages/ProjectsPage.jsx src/App.jsx src/App.css
git commit -m "fix: share footer and remove duplicate wave"
```

### Task 2: Restructure the Projects page into editorial sections

**Files:**
- Modify: `src/pages/ProjectsPage.jsx`
- Modify: `src/pages/ProjectsPage.test.jsx`

**Interfaces:**
- Consumes: `projects: Project[]` and featured metadata already stored on the three approved records
- Produces: hero, `.projects-page-featured`, and `.projects-page-editorial-grid`

- [ ] **Step 1: Replace the page tests with the approved structure**

Add assertions to `ProjectsPage.test.jsx`:

```jsx
const { container } = render(<ProjectsPage projects={allThirteenProjects} />);
expect(screen.getByRole('img', { name: 'Marassi Shore project hero' })).toHaveAttribute('src', marassiShore.featuredImage);
expect(container.querySelectorAll('.projects-page-feature')).toHaveLength(3);
expect(container.querySelectorAll('.projects-page-editorial-item')).toHaveLength(10);
expect(container.querySelectorAll('.projects-page-feature.is-reversed')).toHaveLength(1);
expect(container.querySelectorAll('.projects-page-editorial-item.is-wide')).toHaveLength(3);
expect(screen.getAllByRole('article')).toHaveLength(13);
```

Build `allThirteenProjects` fixtures with the three approved slugs and ten additional unique records. Assert that every project name and type appears exactly once inside an article.

- [ ] **Step 2: Run the focused test and verify it fails**

Run: `npm test -- src/pages/ProjectsPage.test.jsx`

Expected: FAIL because the current page has no photographic hero or editorial section classes.

- [ ] **Step 3: Derive the page groups**

Inside `ProjectsPage`, derive groups without mutating the input:

```js
const featuredSlugs = ['one-only-resort', 'marassi-shore', 'seef-terrasse'];
const featuredProjects = featuredSlugs.map((slug) => projects.find((project) => project.slug === slug));
const remainingProjects = projects.filter((project) => !featuredSlugs.includes(project.slug));
const heroProject = featuredProjects.find((project) => project.slug === 'marassi-shore');
const wideIndexes = new Set([0, 4, 8]);
```

- [ ] **Step 4: Implement the photographic hero**

Render the hero as a full-bleed `<header className="projects-page-hero">` containing `heroProject.featuredImage` with alt text `Marassi Shore project hero`, a readability overlay, the existing eyebrow and introduction, “Our projects” as the only `<h1>`, and the “Back to home” link.

- [ ] **Step 5: Implement the alternating featured section**

Render three `<article className="projects-page-feature">` elements. Add `is-reversed` only when `index === 1`. Use `featuredImage`, verified width/height metadata, project number, type, and an `<h2>` project name. Set the first feature image to eager and the others to lazy loading.

- [ ] **Step 6: Implement the asymmetric remaining gallery**

Render ten `<article className="projects-page-editorial-item">` elements. Add `is-wide` for remaining-project indexes `0`, `4`, and `8`; add `is-tall` for indexes `2` and `6`. Use each project’s original image and alt text, and lazy-load every gallery image.

- [ ] **Step 7: Run the focused tests**

Run: `npm test -- src/pages/ProjectsPage.test.jsx`

Expected: all Projects-page tests pass.

- [ ] **Step 8: Commit**

```bash
git add src/pages/ProjectsPage.jsx src/pages/ProjectsPage.test.jsx
git commit -m "refactor: structure projects page as editorial portfolio"
```

### Task 3: Apply the homepage design language to the Projects page

**Files:**
- Modify: `src/App.css`

**Interfaces:**
- Consumes: class names created in Task 2
- Produces: full-bleed hero, alternating features, asymmetric grid, responsive and reduced-motion behavior

- [ ] **Step 1: Replace the plain hero styles**

Make `.projects-page-hero` a `position: relative` full-bleed media section with `min-height: clamp(620px, 76vw, 860px)`, image and overlay layers covering the section, copy anchored to the lower-left calm area, and the back link aligned with the copy. Use the same deep-blue gradient and yellow eyebrow treatment as `.project-showcase`.

- [ ] **Step 2: Style the alternating featured projects**

Use a wide cardless grid for `.projects-page-feature`:

```css
.projects-page-feature {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(280px, 0.65fr);
  align-items: center;
  gap: clamp(34px, 7vw, 110px);
}

.projects-page-feature.is-reversed .projects-page-feature-media { order: 2; }
.projects-page-feature-media { aspect-ratio: 16 / 10; overflow: hidden; }
```

Use generous vertical spacing, oversized project numbers, restrained type labels, and a 650ms image hover zoom.

- [ ] **Step 3: Style the asymmetric gallery**

Use a two-column CSS grid with `grid-auto-flow: dense`. Standard items use a 4:3 image ratio, `.is-wide` spans both columns with a 16:7 image ratio, and `.is-tall` uses a 4:5 ratio. Keep labels below images with thin dividers and no card backgrounds, borders, or shadows.

- [ ] **Step 4: Add responsive and reduced-motion rules**

Below 700px, make the hero, featured section, and editorial gallery single-column; reset `.is-reversed` ordering; remove wide/tall spans; use a consistent 4:3 gallery ratio; and disable all image scaling. Under `prefers-reduced-motion: reduce`, remove hero entrance transitions, scroll-reveal transforms, and hover zoom.

- [ ] **Step 5: Run the full automated verification**

Run: `npm test && npm run build`

Expected: 4 test files pass with 0 failures and the Vite build exits with code 0.

- [ ] **Step 6: Commit**

```bash
git add src/App.css
git commit -m "style: give projects page an editorial visual rhythm"
```

### Task 4: Perform visual regression and route verification

**Files:**
- Modify only if a verified defect is found: `src/App.css`, `src/pages/ProjectsPage.jsx`, `src/components/SiteFooter.jsx`

**Interfaces:**
- Consumes: completed editorial Projects page and shared footer
- Produces: verified desktop/mobile presentation and direct-route behavior

- [ ] **Step 1: Start the production preview**

Run: `npm run build && npm run preview`

- [ ] **Step 2: Verify desktop at 1440×900**

Inspect `/projects` and confirm the photographic hero fills the opening viewport beneath the fixed header, the three enhanced features alternate correctly, the remaining ten projects form a varied two-column rhythm, and no text overlaps imagery. Confirm the homepage still renders its slideshow unchanged.

- [ ] **Step 3: Verify mobile at 390×844**

Inspect both routes and confirm the Projects page becomes a single-column sequence, no image zoom remains, there is no horizontal overflow, and every project label remains readable.

- [ ] **Step 4: Verify the shared footer root cause is resolved**

At desktop and mobile widths on both routes, confirm the DOM contains no `.contact-wave`, the pool photograph shows exactly one embedded blue curve, and contact content remains fully readable within the blue region.

- [ ] **Step 5: Verify accessibility and route behavior**

Confirm `/projects` returns HTTP 200 on direct load, all 13 project articles are present, the page contains one `<h1>`, image alt text is meaningful, keyboard focus remains visible, and browser console error/warning logs are empty.

- [ ] **Step 6: Run final verification after any visual fixes**

Run: `npm test && npm run build && git diff --check`

Expected: all tests pass, build exits with code 0, and `git diff --check` emits no output.

- [ ] **Step 7: Commit verified visual fixes if any**

```bash
git add src/App.css src/pages/ProjectsPage.jsx src/components/SiteFooter.jsx
git commit -m "fix: polish projects editorial layout"
```
