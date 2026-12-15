# Homepage performance comparison

14 December 2026. Five fresh Chrome contexts per viewport and site, paired sequentially baseline/candidate on the same machine. Production baseline cec51d9; protected preview candidate 62970ff. Viewports: desktop 1440×1000, mobile 390×844, DPR 1. Mobile uses 4× CPU slowdown, 100 ms latency, 200,000 bytes/s download (1.6 Mbps), 93,750 bytes/s upload. Desktop is unthrottled. Browser cache is disabled, but CDN caches and route-prefetch timing can vary. All third-party requests are blocked for both sites; no GA test hit is transmitted. These are synthetic lab measurements, not field Core Web Vitals, Lighthouse scores or INP evidence.

| View / version | Median LCP | LCP range | Maximum observed CLS | Median TTFB |
|---|---|---|---|---|
| 1440px baseline | 0.82 s | 0.72 s–1.21 s | 0 | 279 ms |
| 1440px candidate | 0.95 s | 0.71 s–1.34 s | 0 | 238 ms |
| 390px baseline | 2.43 s | 2.11 s–3.10 s | 0 | 266 ms |
| 390px candidate | 2.79 s | 2.51 s–2.95 s | 0 | 270 ms |

The candidate adds an industrial hero photograph where the baseline's largest visible content was text. On mobile the photograph becomes the LCP element; that changes the metric's content as well as its timing. The optimised 640px response was about 88 KB at DPR 1. The original web asset is 305,552 bytes; Next Image serves responsive derivatives. Genuine product/founder images below the hero are lazy-loaded. Desktop initial resource transfers in screenshot sampling rose from about 1.04 MB to 1.13 MB, including route prefetches; mobile totals vary with prefetch/lazy-load timing and are not a reliable total-page-size comparison.

Initial diagnostics found repeatable desktop CLS 0.158 caused by the hero figure using shrink-to-fit width before its image decoded. Explicit width:100% now reserves its final width. All five final desktop and five final mobile samples have CLS 0; three additional screenshot samples per viewport also have CLS 0. See performance-before-sizing-fix.json for the retained attribution and performance-paired.json for the final samples.

The remaining loading-time difference is an explicit imagery tradeoff for owner review. There is no claim of a mobile speed improvement. The commercial text and CTAs precede the image on mobile and remain immediately visible. Field LCP/INP monitoring remains in VAL-016; no broader performance or dependency project was started.

Evidence: [paired samples](evidence/performance-paired.json), [initial diagnosis](evidence/performance-before-sizing-fix.json), [baseline capture](evidence/before-capture.json), [candidate capture](evidence/after-capture.json).


## Production verification — 15 December 2026

Exact released 3b42373, https://valeron.com.au. Three fresh contexts at each size, same Chrome/viewport/DPR and mobile 4× CPU/100ms/1.6Mbps method as above, browser cache disabled and third parties blocked. Other browser suites completed before this sampling. Desktop LCP samples: 0.988, 0.784, 0.648s (median **0.784s**). Mobile: 2.860, 2.600, 2.828s (median **2.828s**). CLS **0** throughout; no errors or overflow. Results are consistent with the accepted candidate and reveal no material performance regression. The accepted imagery tradeoff remains; these are not field CWV or INP measurements. [Raw capture](release-evidence/production-capture.json), [eight hero samples across four sizes](release-evidence/production-hero/results.json).
