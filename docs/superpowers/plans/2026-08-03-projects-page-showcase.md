# Projects Page and Homepage Showcase Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the homepage project grid with a premium three-image showcase and move all 13 projects to a dedicated `/projects` gallery.

**Architecture:** Keep the existing Vite/React single-page application and avoid adding a routing dependency. Centralize project records in one data module, render `/projects` from `window.location.pathname`, use normal links for reliable browser history, and add a Vercel rewrite for direct route loads. Build the timed showcase as an isolated component with pause and reduced-motion behavior.

**Tech Stack:** React, Vite, CSS, Vitest, Testing Library, AI-assisted raster enhancement

## Global Constraints

- The homepage showcase contains One & Only Resort, Marassi Shore, and Seef Terrasse in that order.
- Each active slide remains visible for 5,000 milliseconds.
- Use a restrained slow zoom and soft crossfade on desktop; disable zoom on mobile.
- Pause automatic movement on hover and keyboard focus.
- Honor `prefers-reduced-motion` by disabling automatic transitions and zoom.
- Use progress lines, not arrows, dots, or conventional carousel chrome.
- Enhance all three showcase images to consistent 16:9 framing while preserving factual project details and construction state.
- The Projects page contains all 13 existing projects with image, name, and work type only.
- Do not add filters, search, case-study routes, project facts, a CMS, or enhanced versions of the other ten gallery images.
- Provide meaningful alternative text, responsive image sizing, lazy loading below the fold, and explicit image aspect ratios.

---

### Task 1: Establish project data and the test harness

**Files:**
- Create: `src/data/projects.js`
- Create: `src/data/projects.test.js`
- Create: `src/test/setup.js`
- Modify: `package.json`
- Modify: `package-lock.json`
- Modify: `src/App.jsx`

**Interfaces:**
- Produces: `projects: Array<{ slug: string, name: string, type: string, image: string, alt: string }>`
- Produces: `featuredProjectSlugs: ['one-only-resort', 'marassi-shore', 'seef-terrasse']`
- Produces: npm script `test` running `vitest run`

- [ ] **Step 1: Add the test dependencies and scripts**

Run:

```bash
npm install --save-dev vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

Add these entries to `package.json`:

```json
"scripts": {
  "dev": "vite --host 127.0.0.1",
  "build": "vite build",
  "preview": "vite preview --host 127.0.0.1",
  "test": "vitest run"
},
"vitest": {
  "environment": "jsdom",
  "setupFiles": ["./src/test/setup.js"]
}
```

- [ ] **Step 2: Configure DOM matchers**

Create `src/test/setup.js`:

```js
import '@testing-library/jest-dom/vitest';
```

- [ ] **Step 3: Write the failing project-data tests**

Create `src/data/projects.test.js`:

```js
import { describe, expect, it } from 'vitest';
import { featuredProjectSlugs, projects } from './projects';

describe('project data', () => {
  it('contains the complete 13-project portfolio', () => {
    expect(projects).toHaveLength(13);
    expect(new Set(projects.map(({ slug }) => slug)).size).toBe(13);
  });

  it('defines the approved homepage sequence', () => {
    expect(featuredProjectSlugs).toEqual([
      'one-only-resort',
      'marassi-shore',
      'seef-terrasse',
    ]);
    expect(featuredProjectSlugs.every((slug) => projects.some((project) => project.slug === slug))).toBe(true);
  });

  it('provides meaningful text and image metadata for every project', () => {
    projects.forEach((project) => {
      expect(project.name).toBeTruthy();
      expect(project.type).toBeTruthy();
      expect(project.image).toBeTruthy();
      expect(project.alt.length).toBeGreaterThan(12);
    });
  });
});
```

- [ ] **Step 4: Run the test and verify it fails**

Run: `npm test -- src/data/projects.test.js`

Expected: FAIL because `src/data/projects.js` does not exist.

- [ ] **Step 5: Create the centralized data module**

Move the 13 project image imports and records out of `src/App.jsx` into `src/data/projects.js`. Use the following exact slug, name, and type values, and add factual alt text describing each visible image:

| Slug | Name | Type |
|---|---|---|
| `marassi-park` | Marassi Park | Heat cool units |
| `marassi-shore` | Marassi Shore | Swimming pool / plant room |
| `proto-amwaj` | Proto Amwaj | Swimming pool project |
| `seef-terrasse` | Seef Terrasse | Infinity pool |
| `one-only-resort` | One & Only Resort | Swimming pool works |
| `durat-al-bahrain` | Durat Al Bahrain | Residential villa pool |
| `iraq-embassy-residence` | Iraq Embassy Residence | Swimming pool |
| `dana-mall-manama` | Dana Mall at Manama | Water supply, drainage and CDP |
| `kingdom-mall` | Kingdom Mall | Water feature works |
| `bahrain-kuwait-embassy` | Bahrain Kuwait Embassy | Swimming pool |
| `park-3-riffa-views` | Park 3, Riffa Views | Swimming pool works |
| `youth-sports-muharraq` | Youth & Sports Muharraq | Fountain / water feature |
| `beacon-private-school` | Beacon Private School | External lighting and MEP works |

Export:

```js
export const featuredProjectSlugs = [
  'one-only-resort',
  'marassi-shore',
  'seef-terrasse',
];

export const projects = [
  {
    slug: 'marassi-park',
    name: 'Marassi Park',
    type: 'Heat cool units',
    image: marassiPark,
    alt: 'Pool heating and cooling installation at Marassi Park',
  },
];
```

Replace the local `projects` array in `src/App.jsx` with:

```js
import { projects } from './data/projects';
```

- [ ] **Step 6: Run tests and the production build**

Run: `npm test -- src/data/projects.test.js && npm run build`

Expected: 3 tests PASS and the Vite build exits with code 0.

- [ ] **Step 7: Commit**

```bash
git add package.json package-lock.json src/test/setup.js src/data/projects.js src/data/projects.test.js src/App.jsx
git commit -m "refactor: centralize project portfolio data"
```

### Task 2: Produce the three matched featured-project assets

**Files:**
- Keep: `src/assets/project-one-only-featured-enhanced-v2.png`
- Create: `src/assets/project-marassi-shore-featured-enhanced.png`
- Create: `src/assets/project-seef-terrasse-featured-enhanced.png`
- Modify: `src/data/projects.js`

**Interfaces:**
- Consumes: `projects` records from Task 1
- Produces: `featuredImage` and `featuredWidth`/`featuredHeight` metadata on the three approved records

- [ ] **Step 1: Verify the selected One & Only image**

Run:

```bash
sips -g pixelWidth -g pixelHeight src/assets/project-one-only-featured-enhanced-v2.png
```

Expected: width `1672`, height `941`, landscape ratio `1672 / 941`.

- [ ] **Step 2: Enhance Marassi Shore from its existing source**

Use the built-in image editor with `src/assets/project-marassi-shore-night-pool.jpg` as the edit target and this prompt:

```text
Use case: precise-object-edit
Asset type: premium website featured-project image
Primary request: Enhance this exact Marassi Shore swimming-pool photograph into a crisp, high-resolution architectural image for a premium homepage showcase.
Composition/framing: wide 16:9 landscape; preserve the pool, plant-room context, architecture, viewpoint, and all major physical elements.
Lighting/mood: realistic evening lighting, controlled highlights, natural deep blues, restrained contrast.
Constraints: remove blur, pixelation, compression artifacts, and noise; reconstruct realistic detail; preserve factual project geometry and construction state; no invented finishes, people, text, logos, or watermark.
Avoid: CGI appearance, artificial HDR, oversharpening, altered architecture, added furniture, dramatic sky replacement, excessive saturation.
```

Save the accepted result as `src/assets/project-marassi-shore-featured-enhanced.png` without overwriting the source.

- [ ] **Step 3: Enhance Seef Terrasse from its existing source**

Use the built-in image editor with `src/assets/project-seef-terrasse.webp` as the edit target and this prompt:

```text
Use case: precise-object-edit
Asset type: premium website featured-project image
Primary request: Enhance this exact Seef Terrasse infinity-pool photograph into a crisp, high-resolution architectural image for a premium homepage showcase.
Composition/framing: wide 16:9 landscape; preserve the infinity edge, skyline, architecture, viewpoint, and all major physical elements.
Lighting/mood: realistic natural light, clean water tones, balanced exposure, restrained premium color grade matching the other showcase photographs.
Constraints: remove blur, pixelation, compression artifacts, and noise; reconstruct realistic detail; preserve factual project geometry and completion state; no invented finishes, people, text, logos, or watermark.
Avoid: CGI appearance, artificial HDR, oversharpening, altered architecture, added furniture, dramatic sky replacement, excessive saturation.
```

Save the accepted result as `src/assets/project-seef-terrasse-featured-enhanced.png` without overwriting the source.

- [ ] **Step 4: Verify all three assets**

Run:

```bash
file src/assets/project-*-featured-enhanced*.png
sips -g pixelWidth -g pixelHeight src/assets/project-one-only-featured-enhanced-v2.png src/assets/project-marassi-shore-featured-enhanced.png src/assets/project-seef-terrasse-featured-enhanced.png
```

Expected: all files are valid RGB PNG images, landscape, and at least 1,536 pixels wide.

- [ ] **Step 5: Add featured metadata**

Import the three enhanced files in `src/data/projects.js`. Add the following properties only to the matching records:

```js
featuredImage: oneOnlyFeatured,
featuredWidth: 1672,
featuredHeight: 941,
```

Use each file’s verified dimensions rather than assuming all outputs match.

- [ ] **Step 6: Run the data tests and build**

Run: `npm test -- src/data/projects.test.js && npm run build`

Expected: tests PASS and Vite build exits with code 0.

- [ ] **Step 7: Commit**

```bash
git add src/assets/project-one-only-featured-enhanced-v2.png src/assets/project-marassi-shore-featured-enhanced.png src/assets/project-seef-terrasse-featured-enhanced.png src/data/projects.js
git commit -m "assets: add enhanced homepage project imagery"
```

### Task 3: Build the accessible homepage project showcase

**Files:**
- Create: `src/components/ProjectShowcase.jsx`
- Create: `src/components/ProjectShowcase.test.jsx`
- Modify: `src/App.jsx`
- Modify: `src/App.css`

**Interfaces:**
- Consumes: `projects` and `featuredProjectSlugs` from `src/data/projects.js`
- Produces: `<ProjectShowcase projects={featuredProjects} intervalMs={5000} />`

- [ ] **Step 1: Write failing behavior tests**

Create `src/components/ProjectShowcase.test.jsx` with fake timers and three fixture projects. Assert:

```jsx
expect(screen.getByRole('heading', { name: 'One & Only Resort' })).toBeVisible();

await act(async () => vi.advanceTimersByTimeAsync(5000));
expect(screen.getByRole('heading', { name: 'Marassi Shore' })).toBeVisible();

fireEvent.mouseEnter(screen.getByRole('region', { name: 'Featured projects' }));
await act(async () => vi.advanceTimersByTimeAsync(5000));
expect(screen.getByRole('heading', { name: 'Marassi Shore' })).toBeVisible();

fireEvent.click(screen.getByRole('button', { name: 'Show Seef Terrasse' }));
expect(screen.getByRole('heading', { name: 'Seef Terrasse' })).toBeVisible();
```

Mock `window.matchMedia` once in the test file and add a reduced-motion test confirming time advancement does not change the active project.

- [ ] **Step 2: Run tests and verify failure**

Run: `npm test -- src/components/ProjectShowcase.test.jsx`

Expected: FAIL because `ProjectShowcase.jsx` does not exist.

- [ ] **Step 3: Implement the component**

Create `ProjectShowcase.jsx` with:

```jsx
export function ProjectShowcase({ projects, intervalMs = 5000 }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % projects.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [intervalMs, isPaused, prefersReducedMotion, projects.length]);

  return (
    <section aria-label="Featured projects">
      {projects.map((project, index) => (
        <figure className={index === activeIndex ? 'project-showcase-slide is-active' : 'project-showcase-slide'} key={project.slug}>
          <img src={project.featuredImage} alt={project.alt} width={project.featuredWidth} height={project.featuredHeight} />
          <figcaption><p>{project.type}</p><h2>{project.name}</h2></figcaption>
        </figure>
      ))}
      <div className="project-showcase-progress">
        {projects.map((project, index) => (
          <button type="button" aria-label={`Show ${project.name}`} aria-pressed={index === activeIndex} onClick={() => setActiveIndex(index)} key={project.slug} />
        ))}
      </div>
      <a href="/projects">Explore all projects</a>
    </section>
  );
}
```

Use a small internal `useReducedMotion()` hook that subscribes to `matchMedia('(prefers-reduced-motion: reduce)')`. Apply `onMouseEnter`, `onMouseLeave`, `onFocusCapture`, and `onBlurCapture` to the labelled `<section>` region. Link the active project and “Explore all projects” action to `/projects`.

- [ ] **Step 4: Replace the homepage grid**

In `src/App.jsx`, derive:

```js
const featuredProjects = featuredProjectSlugs.map((slug) =>
  projects.find((project) => project.slug === slug),
);
```

Replace the existing `<section id="projects">` grid with:

```jsx
<ProjectShowcase projects={featuredProjects} intervalMs={5000} />
```

Change the hero “View Projects” link to `href="/projects"`.

- [ ] **Step 5: Add premium showcase styling**

In `src/App.css`, add `.project-showcase`, `.project-showcase-slide`, `.project-showcase-copy`, and `.project-showcase-progress` styles. Use a fixed `aspect-ratio: 16 / 9`, layered absolute slides, opacity crossfades, a slow active-image scale from `1` to `1.035`, a deep-blue readability gradient, white copy, and yellow progress fill. Add mobile rules that shorten the media to `aspect-ratio: 4 / 5` and remove scaling. Add a `prefers-reduced-motion: reduce` block that removes transition and animation duration.

- [ ] **Step 6: Run focused tests and build**

Run: `npm test -- src/components/ProjectShowcase.test.jsx && npm run build`

Expected: all showcase tests PASS and the build exits with code 0.

- [ ] **Step 7: Commit**

```bash
git add src/components/ProjectShowcase.jsx src/components/ProjectShowcase.test.jsx src/App.jsx src/App.css
git commit -m "feat: add cinematic homepage project showcase"
```

### Task 4: Add the dedicated Projects page and route-aware navigation

**Files:**
- Create: `src/pages/ProjectsPage.jsx`
- Create: `src/pages/ProjectsPage.test.jsx`
- Modify: `src/App.jsx`
- Modify: `src/App.css`
- Create: `vercel.json`

**Interfaces:**
- Consumes: `projects` from `src/data/projects.js`
- Produces: `<ProjectsPage projects={projects} />`
- Produces: `/projects` route selected by `window.location.pathname`

- [ ] **Step 1: Write failing Projects page tests**

Create `src/pages/ProjectsPage.test.jsx`:

```jsx
render(<ProjectsPage projects={fixtureProjects} />);
expect(screen.getByRole('heading', { name: 'Our projects' })).toBeVisible();
expect(screen.getAllByRole('article')).toHaveLength(fixtureProjects.length);
expect(screen.getByRole('img', { name: fixtureProjects[0].alt })).toHaveAttribute('loading', 'eager');
expect(screen.getByRole('img', { name: fixtureProjects[1].alt })).toHaveAttribute('loading', 'lazy');
```

Also assert that every project name and work type is rendered and that the page contains a “Back to home” link to `/`.

- [ ] **Step 2: Run tests and verify failure**

Run: `npm test -- src/pages/ProjectsPage.test.jsx`

Expected: FAIL because `ProjectsPage.jsx` does not exist.

- [ ] **Step 3: Implement the page**

Create `ProjectsPage.jsx` with a compact editorial header and a `<div className="projects-page-grid">`. Render each record as an `<article>` with an aspect-ratio image, type, and `<h2>` name. Set the first image to `loading="eager"` and `fetchPriority="high"`; set every later image to `loading="lazy"`.

- [ ] **Step 4: Add path-based page selection and navigation URLs**

In `src/App.jsx`, derive:

```js
const isProjectsPage = window.location.pathname.replace(/\/+$/, '') === '/projects';
```

Render `<ProjectsPage projects={projects} />` inside the existing site shell when true, otherwise render the homepage. On `/projects`, set the Projects navigation item to active and make section links point to `/#about`, `/#services`, `/#team`, and `/#contact`. Keep `/projects` as the Projects link on both desktop and mobile.

- [ ] **Step 5: Add direct-route deployment support**

Create `vercel.json`:

```json
{
  "rewrites": [
    { "source": "/projects", "destination": "/index.html" }
  ]
}
```

- [ ] **Step 6: Style the Projects page**

Add `.projects-page`, `.projects-page-hero`, and `.projects-page-grid` rules to `src/App.css`. Use a spacious three-column desktop grid, two columns below 1080px, and one column below 700px. Keep the layout image-led and cardless: square corners or the existing restrained radius, no elevated panels, and clear typographic alignment below each image.

- [ ] **Step 7: Run focused and full verification**

Run:

```bash
npm test -- src/pages/ProjectsPage.test.jsx
npm test
npm run build
```

Expected: all tests PASS and the Vite build exits with code 0.

- [ ] **Step 8: Commit**

```bash
git add src/pages/ProjectsPage.jsx src/pages/ProjectsPage.test.jsx src/App.jsx src/App.css vercel.json
git commit -m "feat: add dedicated projects gallery page"
```

### Task 5: Perform responsive, interaction, and route QA

**Files:**
- Modify if defects are found: `src/components/ProjectShowcase.jsx`
- Modify if defects are found: `src/pages/ProjectsPage.jsx`
- Modify if defects are found: `src/App.jsx`
- Modify if defects are found: `src/App.css`

**Interfaces:**
- Consumes: completed homepage showcase and Projects page
- Produces: verified production-ready behavior at `/` and `/projects`

- [ ] **Step 1: Start the production preview**

Run: `npm run build && npm run preview`

Expected: Vite reports a local preview URL and the build exits with code 0.

- [ ] **Step 2: Verify desktop behavior at 1440×900**

Open `/` and confirm the three projects appear in the approved order, each remains active for 5 seconds, copy transitions with the image, progress controls work, hover and keyboard focus pause rotation, and both showcase links open `/projects`.

- [ ] **Step 3: Verify the Projects page and browser navigation**

Open `/projects` directly, refresh, confirm all 13 unique projects render, then use browser back and forward. Verify header links return to the correct homepage sections and the mobile menu closes after selection.

- [ ] **Step 4: Verify responsive behavior**

Inspect both routes at 390×844, 768×1024, and 1440×900. Confirm there is no horizontal overflow, text remains readable, showcase copy does not cover the focal pool area, mobile zoom is disabled, and the gallery changes from one to two to three columns at the planned breakpoints.

- [ ] **Step 5: Verify accessibility and reduced motion**

Emulate `prefers-reduced-motion: reduce`, wait longer than 5 seconds, and confirm the active project does not change. Navigate the page with Tab and Shift+Tab, confirm visible focus indicators, labelled progress controls, correct image alt text, and logical heading order.

- [ ] **Step 6: Fix any observed defect and rerun verification**

After each fix, run:

```bash
npm test
npm run build
```

Expected: all tests PASS and the build exits with code 0.

- [ ] **Step 7: Final commit**

```bash
git add src/components/ProjectShowcase.jsx src/pages/ProjectsPage.jsx src/App.jsx src/App.css
git commit -m "fix: polish projects showcase responsive behavior"
```
