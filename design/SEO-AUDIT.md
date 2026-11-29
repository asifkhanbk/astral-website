# Phase 8 SEO audit

On 29 November 2026 the apex hostname returned HTTP 308 to `https://www.astralpoolsbahrain.com/`; the `www` hostname returned HTTP 200. Canonical URLs, sitemap, social metadata and structured-data identifiers are aligned with that destination. Prerendered routes have distinct descriptions. Preview noindex is generated only when `VERCEL_ENV=preview`; validate that environment setting and resulting markup on Vercel before release. Local Vite preview falls back to the homepage for extensionless paths, so it is not sufficient evidence of Vercel's production routing or unknown-route 404 behaviour.

Before production: confirm that preview pages emit noindex, that production pages remain indexable, that all six deployed URLs serve their own prerendered metadata, and that unknown URLs return 404. Validate JSON-LD with a structured-data validator; valid markup does not guarantee rich results.

## Local listing checklist

- Verify business name, address, telephone and website in Google Business Profile against company records; do not add unverified hours, photos or claims.
- Verify the canonical `www` property and submit the sitemap in Google Search Console after launch; inspect indexing and coverage.
- Confirm administrative ownership and permissions before making external listing changes.
