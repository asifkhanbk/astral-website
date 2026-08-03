# Projects Page and Homepage Showcase Design

## Goal

Move the complete project portfolio to a dedicated page while keeping a premium, image-led proof point on the homepage.

## Homepage Showcase

Replace the current project grid with a full-width editorial showcase containing three projects:

1. One & Only Resort — Swimming pool works
2. Marassi Shore — Swimming pool / plant room
3. Seef Terrasse — Infinity pool

Only one project is visible at a time. Each slide remains visible for five seconds, uses a restrained slow zoom, and crossfades into the next project. The project name and work type transition with the photograph. Minimal progress lines indicate the active project without adding conventional carousel chrome.

The showcase pauses while hovered or keyboard-focused. Visitors who prefer reduced motion receive a static presentation without automatic transitions or zoom. Mobile uses a shorter image area and disables the zoom effect to protect clarity and performance.

The entire featured area and a clear “Explore all projects” action lead to the dedicated Projects page.

## Image Treatment

All three showcase photographs must be enhanced before integration. Each final asset will:

- use a consistent landscape crop suitable for a 16:9 feature;
- provide materially higher perceived resolution and clarity than its source;
- remove visible blur, pixelation, compression artifacts, and noise;
- use consistent, natural architectural color grading;
- preserve the real project, viewpoint, architecture, pool geometry, and documented construction state;
- avoid invented finishes, altered buildings, fake landscaping, people, text, logos, and watermarks.

The selected One & Only Resort source is the tighter pool-focused enhanced version. Marassi Shore and Seef Terrasse will receive equivalent project-faithful enhancement.

## Projects Page

Create a dedicated Projects page containing the complete set of 13 existing projects. The page uses a concise editorial header followed by a responsive visual gallery. Each entry displays only the available photograph, project name, and work type. Filters, individual case-study pages, and invented project details are out of scope.

Desktop uses a spacious image-led grid. Mobile uses a single-column feed. Project data remains centralized so locations, descriptions, additional photographs, and case-study routes can be added later without restructuring the page.

## Navigation and Routing

The primary “Projects” navigation item opens the Projects page instead of scrolling to a homepage section. The homepage hero “View Projects” action also opens that page. The Projects page uses the same header, mobile navigation, and contact/footer experience as the homepage, with clear navigation back to the main page.

Direct visits and browser refreshes on the Projects route must render correctly in the deployed single-page application.

## Accessibility and Performance

- Provide meaningful alternative text for every project photograph.
- Keep all showcase navigation keyboard accessible.
- Pause automatic movement on hover and focus.
- Honor `prefers-reduced-motion`.
- Use responsive image sizing and lazy-load below-the-fold gallery images.
- Prevent layout shift by defining image aspect ratios.
- Preserve readable text contrast over every showcase photograph.

## Verification

- Confirm homepage and Projects routes work through navigation, direct load, refresh, and browser back/forward.
- Verify automatic transitions, pause behavior, progress indicators, and reduced-motion behavior.
- Verify layouts at desktop, tablet, and mobile widths.
- Run the production build and inspect both pages visually.
- Confirm the three enhanced showcase assets load correctly and the full gallery retains all 13 projects.

## Out of Scope

- Project filters or search
- Individual project-detail routes
- New project facts or marketing claims
- CMS or administrative editing
- Replacing or enhancing gallery images that are not part of the three-image homepage showcase
