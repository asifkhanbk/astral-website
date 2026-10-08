# Astral cinematic brand redesign

## Intent and approved direction

The primary goal is overall brand prestige: present Astral as the company behind exceptional water environments, connecting finished spaces to credible engineering. The user selected a cinematic scroll hero, has no footage, approved the headline “Extraordinary spaces begin with water.”, requested reuse of the current Arabic typography, and approved the page sequence below.

The redesign targets the existing homepage at `/`. `/ceo` was mentioned initially, but no dedicated route exists; this specification treats it as a perspective rather than a request for a new URL. Preserve `/projects` as the portfolio destination.

## Visual identity

Use deep ocean blue, warm ivory, large architectural photographs, generous space, and restrained typography. Reuse the existing Astral logo and the exact Arabic brand text: أسترال لبرك السباحة والسباكة ذ.م.م. Preserve its current bold treatment rather than substituting decorative calligraphy. The source currently inherits a system font stack rather than loading a dedicated Arabic font; preserve that rendering approach, with `lang="ar"`, `dir="rtl"`, natural character spacing, and sufficient line height.

The main hero headline is exactly “Extraordinary spaces begin with water.” Do not add a competing hero slogan. Keep navigation visible and readable throughout the reveal.

## Hero composition and motion

Use an existing wide pool photograph, with `hero-premium-pool.webp` as the default candidate. Verify its composition visually before implementation; avoid applying a project name to it unless the source establishes that identity. Do not generate imaginary project photography or describe construction imagery as a completed project.

Create a sticky hero occupying one viewport within a desktop scroll section about 250 viewport-height units tall, yielding approximately 1.5 viewports of animation travel. Use normal browser scrolling, without wheel interception or mandatory scroll snapping.

- Opening: an enlarged, water-focused crop, with the Arabic/English brand lockup readable from entry.
- Reveal: interpolate the photograph from a modest enlarged crop to its final cover composition. Add a low-opacity, softly masked reflection layer over water only; keep architecture stable. This is a photographic reveal, not a claim of real camera footage or reconstructed 3D depth.
- Headline: progressively reveal the approved headline in the first half of the sequence; it remains readable through the final frame.
- Final frame: show the complete composition and an “Explore our work” link to `/projects`, then let the page continue into selected projects.

Use transforms and opacity for animation. Update normalized progress through a passive scroll listener scheduled with requestAnimationFrame, without React state updates on every frame. Recalculate geometry on resize and clean up listeners and pending frames on unmount.

## Homepage sequence

1. Cinematic hero.
2. Selected projects: use existing verified project data and imagery, with names and concise scope captions; large images establish the brand's work. Link to the existing portfolio.
3. Behind the calm: pair existing engineering/service imagery with a concise account of design, construction, systems, and dependable care. Claims must follow existing company content.
4. Capabilities: pools, water features, wellness, and supporting mechanical, electrical, plumbing, heating/cooling, and maintenance services. Use concise editorial groups rather than a dense card grid.
5. Trust: reuse existing client references and company credentials. Do not invent metrics, awards, testimonials, certifications, or client endorsements.
6. Contact: “Let’s shape your next exceptional space.” Retain current verified contact methods and the shared footer.

Move the existing retail catalogue into a secondary `/products` page, linked from navigation and capabilities. Preserve its existing product categories, images, and information; this is a catalogue rather than checkout or live inventory. Add a deployment rewrite matching the existing `/projects` approach.

## Component and data boundaries

Keep the existing React/Vite setup. Split homepage composition into a page component and a focused cinematic hero component, with independent content sections. Keep shared navigation, branding, and footer reusable across `/`, `/projects`, and `/products`. Centralize shared capability/product content where needed rather than copying arrays into multiple pages.

The hero owns animation geometry and progress only. Project content continues to come from `src/data/projects.js`; the catalogue owns product presentation. Use existing routing patterns unless those cannot support these three explicit paths. No backend, CMS, authentication, or new animation dependency is required.

Replace the homepage's timed opening preloader with the immediate hero composition so users can read and interact without waiting for a theatrical loading sequence. Preserve any unrelated page behavior unless the redesign requires adapting it.

## Responsive behavior, accessibility, and failure cases

On narrow screens, use a shorter reveal section, approximately 170 viewport-height units, with a composition chosen to keep the pool and headline legible. Avoid clipped Arabic branding; allow a compact arrangement or wrapping as appropriate.

For prefers-reduced-motion, show the finished hero in normal document flow without pinning, zoom, reflections, or scroll-dependent text visibility. The headline, navigation, and CTA must remain usable if animation initialization fails. Use the background color as a readable fallback if imagery fails to load. Maintain visible keyboard focus, semantic headings, adequate contrast, accessible mobile navigation, and meaningful image alternatives.

Load the hero eagerly and size its container to prevent layout shifts. Lazy-load lower-page images. Avoid video assets, frame-sequence downloads, repeated full-screen filters, and large canvas effects. Use existing optimized WebP assets where appropriate.

## Validation and success criteria

- The homepage presents the approved exact headline and existing Arabic identity.
- Normal scrolling reveals the image, releases into projects, and works in either direction without jumps.
- Navigation and contact actions remain accessible during every hero stage.
- Mobile layouts preserve readable copy, imagery, and branding without horizontal overflow.
- Reduced motion produces a complete static hero without hidden content.
- Existing `/projects` remains functional; `/products` is directly loadable and retains the catalogue.
- Build and relevant existing tests pass. Add focused behavioral tests for reduced-motion fallback, route rendering, and animation cleanup where practical; verify visual motion manually in the browser at desktop and mobile widths.
- Review actual screenshots at the opening, midpoint, final hero frame, and lower-page sections for contrast and composition.

## Scope boundaries

This is a frontend brand redesign using current assets and verified content. No footage production, invented business claims, new commerce functionality, or deployment is included. Implementation starts only after review of this written specification, followed by an implementation plan and execution-method selection under the brainstorming workflow.
