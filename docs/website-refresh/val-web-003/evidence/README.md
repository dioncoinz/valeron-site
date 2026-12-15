# VAL-WEB-003 evidence method

Read-only capture on **15 December 2026**, beginning 06:44:10 UTC / 14:44:10 AWST. Main crawl/layout evidence completed with navigation/performance continuation beginning 06:50:05 UTC. Additional redirects and solution-page samples began 06:53:26 UTC. Website source baseline: `eee74ad8ac3e81786be6cec1dc17d8b4f384fd71` (documentation successor to the unchanged production application at `3b423733e5931e36c57c394eec0ef249dab750ad`). No new deployment identity is inferred from an HTTP response; the recorded production identity remains the prior closed release.

## Contents

- [audit.json](audit.json): 16 rendered sitemap pages with exact metadata/headings/JSON-LD/links; 46 unique collected link records; Shunter layouts at four widths; axe findings; navigation/CTA destination; six lab performance runs; 12 local product-image files with dimensions/bytes/SHA-256.
- [supplement.json](supplement.json): HTTP/WWW/trailing-slash/legacy redirects, global social-image response, two additional single-run mobile solution-page samples.
- [robots.txt](robots.txt), [sitemap.xml](sitemap.xml): raw current public responses.
- PNGs: current homepage-of-product hero/full page, section captures and related solution mobile views. See the [screenshot index](../SCREENSHOTS-AND-IMAGERY.md).
- [audit.cjs.txt](audit.cjs.txt), [supplement.cjs.txt](supplement.cjs.txt): archived reproducible audit sources, stored as text to keep browser tooling out of application lint/typecheck scope. Use an already authorised Playwright runtime (`PLAYWRIGHT_MODULE` if needed), Chrome, sharp and axe-core; no dependency installation or application change was made for this review.
- [sha256.json](sha256.json): evidence-file integrity inventory, excluding itself and the final scope-check record.
- [scope-check.json](scope-check.json): final documentation-link and application-scope verification.

The archived main audit consolidates the corrected selectors and layout field names. The initial run retained successful crawl/screenshots but stopped at a selector expecting the mobile link name to be exactly “Metricz”; the real accessible name includes its numeric navigation suffix. The continuation used the existing `/metricz` href. A subsequent header-details selector was narrowed to avoid matching destination FAQs. These were audit-harness errors, not failed website links. Raw final JSON records the continuation and field normalisation. Final navigation reached Metricz, and the header menu remaining open is a separate observed website finding.

## Isolation and limits

Browser requests allowed only same-origin GET/HEAD traffic; third parties were blocked. No forms were submitted, no email sent, no live analytics settings changed, and no production reporting was used. Link/redirect checks made read-only HTTP requests. No Shunter runtime/database was tested or modified. Existing website product images were inspected; their presence does not verify current commercial capability.

Fresh browser contexts, cache disabled, DPR1. Shunter desktop viewport 1440×1000; mobile 390×844 with 4× CPU slowdown, 100ms latency and 200,000 bytes/s download. Three runs each; related solution pages one mobile run each. LCP and cumulative non-input layout shifts sampled after network idle plus 1.5 seconds. This is a controlled lab sample, not a field CWV/INP or real-user performance certificate. Images below the fold were scrolled into view for screenshot/load checks; performance runs used initial navigation. Transfer totals cover observed resource entries, not a guaranteed complete full-page download.

axe A/AA checks are automated observations, not complete manual accessibility certification. All 15 reported failing nodes per Shunter width belong to the color-contrast rule. JSON-LD parsing/type inspection is not an external schema/rich-result validator result. Crawlability and canonical checks do not prove Google indexing. Search Console totals are owner-reported; the original Library workbook was unavailable here. Product release evidence is outstanding as explicitly accepted for planning by the owner.

No new implementation test pass, dependency audit, GA reporting result, enquiry-delivery result or release approval is claimed by these evidence files.
