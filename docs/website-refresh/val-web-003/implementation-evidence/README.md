# VAL-WEB-003 implementation evidence

Candidate application commit: **1799db811e117a344cafc981501ff0e9d1b4a727**. Final review uses the protected-preview captures, not preliminary local pictures. [Handover](../IMPLEMENTATION-HANDOVER.md).

| Evidence | What it establishes |
|---|---|
| [Build](checks/build.txt), [lint](checks/lint.txt), [typecheck](checks/typecheck.txt), [tests](checks/tests.txt) | Successful commands; typecheck is silent on success. All 29 tests passed with the local production build running, none skipped |
| [Dependency audit](checks/security-audit.json) | 0 critical, 10 high, 7 moderate; existing noncritical backlog, no dependency changes |
| [Preview browser results](preview/qa.json) | 16 routes, 34 layouts, metadata/content preservation, isolated form matrix, no-delivery API checks, mobile navigation, analytics isolation and OG response |
| [Analytics](analytics.json) | Current source executed under intercepted production origin with real Google tag; every collection request intercepted; six module events, privacy, page-view ownership and lead deduplication |
| [Performance and regression](performance-regression.json) | Matched production/preview lab measurements and homepage pixel comparison; pre-existing accessibility findings |
| [Deployment record](deployment-record.json) | Sanitised candidate/production identity, protection status and verification time; no access credentials |
| [Final wording](preview/final-wording.txt) | Exact visible Shunter main content extracted from protected preview |
| [Before capture index](../SCREENSHOTS-AND-IMAGERY.md) | Unchanged-production planning baseline and original image inventory |
| [Desktop after](preview/shunter-full-1440.png), [tablet after](preview/shunter-full-768.png), [mobile after](preview/shunter-full-390.png), [narrow mobile](preview/shunter-full-320.png) | Complete candidate page captures |
| [Desktop modules](preview/shunter-modules-1440.png), [mobile modules](preview/shunter-modules-390.png) | Exact six-module presentation |
| [Mobile product detail](preview/shunter-image-390.png) | Native-scale crop, historical synthetic-data caption and full-image access |

## Reproduction and limits

Archived JavaScript harnesses use `.cjs.txt` so evidence is not treated as application source by lint. Copy to a temporary `.cjs` file inside the website workspace when rerunning. Run from the repository root with Node, Chrome, Playwright, axe-core, sharp and TypeScript available. `PLAYWRIGHT_MODULE` may point to an already installed Playwright package; no Shunter application source is read or changed.

`implementation-qa.cjs.txt` expects the baseline relative to `.validation/val-web-003`, as originally executed. Pass the exact protected-preview origin as its first argument. For remote scripts, obtain the short-lived `VERCEL_OIDC_TOKEN` through the existing Vercel CLI `env run` authorisation; the scripts send it only to the exact preview origin and never persist it. Do not disable protection. No bypass token is included here.

Browser form success/failure paths are mocked. Separate HTTP requests exercise actual validation, honeypot rejection and the preview no-delivery guard. No successful preview provider/inbox delivery or live GA reporting is claimed. The production-origin analytics test uses intercepted candidate HTML and requests; it is not a production deployment. All analytics collection is blocked or intercepted. Performance is a small lab sample, not field Core Web Vitals or an INP assessment.

The preliminary local captures include an image captured before lazy decode and earlier arrow rendering. Corrected local detail captures and the final protected-preview captures show the final candidate; use preview screenshots for acceptance. Whole-site accessibility conformance is not claimed: unrelated existing contrast issues remain recorded in the handover.
