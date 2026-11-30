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

## Security-remediation trace

A local mobile Chrome DevTools trace covers homepage load, scrolling across editorial image reveals, and opening and dismissing the mobile menu. The capture contains 20 `Layout` events (longest 21.1 ms) and 31 `Paint` events (longest 0.6 ms); these event durations do not establish field performance or isolate motion as the cause. The trace was captured while Lighthouse sampling was running, so samples that overlapped another browser process may be noisy and should be repeated in a quiet environment.

## Final three-run lab medians

Local headless Chrome, Lighthouse 13.6.0, simulated mobile and desktop presets, static server with report-only CSP. Each cell is the median of three runs; local browser verification overlapped part of the sampling, so rerun in a quiet environment for a stronger baseline. These are laboratory values, not field INP or other real-user metrics.

| Route | Device | Performance | LCP | CLS | FCP | TBT | Speed Index |
|---|---|---:|---:|---:|---:|---:|---:|
| home | desktop | 97 | 1.32 s | 0.001 | 0.29 s | 0 ms | 0.29 s |
| home | mobile | 95 | 2.54 s | 0.001 | 2.23 s | 0 ms | 2.36 s |
| about | desktop | 99 | 0.88 s | 0.003 | 0.28 s | 0 ms | 0.28 s |
| about | mobile | 96 | 2.38 s | 0.001 | 2.21 s | 0 ms | 2.33 s |
| services | desktop | 98 | 1.10 s | 0.001 | 0.28 s | 0 ms | 0.28 s |
| services | mobile | 95 | 2.31 s | 0.000 | 2.21 s | 0 ms | 3.16 s |
| projects | desktop | 96 | 1.39 s | 0.001 | 0.28 s | 0 ms | 0.28 s |
| projects | mobile | 96 | 2.22 s | 0.001 | 2.22 s | 0 ms | 2.62 s |
| products | desktop | 99 | 0.82 s | 0.001 | 0.28 s | 0 ms | 0.28 s |
| products | mobile | 96 | 2.19 s | 0.001 | 2.19 s | 0 ms | 2.33 s |
| contact | desktop | 99 | 0.84 s | 0.001 | 0.28 s | 0 ms | 0.28 s |
| contact | mobile | 96 | 2.22 s | 0.001 | 2.22 s | 0 ms | 2.28 s |

## Phase 9 follow-up

Two additional local mobile Home runs on 30 November returned Lighthouse performance 82, LCP 5.0 s, CLS 0.001 and TBT 0 ms. One overlapped browser scans; a subsequent run after the scans ended produced the same reported numbers. The plain static server produced a local Analytics 404, and earlier Phase 8 samples used a different CSP-enabled local server. These results are not a controlled like-for-like comparison and do not establish field performance. Repeat under matching quiet conditions, inspect traces and deployed behavior before deciding whether a regression exists. The current build reports 70.45 kB gzip JavaScript and 10.36 kB gzip CSS.

## Phase 9 targeted LCP reproduction

Three sequential cold-cache runs used the same committed production build, original `astral-csp-server.py` on port 4180, Lighthouse 13.6.0, headless Chrome 158, 412×823 at 1.75 DPR, mobile DevTools throttling and default storage reset as the Phase 8 reports. LCP values were 2.555, 2.539 and 2.534 seconds: median **2.539 seconds**, matching the Phase 8 2.54-second median. The previous Phase 9 5.0-second runs used Lighthouse's **simulate** throttling method and a plain server on port 4199; the results are not comparable. Throttling method is a confirmed configuration difference, not proof of how much each difference contributed.

In the median run, LCP was the homepage hero `section#home > img` using `home-courtyard-768-*.webp` (90,246 resource bytes / 90,890 transferred bytes); request priority was High. It is in the initial HTML, uses `fetchpriority=high`, is not lazy-loaded and uses `sizes=100vw` with responsive `srcset`. Breakdown: TTFB 563 ms, resource load delay 53 ms, resource load duration 1,906 ms, element render delay 17 ms. These are lab results, not field Core Web Vitals. No application optimisation was justified by this like-for-like result.
