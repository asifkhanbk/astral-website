# Astral cinematic brand redesign

## Intent and approved direction

The primary goal is overall brand prestige: present Astral as the company behind exceptional water environments, connecting finished spaces to credible engineering. The user selected a video-based cinematic hero replacing the earlier scroll reveal, has no footage, approved the headline “Extraordinary spaces begin with water.”, requested reuse of the current Arabic typography, and approved the page sequence below.

The redesign targets the existing homepage at `/`. `/ceo` was mentioned initially, but no dedicated route exists; this specification treats it as a perspective rather than a request for a new URL. Preserve `/projects` as the portfolio destination.

## Visual identity

Use deep ocean blue, warm ivory, large architectural photographs, generous space, and restrained typography. Reuse the existing Astral logo and the exact Arabic brand text: أسترال لبرك السباحة والسباكة ذ.م.م. Preserve its current bold treatment rather than substituting decorative calligraphy. The source currently inherits a system font stack rather than loading a dedicated Arabic font; preserve that rendering approach, with `lang="ar"`, `dir="rtl"`, natural character spacing, and sufficient line height.

The main hero headline is exactly “Extraordinary spaces begin with water.” Do not add a competing hero slogan. Keep navigation visible and readable throughout the reveal.

## Hero composition and motion

Use an existing wide pool photograph, with `hero-premium-pool.webp` as the default candidate. Verify its composition visually before implementation; avoid applying a project name to it unless the source establishes that identity. Do not generate imaginary project photography or describe construction imagery as a completed project.

Create a full-viewport video hero in normal document flow, without scroll pinning or scroll-controlled playback. Produce a silent 10–12 second looping MP4 from the chosen existing photograph. Use a restrained, smoothly reversing camera pullback and softly masked water reflections; do not warp architecture. Match the loop endpoints to avoid a visible reset. This is an animated photograph, not live project footage.

Keep the logo, Arabic identity, exact headline, and “Explore our work” link to `/projects` as accessible HTML above the video, readable immediately and throughout playback. Add a restrained dark gradient for contrast; do not bake text into the video.

Use an HTML video with muted, loop, and playsInline behavior. Start playback only when visible and motion is allowed. Provide a keyboard-accessible pause/play control. Pause when offscreen or the document is hidden; preserve a visitor's manual pause when returning. Handle rejected play promises and media errors by retaining the matching poster image without hiding content. Remove observers and event listeners on unmount.

Render the MP4 locally with an isolated encoder setup, not a runtime website dependency. Target H.264, yuv420p, 24fps, 1920×1080 desktop output with fast-start metadata, and a lighter 720px-wide mobile output with a deliberately composed crop. Aim for at most 6 MB desktop and 3 MB mobile; reduce resolution or duration if needed. Verify duration, codec, size, representative frames, and loop continuity. If local encoding cannot be made available, report the blocker rather than substituting a CSS-only animation for the requested video.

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

The hero owns media playback and fallback behavior only. Project content continues to come from `src/data/projects.js`; the catalogue owns product presentation. Use existing routing patterns unless those cannot support these three explicit paths. No backend, CMS, authentication, or new animation dependency is required.

Replace the homepage's timed opening preloader with the immediate hero composition so users can read and interact without waiting for a theatrical loading sequence. Preserve any unrelated page behavior unless the redesign requires adapting it.

## Responsive behavior, accessibility, and failure cases

On narrow screens, use a single-viewport hero with the lighter mobile video and a composition chosen to keep the pool and headline legible. Avoid clipped Arabic branding; allow a compact arrangement or wrapping as appropriate.

For prefers-reduced-motion or an exposed save-data preference, show the matching poster without requesting or playing the video. Respond to live reduced-motion preference changes by pausing and detaching video sources. The headline, navigation, and CTA must remain usable if animation initialization fails. Use the background color as a readable fallback if imagery fails to load. Maintain visible keyboard focus, semantic headings, adequate contrast, accessible mobile navigation, and meaningful image alternatives.

Load the poster eagerly and size its container to prevent layout shifts. Load the selected video with metadata preload only when motion is allowed; attach only the selected desktop/mobile source. Lazy-load lower-page images. Avoid frame-sequence downloads, repeated full-screen filters, and large runtime canvas effects.

## Validation and success criteria

- The homepage presents the approved exact headline and existing Arabic identity.
- The hero plays a smooth silent loop; normal scrolling continues directly into projects without pinning. Pause/play, visibility pausing, blocked autoplay, media errors, and poster fallback work.
- Navigation and contact actions remain accessible during every hero stage.
- Mobile layouts preserve readable copy, imagery, and branding without horizontal overflow.
- Reduced motion produces a complete static hero without hidden content.
- Existing `/projects` remains functional; `/products` is directly loadable and retains the catalogue.
- Build and relevant existing tests pass. Add focused behavioral tests for reduced-motion fallback, route rendering, and playback cleanup where practical; verify visual motion manually in the browser at desktop and mobile widths.
- Review actual screenshots at the beginning, midpoint, and loop boundary video frames, and lower-page sections for contrast and composition.

## Scope boundaries

This is a frontend brand redesign using current assets and verified content. Local video production from existing photography is included. No invented business claims, new commerce functionality, or deployment is included. All work stays on the `development` branch; do not merge, push to production, or deploy. Implementation starts only after review of this written specification, followed by an implementation plan and execution-method selection under the brainstorming workflow.
