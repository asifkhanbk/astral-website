# Phase 9 final QA — 30 November 2026

Release candidate examined: `76b8e38f814bbf6d093e2192973d933306cb2f95` on `revamp`; the remote branch matched. Existing untracked design/audit materials were left untouched. GitHub's commit status reported Vercel deployment success for this SHA on 29 November; this establishes a successful deployment event, not which deployment the preview alias currently serves. No production deployment, merge or design changes were made.

## Status and evidence

| Requirement | Status | Evidence / remaining action |
|---|---|---|
| Clean install, tests and build | Passed | `npm ci --include=dev`; 12 test files / 51 tests; production build prerendered six routes. |
| Dependency security | Passed | Full and production-only `npm audit` reported zero vulnerabilities on 30 November. `npm outdated` showed newer releases; none installed. |
| Local routes and visual widths | Passed (automated scope) | Headless Chromium requested all six static routes at 320, 390, 430, 768, 1024, 1440 and 1920px: 42 responses HTTP 200 and no horizontal overflow or JS page exceptions. This is not a comprehensive human visual inspection. Desktop and mobile full-page screenshots captured. Local static 404 verified in Phase 8. |
| Images | Requires manual verification | All product images loaded on a quiet retest at 1024px. A concurrent run reported two undecoded lazy images; the quiet retest found none. Inspect screenshots and actual network on deployment. |
| Local keyboard / mobile menu | Passed (automated scope) | Chromium traversal at 390 and 1440px: skip link first, recorded tab stops had CSS outlines; mobile Enter opened menu, Escape closed it and restored toggle focus. Appearance, focus order and interaction quality still need human review. |
| Contrast | Requires manual verification | Axe at 390px, contrast enabled, returned zero violations on each route but 64/41/25/31/25/29 Home/About/Services/Projects/Products/Contact nodes were inconclusive; layered/photo backgrounds remain unverified. Group and sample actual foreground against worst rendered background with a contrast analyser. |
| Zoom, text spacing, screen reader | Requires manual verification | Actual browser 200% zoom, WCAG text spacing and VoiceOver were not performed. At 320px automated viewport check found no horizontal overflow. Accessibility tree is not screen-reader evidence. |
| Reduced motion | Passed (partial) | All 42 Chromium viewport runs emulated reduce; Phase 8 checked computed `scroll-behavior: auto`. Human review of all transitions remains pending. |
| Browser engines | Requires manual verification | Chromium headless tested. Playwright Firefox and WebKit executables unavailable. Actual Safari and physical devices not tested. |
| Content | Requires project owner approval | Source has 15 project entries and nine illustrated product categories; Home About uses `arabian-courtyard.webp`, Contact uses `contact-architecture.webp`, rejected handshake is not active. Engineering image remains provisional pending qualified technical approval. Verify company facts, all services and accessories against approved records. |
| Local SEO | Passed (partial) | Build generates six prerendered routes, canonical URLs and sitemap from shared route list; previous Phase 8 local structured-data and preview/production build checks passed. Independent structured-data validation remains pending. |
| Deployed routes, redirects, headers, SEO, CSP and Analytics | Blocked by environment | Preview access was rejected by the browser security policy; no workaround or bypass attempted. GitHub success status is not HTTP, hydration, indexing or CSP evidence. Owner should use an authorised browser and DevTools, inspect all six pages, redirects/404, console/network, response headers and HTML, sitemap and robots; confirm preview `noindex` and production `index`. CSP must remain report-only until verified. |
| Performance | Requires manual verification | Phase 8 medians are in PERFORMANCE-BASELINE.md. Two Phase 9 local mobile Home samples measured score 82, LCP 5.0s, CLS 0.001, TBT 0ms; one overlapped browser activity, one followed it. Both used a plain static server with a local Analytics 404, whereas the earlier baseline used a CSP-enabled local server. This is not a controlled like-for-like comparison or field data. Repeat on quiet comparable environments and investigate if reproducible. Final bundle 70.45 kB JS gzip, 10.36 kB CSS gzip. |
| Full functional regression and physical-device testing | Requires manual verification | Automated route and limited keyboard coverage do not establish all links, back/forward, external actions, refresh and actual device behavior. |
| Production release | Requires project owner approval | Outstanding deployed verification, contrast, manual accessibility, performance comparison, browser coverage, engineering plausibility and content sign-off preclude a GO recommendation. |

## Owner testing instructions

1. Sign in to Vercel normally; inspect the preview deployment details and confirm its SHA and Ready state. On each route refresh and inspect Network status and HTML metadata; check a nonexistent path and configured legacy redirects. Inspect actual response headers and console CSP reports, hydration, fonts, images and Analytics. Do not disable deployment protection.
2. At 200% browser zoom on desktop, use keyboard only across all pages. Verify skip link, navigation, visible focus, mobile menu, Escape and restored focus; inspect 320 CSS pixel reflow and text spacing. Use a contrast analyser on the least favourable parts of photo-backed text and interface states.
3. In macOS VoiceOver, turn VoiceOver on with Command-F5, open About, navigate headings and lists, and verify Executive Management, department relationships, the Projects chain and Office Administration roles. Check decorative lines are not announced. Record OS, browser and result; accessibility-tree inspection is not a substitute.
4. Ask an Astral engineer to review the illustrative plant-room equipment and pipework; retain provisional status until approved. Obtain owner verification of company facts and photography.

Recommendation: **NO-GO** pending the mandatory checks above. Laboratory measurements are not field Core Web Vitals.

## Targeted blocker follow-up

The prior performance row is superseded by a comparable three-run measurement: Lighthouse 13.6.0, same CSP-enabled server, build and DevTools throttling as Phase 8 produced 2.555, 2.539 and 2.534 seconds (median 2.539 seconds), matching Phase 8's 2.54-second median. The two 5.0-second Phase 9 runs used Lighthouse simulated throttling and a different server. See PERFORMANCE-BASELINE.md for the LCP element, timing breakdown and remaining field-data limitation.

Local Playwright WebKit ran all six routes at 390px and 1440px: HTTP 200, no horizontal overflow, decoded images, no JS exceptions, working navigation to Contact, correct telephone/email hrefs, and mobile menu Enter/Escape with focus restoration. All six headings remained visible under normal and reduced motion, and reduced motion computed `scroll-behavior: auto`. Local 404s corresponded to unavailable Vercel Analytics; WebKit also warned about report-only CSP lacking a reporting endpoint. WebKit automation is not actual Safari or physical-device testing. Firefox Playwright was installed temporarily but could not launch: it repeatedly reported it could not find its profile directory, including with an explicit persistent profile. Firefox compatibility remains blocked by the environment.

The updated manual contrast groups and checklist are in ACCESSIBILITY-AUDIT.md. The owner-run HTTPS verifier and protected-access instructions are in SECURITY-AUDIT.md. No protected preview request was made by this agent. Actual deployed HTTP, headers, indexing, CSP/Analytics, Safari/Firefox, manual contrast, actual zoom, text spacing, VoiceOver, physical devices and engineering approval remain open. Recommendation remains NO-GO.

## 3 December 2026: local Safari smoke check

Opened all six prerendered local routes in desktop Safari. Each displayed the appropriate page title and introductory content. The About accessibility tree exposed the company-structure description and roles in source order; this is not VoiceOver testing. This was an introductory smoke check, not full Safari compatibility, mobile, zoom, keyboard, contrast, or deployed-preview verification. The protected preview was not accessed. Astral subsequently confirmed the plant-room image and company and project facts. Other release checks remain open; recommendation remains NO-GO.
