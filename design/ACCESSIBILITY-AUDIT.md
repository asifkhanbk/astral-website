# Phase 8 accessibility audit

Phase 6 browser-based axe scans reported no violations with contrast enabled, but axe could not resolve text contrast on several photographic and layered backgrounds. Actual 200% browser zoom, human contrast review and VoiceOver interpretation remain open; accessibility-tree inspection is not a substitute for a screen reader. Repeat axe and keyboard tests against the final build before release. Reduced-motion rules remain in place. No WCAG 2.2 AA conformance claim is made.

Final production build: axe-core scanned all six routes at 320px with contrast enabled and reported zero violations; its contrast rule requires manual review for 64 Home, 41 About, 25 Services, 31 Projects, 25 Products and 29 Contact nodes. All six documents had 320px scroll width at 320px viewport. With reduced motion emulated, the preference matched and scrolling computed to `auto`. These are automated checks, not evidence of screen-reader or WCAG conformance. Keyboard behaviour was checked in Phase 7; it has not been rechecked after these asset and metadata changes.

## Security-remediation regression

Axe on the local six-route build at 390px again reported no violations, with unresolved contrast nodes. Selector-based grouping (indicative, not a manual contrast pass): Home 4 intro/hero, 17 footer and 43 other; About 1, 17 and 23; Services 1, 17 and 7; Projects 1, 17 and 13; Products 1, 17 and 7; Contact 3, 11 and 15. The groups include decorative or non-text nodes and elements over layered backgrounds. Human sampling and an actual screen-reader check remain required. The 320px, reduced-motion and keyboard checks should be rerun after the dependency changes before release.

Desktop (1440px) and mobile (390px) keyboard traversal was repeated locally after dependency remediation. All tested tab stops had outline styles; the skip link was first, and mobile menu Enter/Escape returned focus to the toggle on all six pages. At 320px all six pages fit without horizontal overflow and reduced-motion emulation set scrolling to auto. These checks do not replace real VoiceOver, photographic contrast sampling, or actual browser 200% zoom.

## Phase 9 follow-up

On 30 November, axe at 390px with contrast enabled again found zero violations on all six routes, but 64/41/25/31/25/29 nodes respectively remained inconclusive. Desktop/mobile keyboard automation found skip link first, CSS outlines at recorded stops, and mobile menu Enter/Escape with focus restoration. At widths 320–1920px, automated checks found no horizontal overflow with reduced-motion emulated. Actual contrast over layered imagery, 200% browser zoom, text spacing, manual focus review and VoiceOver remain pending; do not infer WCAG conformance. See FINAL-QA-REPORT.md.

## Targeted manual-contrast groups and checklist

At 390px, the unresolved axe groups share these foregrounds and treatments (computed foreground values are not measured contrast ratios):

- Navy `#061F52` on transparent/photo or gradient layers: Home `.hero-content` eyebrow, `h1`, description and outline button; each interior `.page-intro` eyebrow, heading and description. Assess the least favourable image/gradient area beneath every glyph at desktop and mobile crop sizes.
- Navy `#061F52` and muted blue-grey `#365574` on pseudo-element/light sections: Home capabilities and clients, About `#company-structure`, Projects gallery and infrastructure captions, Contact `.contact-page` headings, text and address. The photo/pseudo-element treatments prevent axe from reliably identifying backgrounds; confirm actual rendered pixels rather than treating these as failures.
- Footer white `#fff`, pale blues `#d0dce9`, `#eaf1f8`, `#cbd9e7` and aqua `#8fd5ef` on the dark layered footer: invitation, address, navigation links, headings and footer legal text on all routes. Check yellow-button navy text and focus/hover states as well. The menu's icon-only `aria-hidden` span appears in the automated incomplete output and is not itself evidence of a text contrast failure.
- Contact actions use royal blue `#12358d` on yellow or transparent backgrounds. Check the call and email actions and directory links, including focus states.

Manual checks pending: (1) use a contrast analyser on actual rendered worst-case backgrounds; check text at WCAG AA thresholds and UI/focus indicators separately; (2) use actual browser 200% zoom, check every route and 320 CSS-pixel reflow without clipping or lost actions; (3) apply WCAG 1.4.12 text-spacing overrides and inspect for lost content or functionality; (4) turn on macOS VoiceOver with Command-F5, navigate the About company-structure heading and lists, and confirm Executive Management, departments, Projects reporting chain and Office Administration roles are understandable, with decorative lines silent; (5) use physical iOS and Android devices to check touch targets, scrolling, menu, images and telephone/email actions. Record device, browser, OS and findings. These remain manual, not passed.
