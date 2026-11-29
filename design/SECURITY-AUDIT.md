# Phase 8 security audit

The existing public endpoint redirects the apex host to `www` with HTTP 308 and returns HSTS `max-age=63072000`. The Vercel configuration adds `nosniff`, `strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, and a restrictive camera/microphone/geolocation Permissions Policy. The headers must still be verified on the deployed preview; the Vite preview server does not implement Vercel headers.

`npm audit` reported six affected packages (four high and two moderate); `npm audit --omit=dev` reported three high-severity packages. The latter includes build-tool dependencies classified as production because Vite is declared in dependencies. Exposure and safe nonbreaking upgrades need individual review before production. No forced upgrades were run.

A CSP has not been enforced: its treatment of Vercel Analytics, inline JSON-LD, and runtime resources requires a deployed report-only trial. Vercel Analytics is retained; no tracking or consent claims were added. Production and preview deployment separation and live header behaviour must be verified before release.
