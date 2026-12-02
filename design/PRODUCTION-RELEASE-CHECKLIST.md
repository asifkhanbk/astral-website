# Production release checklist

Candidate: `76b8e38f814bbf6d093e2192973d933306cb2f95`; status: **NO-GO pending checks and owner approval**. See FINAL-QA-REPORT.md for evidence.

- [x] Passed: revamp remote matches candidate; 51 tests pass, six routes prerender; full and production-only npm audits show zero vulnerabilities.
- [x] Passed (automated scope): Chromium 42 page/viewport runs show no horizontal overflow; keyboard and mobile Escape checks; axe detects no violations but leaves contrast unresolved.
- [ ] Blocked by environment: authorised preview HTTP routes, 404, redirects, headers, caching/content types, deployed CSP/Analytics, direct navigation, refresh, production versus preview indexing and sitemap.
- [ ] Requires manual verification: photographic/layered contrast, actual 200% browser zoom, text spacing, VoiceOver hierarchy, visual review of 12 screenshots and complete functionality.
- [ ] Requires manual verification: actual Safari, Firefox, WebKit, mobile devices and repeat comparable performance testing; confirm all contact links and content with owner.
- [ ] Requires project owner approval: engineer's review of the provisional plant-room illustration, approved business facts and release candidate.
- [ ] Requires project owner approval: production deployment and any merge. Capture current production deployment and rollback target first.
- [ ] Requires manual verification: after approved deployment, perform post-release route/metadata/security/Analytics smoke tests and monitor real-user metrics.

Do not enforce CSP or modify DNS, production environment variables or business listings as part of preparation.

Targeted follow-up: the comparable Home LCP median was 2.539 seconds and matches the Phase 8 2.54-second median; repeat field/deployed checks remain pending. Local WebKit automation passed the scoped route, menu and responsive checks; actual Safari and Firefox remain unverified. Use `scripts/verify-preview.sh` as described in SECURITY-AUDIT.md from an authorised environment. Engineering illustration remains provisional.

3 December 2026: all six local routes opened in desktop Safari at their introductions. Full Safari, Firefox, physical-device, manual accessibility and deployed-preview checks remain open. See FINAL-QA-REPORT.md.
