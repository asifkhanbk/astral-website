# Phase 8 performance baseline

Baseline: commit `6a0e0b3488bd433879b575a4968033e417942745`, served from prerendered static output on localhost. Lighthouse 13.6.0 and local headless Chrome; default simulated mobile and Lighthouse desktop presets. These are lab measurements, not field Core Web Vitals. TBT is not INP.

| Route / profile | Performance | LCP | CLS | FCP | TBT | Speed index | Requests | Image transfer | Fonts |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| about-desktop | 99 | 0.9 s | 0.003 | 0.3 s | 0 ms | 0.3 s | 13 | 350 KiB | 2 |
| about-mobile | 96 | 2.4 s | 0.001 | 2.2 s | 0 ms | 2.3 s | 13 | 175 KiB | 2 |
| contact-desktop | 99 | 0.8 s | 0.001 | 0.3 s | 0 ms | 0.3 s | 12 | 226 KiB | 2 |
| contact-mobile | 96 | 2.2 s | 0.001 | 2.2 s | 0 ms | 2.3 s | 12 | 75 KiB | 2 |
| home-desktop | 97 | 1.3 s | 0.001 | 0.3 s | 0 ms | 0.3 s | 21 | 1186 KiB | 2 |
| home-mobile | 95 | 2.5 s | 0.001 | 2.2 s | 0 ms | 2.3 s | 17 | 711 KiB | 2 |
| products-desktop | 99 | 0.8 s | 0.001 | 0.3 s | 0 ms | 0.3 s | 21 | 281 KiB | 2 |
| products-mobile | 96 | 2.2 s | 0.001 | 2.2 s | 0 ms | 2.3 s | 21 | 176 KiB | 2 |
| projects-desktop | 96 | 1.3 s | 0.001 | 0.3 s | 0 ms | 0.3 s | 27 | 1645 KiB | 2 |
| projects-mobile | 96 | 2.2 s | 0.001 | 2.2 s | 0 ms | 2.6 s | 22 | 1162 KiB | 2 |
| services-desktop | 98 | 1.1 s | 0.001 | 0.3 s | 0 ms | 0.3 s | 17 | 841 KiB | 2 |
| services-mobile | 95 | 2.3 s | 0 | 2.2 s | 0 ms | 3.1 s | 16 | 392 KiB | 2 |

Baseline bundles: JavaScript 228.32 kB (70.60 kB gzip); CSS 53.29 kB (10.36 kB gzip). DM Sans and Manrope use local WOFF2, variable weight ranges, and `font-display: swap`.

Only 12 single-run reports are present; medians and repeat measurements are not yet available. Runtime trace and controlled after-change measurements remain outstanding.

## Single-run after comparison

After build uses the same local server class and Lighthouse presets. One run per configuration: not a median. Runs were made before the final intrinsic-dimension and structured-address corrections; repeat measurements on the final build are required.

| Route / profile | Performance before → after | LCP before → after | CLS before → after | FCP after | TBT after | Speed index after |
|---|---:|---:|---:|---:|---:|---:|
| about-desktop | 99 → 99 | 0.9 s → 0.9 s | 0.003 → 0.003 | 0.3 s | 0 ms | 0.3 s |
| about-mobile | 96 → 96 | 2.4 s → 2.4 s | 0.001 → 0.001 | 2.2 s | 0 ms | 2.3 s |
| contact-desktop | 99 → 99 | 0.8 s → 0.8 s | 0.001 → 0.001 | 0.3 s | 0 ms | 0.3 s |
| contact-mobile | 96 → 96 | 2.2 s → 2.2 s | 0.001 → 0.001 | 2.2 s | 0 ms | 2.3 s |
| home-desktop | 97 → 96 | 1.3 s → 1.4 s | 0.001 → 0.001 | 0.3 s | 0 ms | 0.3 s |
| home-mobile | 95 → 95 | 2.5 s → 2.5 s | 0.001 → 0.001 | 2.2 s | 0 ms | 2.4 s |
| products-desktop | 99 → 99 | 0.8 s → 0.8 s | 0.001 → 0.001 | 0.3 s | 0 ms | 0.3 s |
| products-mobile | 96 → 97 | 2.2 s → 2.2 s | 0.001 → 0.001 | 2.2 s | 0 ms | 2.3 s |
| projects-desktop | 96 → 96 | 1.3 s → 1.3 s | 0.001 → 0.001 | 0.3 s | 0 ms | 0.3 s |
| projects-mobile | 96 → 96 | 2.2 s → 2.2 s | 0.001 → 0.001 | 2.2 s | 0 ms | 2.6 s |
| services-desktop | 98 → 98 | 1.1 s → 1.1 s | 0.001 → 0.001 | 0.3 s | 0 ms | 0.3 s |
| services-mobile | 95 → 95 | 2.3 s → 2.3 s | 0 → 0 | 2.2 s | 0 ms | 3.2 s |
