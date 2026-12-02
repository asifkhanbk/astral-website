# Phase 8 readiness report

Baseline commit: `6a0e0b3488bd433879b575a4968033e417942745`. The visual design, original logo, authentic photographs, six routes and Phase 7 motion are retained. The engineering illustration remains provisional pending qualified technical plausibility review.

Five catalogue PNGs were converted to lossless WebP while keeping originals. Source files total 90,839 bytes and derivatives 69,106 bytes: 21,733 bytes saved (23.9%) before HTTP compression. Pixel comparison confirmed identical visible RGB and alpha values; fully transparent pixel RGB may differ. Production build after conversion: JavaScript 228.33 kB (70.60 kB gzip) and CSS 53.29 kB (10.36 kB gzip), versus 228.32 kB and 53.29 kB at baseline.

The production `www` canonical host was confirmed by the live apex 308 redirect. Page descriptions, social URLs, sitemap and organization identifier were aligned; preview builds set noindex when `VERCEL_ENV=preview`, and production builds retain indexability. JSON-LD parses successfully on all six built routes. Selected security headers are configured in Vercel.

The 50 existing tests and production build passed. Local simulated preview and production builds produced expected robots directives for all six routes. Vercel header execution, actual preview noindex, unknown-route HTTP status, CSP, security advisories, manual contrast and screen-reader checks remain release blockers until independently verified or remediated. The production domain was not deployed or changed.

Consult PERFORMANCE-BASELINE.md, ACCESSIBILITY-AUDIT.md, SEO-AUDIT.md and SECURITY-AUDIT.md for methods and limitations.

Axe-core on the final local production build reported no violations for all six routes with contrast enabled, but 25–64 nodes per page need manual contrast review. All six routes had no horizontal overflow at 320px under reduced-motion emulation. Lighthouse comparisons are single-run lab samples on the build before the final image-dimension and structured-address corrections; repeat final-build audits and medians remain necessary. The static test server returns 404 for the Vercel Analytics endpoint; analytics functionality must be assessed on Vercel.

## Security remediation follow-up

Full and production-only npm audits report zero vulnerabilities after compatible Vite, Vitest and transitive updates. Build tools are devDependencies, with `npm ci --include=dev` configured for Vercel and a successful clean local install. The source sitemap duplicate was removed, business services are represented as Service offers, and a locally tested CSP has been added in report-only mode. All six local static routes return 200 and an unknown path returns 404; Vercel-specific route, response header, preview indexing and Analytics behaviour remain unverified because access to the protected preview was blocked. No production DNS or domain settings changed.

Three-run Lighthouse medians and an interaction trace are recorded in PERFORMANCE-BASELINE.md. The mobile Home LCP median was 2.54 seconds, slightly over the 2.5-second target. Local testing overlapped some samples; repeat on a quiet environment before making performance claims. Manual photographic contrast, actual 200% zoom and VoiceOver remain open; engineering illustration approval remains outstanding.

## Phase 9 follow-up

See FINAL-QA-REPORT.md for current test, security, browser, accessibility, performance and deployment evidence. Protected-preview runtime checks, manual accessibility, comparable performance verification and engineering review remain open. No production deployment occurred.
