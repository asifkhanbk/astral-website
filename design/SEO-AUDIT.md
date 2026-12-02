# Phase 8 SEO audit

On 29 November 2026 the apex hostname returned HTTP 308 to `https://www.astralpoolsbahrain.com/`; the `www` hostname returned HTTP 200. Canonical URLs, sitemap, social metadata and structured-data identifiers are aligned with that destination. Prerendered routes have distinct descriptions. Preview noindex is generated only when `VERCEL_ENV=preview`; validate that environment setting and resulting markup on Vercel before release. Local Vite preview falls back to the homepage for extensionless paths, so it is not sufficient evidence of Vercel's production routing or unknown-route 404 behaviour.

Before production: confirm that preview pages emit noindex, that production pages remain indexable, that all six deployed URLs serve their own prerendered metadata, and that unknown URLs return 404. Validate JSON-LD with a structured-data validator; valid markup does not guarantee rich results.

## Local listing checklist

- Verify business name, address, telephone and website in Google Business Profile against company records; do not add unverified hours, photos or claims.
- Verify the canonical `www` property and submit the sitemap in Google Search Console after launch; inspect indexing and coverage.
- Confirm administrative ownership and permissions before making external listing changes.

## Security-remediation regression

The duplicate `public/sitemap.xml` was removed; `scripts/prerender.js` generates the six sitemap entries from the same route list used for rendering. The business's service names now appear as `Offer` objects whose `itemOffered` is a Schema.org `Service`, rather than a `serviceType` property directly on LocalBusiness. All six built documents parse and have nine service offers and matching production canonicals. Independent Schema.org validation, live logo/social URL verification, deployed metadata, redirects and HTTP status checks remain outstanding.

On 29 November 2026, HTTP HEAD to the current production `www` host returned 200 for `/favicon.png` (`image/png`, 15,660 bytes) and `/og-image.webp` (`image/webp`, 240,440 bytes). This does not verify the protected preview deployment.

The local static production server returned HTTP 200 for `/`, `/about/`, `/services/`, `/projects/`, `/products/` and `/contact/`, and 404 for an unknown path. These results do not verify Vercel `cleanUrls`, redirects or preview response headers.

## Phase 9 follow-up

All six locally built routes have production canonical and matching Open Graph URLs, descriptions, parseable JSON-LD and `index, follow`; the generated sitemap has six entries. This does not establish deployed preview noindex or production behavior. Those checks, redirects and an independent structured-data validation remain pending.
