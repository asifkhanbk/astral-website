# Phase 8 accessibility audit

Phase 6 browser-based axe scans reported no violations with contrast enabled, but axe could not resolve text contrast on several photographic and layered backgrounds. Actual 200% browser zoom, human contrast review and VoiceOver interpretation remain open; accessibility-tree inspection is not a substitute for a screen reader. Repeat axe and keyboard tests against the final build before release. Reduced-motion rules remain in place. No WCAG 2.2 AA conformance claim is made.

Final production build: axe-core scanned all six routes at 320px with contrast enabled and reported zero violations; its contrast rule requires manual review for 64 Home, 41 About, 25 Services, 31 Projects, 25 Products and 29 Contact nodes. All six documents had 320px scroll width at 320px viewport. With reduced motion emulated, the preference matched and scrolling computed to `auto`. These are automated checks, not evidence of screen-reader or WCAG conformance. Keyboard behaviour was checked in Phase 7; it has not been rechecked after these asset and metadata changes.

## Security-remediation regression

Axe on the local six-route build at 390px again reported no violations, with unresolved contrast nodes. Selector-based grouping (indicative, not a manual contrast pass): Home 4 intro/hero, 17 footer and 43 other; About 1, 17 and 23; Services 1, 17 and 7; Projects 1, 17 and 13; Products 1, 17 and 7; Contact 3, 11 and 15. The groups include decorative or non-text nodes and elements over layered backgrounds. Human sampling and an actual screen-reader check remain required. The 320px, reduced-motion and keyboard checks should be rerun after the dependency changes before release.

Desktop (1440px) and mobile (390px) keyboard traversal was repeated locally after dependency remediation. All tested tab stops had outline styles; the skip link was first, and mobile menu Enter/Escape returned focus to the toggle on all six pages. At 320px all six pages fit without horizontal overflow and reduced-motion emulation set scrolling to auto. These checks do not replace real VoiceOver, photographic contrast sampling, or actual browser 200% zoom.
