# Astral — Phase 5 visual asset manifest

Status: **supplied assets are integrated for preview review** as recorded below. The user confirmed retaining the waterfront Contact banner and skipping replacement of the Home About preview image. Final production approval remains pending, including engineering-image plausibility review. Generated scenes are generic illustrations, never evidence of an Astral project or an actual product. Keep project and product photographs and the original logo unchanged. This inventory describes the active six-page implementation in `src/App.jsx`, not the unused legacy page components.

## Common art direction and delivery

Photographic, welcoming contemporary Bahraini/Gulf settings in natural daylight: warm limestone or travertine, believable restrained aqua water, selective mashrabiya, natural contrast and restrained saturation. Vary setting, angle and subject across pages. Avoid dramatic HDR, excessive gold, repeated façades, synthetic-looking water, text, signage, logos, identifiable projects and fabricated branding. Engineering scenes must show coherent, plausible equipment and safe access; reject incorrect pipe connections or invented labels. An illustrative image must not imply that it depicts an Astral installation, employee or product.

Deliver an uncompressed master plus approved WebP derivatives, with the crop and subject reviewed at 1440, 1024, 768, 390 and 320 px. Filename targets below are relative to `src/assets/` and are planned names, not files that already exist. Sizes are preferred minimum source dimensions; never upscale low-resolution project evidence and call it additional detail. Mobile ratios describe art-directed assets where a simple crop cannot preserve the subject; they are not instructions to distort an image. The centre of interest should remain visible behind existing curves and at narrow widths.

## Existing asset inventory and classification

| Category | Current active assets and placements | Treatment |
|---|---|---|
| Supplied generic brand image | `home-courtyard-768.webp` (768×432), `home-courtyard-1200.webp` (1200×675), `home-courtyard-1672.webp` (1672×941): Home hero, responsive variants of the supplied image. | Retain approved image; optional matching mobile art direction below. Not a completed project. |
| Existing generic illustrative imagery | `arabian-courtyard.webp` (1672×941): Home About preview. | Deliberately retained per user decision. Provenance of individual files is not verified here; treat all as illustrative, not project evidence. |
| Existing generic illustrative banners | The original `about-banner.webp`, `services-banner.webp`, `projects-banner.webp`, `products-banner.webp`, and `contact-banner.webp` remain in the repository but are no longer used by the active page intros. | Supplied responsive derivatives are active; see integration status below. |
| Original project photography and existing derivatives | Al Lawzi and Wadi Al Sail use `project-al-lawzi-original.jpeg` and `project-wadi-al-sail-original.jpg`; the other 13 gallery images are the existing `src/assets/enhanced/project-*.webp` files mapped in `src/data/projects.js`. Five selected projects also appear on Home. | Retain originals and derivatives. Enhanced files are derivatives of the repository's project imagery, not the original source files. Do not create or substitute generated project photos. |
| Existing product imagery | Nine `retail-*` image imports mapped in `src/data/products.js`: pumps, filters, chillers, heaters, underwater lights, dosing systems, ladders, accessories and hose. | Retain as existing product images; provenance and exact product identity have not been independently verified. Do not generate substitutes or assert new specifications. |
| Branding and decorative assets | `astral-logo-transparent.png` (636×231): original navbar/footer logo; `patterns/mashrabiya.svg` and inline CSS shapes: decoration. | Preserve logo byte-for-byte and in native proportion. CSS/SVG decorations are not photography and need no generated replacement. |

## Prioritised replacement briefs

All planned files are in `src/assets/`. Prompts below inherit the common direction and exclusions above. Negative space is compositional breathing room; add text through the interface, never bake it into imagery.

### P1 — Service storytelling and technical credibility

**`service-pool-construction.webp`** — Services: pool-construction editorial group; supplied asset now integrated (see status below). Desktop master 2000×1500 (4:3); mobile crop 1200×1500 (4:5). Focal point: believable pool shell slightly right of centre; keep 15% clear margins around working edges. Responsive: retain basin and construction context in portrait, with no essential detail at the edge. Previous fallback: `arabian-water-feature.webp`; the supplied pool-construction image is now in use. **Prompt:** Photorealistic documentary architectural photograph of a partially constructed swimming pool in a contemporary Gulf courtyard, credible concrete shell and waterproofing preparation, tidy realistic worksite, warm limestone surroundings, natural morning daylight, no people, logos or identifiable location; unbranded generic illustration.

**`service-engineering-plumbing.webp`** — Home: engineering and execution; optionally Services: future mechanical/plumbing group. Desktop 2000×1500 (4:3); mobile 1200×1500 (4:5). Focal point: pumps and serviceable pipework centre-right; clear 15% left margin. Responsive: keep complete pump and meaningful pipe runs in portrait; no tight crop suggesting a specific installation. Fallback: `engineering-illustration.webp` on Home; Services currently has no dedicated engineering photo. **Prompt:** Editorial photograph of a clean, technically plausible swimming-pool plant room with clearly serviceable pumps, filters, valves and logically connected pipework, balanced natural industrial light, understated navy/aqua accents, realistic materials, no brand labels, numbers, people or text; generic illustration, not an actual Astral site.

**`service-water-feature.webp`** — Services: future water-feature editorial group. Desktop 2000×1500 (4:3); mobile 1200×1500 (4:5). Focal point: thin falling water and basin near centre; leave 15% breathing room at both sides and above. Responsive: retain the water source and landing basin in both crops. Fallback: `arabian-water-feature.webp` (current single overview image). **Prompt:** Natural architectural photograph of a restrained sheet of water falling from a limestone wall into a shallow basin in a contemporary Gulf courtyard, believable water physics and construction, subtle patterned shade, quiet daylight, no people, logos, signage or recognizable project; generic scene.

**`service-maintenance.webp`** — Services: maintenance/support editorial group; supplied asset integrated (see status below). Desktop 2000×1500 (4:3); mobile 1200×1500 (4:5). Focal point: technician's hands and cleaning tool in centre; 15% space around body and tool. Responsive: preserve the tool contacting the water and enough pool context. Previous fallback: text-only maintenance section. **Prompt:** Candid natural-daylight architectural photograph of a pool technician viewed from behind using a practical pool-cleaning tool in a calm Gulf courtyard, credible safe equipment and unbranded plain workwear, face not identifiable, soft limestone surroundings, no logo, writing or implied Astral employee; generic scene.

**`service-wellness.webp`** — Services: Water Features and Wellness group; supplied asset integrated (see status below). Desktop 2000×1500 (4:3); mobile 1200×1500 (4:5). Focal point: quiet sauna/steam threshold slightly right of centre; preserve 15% clear margins. Responsive: retain doorway and materials when cropped vertically. Previous fallback: text-only Wellness description. **Prompt:** Editorial architectural photograph of a calm contemporary sauna and steam-room threshold, credible warm timber and pale limestone, soft diffused natural daylight, subtle Gulf craftsmanship, no people, logos, signage or exaggerated spa effects; illustrative generic setting.

### P2 — Distinctive page introductions and company story

**`about-banner-new.webp`** — About: intro background; supplied asset integrated (see status below). Desktop 2400×1350 (16:9); mobile 1200×1500 (4:5). Focal point: limestone arch or shaded screen on right; left 45% pale and quiet for navy heading. Responsive: preserve the right-hand architectural detail and readable quiet area at narrow widths; supply a separate mobile crop if necessary. Fallback: `about-banner.webp`. **Prompt:** Wide architectural photograph of a welcoming contemporary Bahraini-inspired limestone entrance, shaded walkway and a subtle geometric screen on the right, gentle natural daylight, pale uncluttered left side, no people, text, branding or identifiable building; generic illustrative architecture.

**`about-story-architecture.webp`** — About: company story; supplied asset integrated (see status below). Desktop 2000×1600 (5:4); mobile 1600×1185 (approximately 1.35:1). Focal point: shaded courtyard or walkway at centre; leave 15% margin for the organic upper-left silhouette. Responsive: preserve main structure inside centre 70%; avoid repeating Home's view. Previous fallback: `arabian-courtyard.webp`, retained on Home. **Prompt:** Editorial architectural photograph of a shaded Bahraini-inspired limestone courtyard walkway, planted greenery and one understated geometric detail, a small restrained glimpse of water, soft natural daylight, welcoming and credible, a different viewpoint from a pool hero, no text or branding; generic scene.

**`home-about-architecture.webp`** — Home: About preview. Desktop 2000×1500 (4:3); mobile 1600×1200 (4:3). Focal point: architectural detail at centre-right; keep 20% edge clearance for curved silhouette. Responsive: protect architecture from the upper-left curve and centre crop. Fallback: `arabian-courtyard.webp`. **Prompt:** Natural-light architectural photograph of a contemporary Gulf courtyard with warm travertine, planted shade and a restrained pool edge, viewed from a low oblique angle distinct from the Home hero and About story, subtle handcrafted screen, no people, branding or identifiable project; generic scene.

**`services-banner-new.webp`** — Services: intro background; supplied asset integrated (see status below). Desktop 2400×1350 (16:9); mobile 1200×1500 (4:5). Focal point: pool edge with understated technical context on right; left 45% calm and pale for text. Responsive: keep focal pool edge on right at 320–768px; preserve readable negative space. Fallback: `services-banner.webp`. **Prompt:** Wide editorial photograph of an understated contemporary Gulf pool edge with a subtly visible service access detail, warm limestone and natural daylight, calm pale left half, credible construction without prominent or invented equipment, no text, logos or recognizable location; generic scene.

**`projects-banner-new.webp`** — Projects: intro background only; supplied asset integrated (see status below). Desktop 2400×1350 (16:9); mobile 1200×1500 (4:5). Focal point: architectural colonnade and calm water on right; left 45% quiet for heading. Responsive: retain the colonnade and readable pale left side. Fallback: `projects-banner.webp`. **Prompt:** Wide natural-light photograph of an anonymous contemporary Gulf coastal colonnade and quiet water, warm limestone and soft shade on the right, generous pale negative space on the left, no signage, logos or recognizable development; clearly generic illustrative atmosphere, never a named project.

**`products-banner-new.webp`** — Products: intro background only; supplied asset integrated (see status below). Desktop 2400×1350 (16:9); mobile 1200×1500 (4:5). Focal point: material textures beside a pool on right; left 45% quiet for heading. Responsive: preserve texture and water edge, avoiding a crop that suggests a specific item for sale. Fallback: `products-banner.webp`. **Prompt:** Wide editorial architectural still life of travertine, subtle water reflections and neutral poolside materials, airy pale left half and natural daylight, no distinct equipment, logos, labels, identifiable product or specifications; generic illustrative backdrop.

**`contact-architecture.webp`** — Contact: intro background; supplied asset integrated (see status below). Desktop 2400×1350 (16:9); mobile 1200×1500 (4:5). Focal point: welcoming shaded coastal walkway on right; left 45% pale for heading. Responsive: preserve walkway and clear text area at narrow widths. Fallback: `contact-banner.webp`. **Prompt:** Wide natural-light photograph of a welcoming shaded contemporary Gulf walkway opening towards calm sea, warm limestone and a restrained geometric screen, quiet pale left half, no people, signs, logos or recognizable building; generic illustrative architecture.

### P3 — Optional mobile hero companion

**`home-hero-mobile.webp`** — Home: mobile hero only. Desktop remains the supplied 1672×941 scene; mobile target 1200×1800 (2:3). Focal point: lower/right courtyard pool and architecture; top 45% pale quiet sky or wall for copy. Responsive: supply separately art-directed portrait imagery with safe centre crop at 320–700px; do not stretch or regenerate the supplied approved hero as a purported exact original. Current fallback: `home-courtyard-768.webp`, with 1200/1672 variants available through `srcSet`. **Prompt:** A coherent companion to the supplied sunny courtyard pool photograph, contemporary Gulf limestone, calm realistic aqua water, palm shade and restrained mashrabiya, portrait composition with quiet pale upper half and pool in lower portion, natural light and similar restrained colour, no text, logos or identifiable project; generic illustration.

## Services integration status

The unified Services page now groups the original information into pool construction, engineering and infrastructure, water features and wellness, and maintenance and support. The supplied illustrative images are integrated in those groups; service names, descriptions and technical, quality and maintenance content remain in place.

## Optimisation and layout-shift review

- Home hero already has width/height `1672×941`, `srcSet` at 768/1200/1672 and `fetchPriority="high"`; keep it eager and avoid preloading competing images. Use `<picture>` for an approved mobile art-directed variant when supplied.
- Use WebP derivatives (or AVIF with WebP fallback when quality and browser support are verified), responsive widths based on rendered sizes, `sizes`, explicit intrinsic `width` and `height`, and lazy loading for below-fold imagery. Preserve uncropped masters and source photographs; choose compression by visual review, not by a fixed quality number. The five interior page banners now use prioritised responsive image elements with intrinsic dimensions; their containers reserve height with CSS.
- Current Home About and engineering images are sized by CSS wrappers with explicit heights; About story, service image, project tiles and product tiles use CSS aspect ratios or fixed responsive sizing. The Home hero has HTML dimensions. **The logo, project and product `<img>` elements currently lack explicit HTML width/height attributes; the newly integrated story and service images have intrinsic dimensions.** Their wrappers mitigate shifts in most cases, but intrinsic dimensions should be added from the actual files as part of approved integration; verify the header logo and responsive service image especially. Do not invent dimensions or apply one ratio to mixed source images.
- Project sign tiles intentionally crop their photos with CSS; the original source photos remain in the repository. Keep those original photos unchanged and verify crop and readable labels at mobile sizes. Product thumbnails use `object-fit: contain` in a 1.2:1 frame; preserve whole products and avoid implying generated items are available stock.
- Check actual load order and layout shifts with browser performance tooling at 320/390/768/1024/1440 px, include reduced-motion behaviour, and review `alt` text: decorative brand scenes can use empty alt; content-bearing generic scenes should be identified as illustrative; real project photos retain specific accurate alt. Performance and CLS targets require measurement after assets are supplied.

## Asset 02 integration status

The user-supplied `Pool Treatment Mechanical Room.png` (1448×1086) is integrated as generic illustrative imagery on Home engineering and Services expertise. `src/assets/service-engineering-plumbing.webp` (1448×1086) and `service-engineering-plumbing-720.webp` (720×540) are responsive derivatives of the same supplied image. Both placements use descriptive illustrative alt text and lazy loading. The former `engineering-illustration.webp` remains retained in the repository. **Technical plausibility review is required before final production approval:** no engineering professional has verified the depicted equipment or pipework.

## Asset 03 integration status

The supplied `Sunlit Mediterranean Courtyard Water Feature.png` (1448×1086) remains unchanged in its source location. Responsive 1448×1086 and 720×540 WebP derivatives are integrated on Services as generic illustrative imagery; the original Water Features and jacuzzi wording is retained. The earlier `arabian-water-feature.webp` remains in the repository; the pool-construction section now uses its supplied replacement.

## Pool-construction asset integration

The supplied `Modern Courtyard Pool Under Construction.png` (1448×1086) remains unchanged at its source location. Responsive `service-pool-construction.webp` (1448×1086) and `service-pool-construction-720.webp` (720×540) now replace the water-feature fallback in the Services pool-construction section. This is generic illustrative imagery, not evidence of an Astral project.

## Asset 04 integration status

The supplied `Luxury Villa Pool Water Testing.png` (1448×1086) remains unchanged at its source location. Responsive `service-maintenance.webp` (1448×1086) and `service-maintenance-720.webp` (720×540) are integrated on Services. The image is generic illustrative photography and does not depict a verified Astral employee or project.

## Asset 05 integration status

The supplied `Luxurious Sauna and Jacuzzi Spa Retreat.png` (1448×1086) remains unchanged at its source location. Responsive `service-wellness.webp` (1448×1086) and `service-wellness-720.webp` (720×540) are integrated beside the water-feature image on Services. Both are generic illustrative scenes, not verified Astral installations.

## Asset 06 integration status

The supplied `Golden-Hour Arabian Luxury Villa.png` (1672×941) remains unchanged at its source location. Responsive `about-banner-new.webp` (1672×941), `about-banner-new-1200.webp` (1200×675), and `about-banner-new-768.webp` (768×432) are integrated in the About intro. This decorative image is a generic architectural illustration, not Astral’s office or project. The existing `about-banner.webp` remains in the repository.

## Asset 07 integration status

The supplied `Sunlit Arabic Courtyard with Lanterns and Fountains.png` (1536×1024) remains unchanged at its source location. Responsive `about-story-architecture.webp` (1536×1024) and `about-story-architecture-768.webp` (768×512) are integrated in the About company story. The generic illustrative scene is not Astral premises or a completed project; `arabian-courtyard.webp` remains on Home.

## Asset 09 integration status

The supplied `Modern Resort Poolside Retreat.png` (1672×941) remains unchanged at its source location. Responsive `services-banner-new.webp` (1672×941), `services-banner-new-1200.webp` (1200×675), and `services-banner-new-768.webp` (768×432) are integrated in the Services intro. The decorative image is generic illustration, not an Astral project. The original `services-banner.webp` remains in the repository.

## Asset 10 integration status

The supplied `Golden Waterfront Villa at Sunset.png` (1672×941) remains unchanged at its source location. Responsive `projects-banner-new.webp` (1672×941), `projects-banner-new-1200.webp` (1200×675), and `projects-banner-new-768.webp` (768×432) are integrated in the Projects intro. The banner is generic illustrative imagery and does not represent a named Astral project. Original project photographs and the former `projects-banner.webp` remain in the repository.

## Asset 11 integration status

The supplied `Luxury Poolside Materials Display.png` (1672×941) remains unchanged at its source location. Responsive `products-banner-new.webp` (1672×941), `products-banner-new-1200.webp` (1200×675), and `products-banner-new-768.webp` (768×432) are integrated in the Products intro. The banner is generic illustrative imagery; its depicted equipment is not represented as Astral stock. Existing catalogue images and the former `products-banner.webp` remain in the repository.

## Asset 12 integration status

The supplied `Bahrain Waterfront Promenade in Bloom.png` (1671×941) remains unchanged at its source location. Responsive `contact-architecture.webp` (1671×941), `contact-architecture-1200.webp` (1200×676), and `contact-architecture-768.webp` (768×432) are integrated in the Contact intro. The decorative scene is generic illustrative imagery, not Astral’s office location or a verified project. The former `contact-banner.webp` remains in the repository.

## Preview readiness and remaining fallbacks

The Home About preview intentionally retains `arabian-courtyard.webp`; replacement was skipped by the user. The Home hero uses the supplied landscape source at all widths; a separate portrait art-directed variant remains optional and was not supplied. Contact uses the supplied waterfront promenade after the user confirmed it was acceptable in place of the requested handshake image. No other generic fallback remains in active interior page banners or the four Services sections. All supplied images are integrated for visual review; this does not imply final production approval. Engineering imagery still requires technical plausibility review.

## Phase 6 decisions

The generated handshake photograph was rejected. The supplied waterfront promenade remains the Contact banner. The Home About preview replacement was skipped; `arabian-courtyard.webp` remains in use there. The engineering illustration remains provisional pending qualified technical plausibility review. Authentic project and product photographs remain unchanged.

## Phase 9 verification

Source inspection on 30 November confirms `arabian-courtyard.webp` remains the Home About image and `contact-architecture.webp` remains the Contact banner; the rejected handshake image is not used in the active page. The engineering plant-room illustration remains provisional pending qualified technical review. Existing authentic project and product photography must remain intact.
