# Commercial refinement verification evidence

Application candidate: **f17c19ad3ecc8fdf47640f0bd33380eacae8419c**. Previous accepted-layout candidate: **1799db8**. [Current handover](../COMMERCIAL-REFINEMENT.md).

- `deployment.json`: sanitised candidate/preview identity and unchanged production/rollback reference.
- `checks/results.json` and `checks/build.txt`: successful build/lint/typecheck and 29-test run; no dependency changes; same-day security audit reused.
- `preview/qa.json`: 16 public routes, 34 layouts, Shunter metadata equality to prior candidate, no overflow, accessibility, keyboard/mobile navigation, isolated forms, actual no-delivery API checks and analytics isolation.
- `preview/final-wording.txt`: exact rendered visible copy plus all expandable FAQ answers; FAQ spacing is formatted for reading without changing words.
- `preview/supplement.json`: protection/indexing/redirect checks and section-capture coordinates.
- `preview/shunter-hero-and-image-*.png`: hero and immediately adjacent genuine product evidence at four widths.
- `preview/shunter-modules-*.png`, `preview/shunter-adoption-*.png`: clean section crops from whole-page captures, avoiding sticky-header obstruction.
- `analytics.json`: actual analytics source with real Google tag execution, every collection intercepted and synthetic enquiry success mocked. Six module events once; unsafe values rejected; single navigation page views and accepted-lead deduplication. No live reporting or delivery claim.
- `performance-regression.json`: matched previous/revised protected previews, three fresh-context runs per size; mobile 4x CPU, 100ms latency, 200000 bytes/s; homepage pixel comparison. Lab results are not field CWV/INP.

Archived `.cjs.txt` harnesses are documentation, excluded from application lint. To reproduce, copy them under `.validation/val-web-003-refinement/` with `.cjs` suffix and run from the website root with Chrome, Playwright, sharp, axe-core and TypeScript available. `PLAYWRIGHT_MODULE` may refer to an existing installation; no product application is changed. Use existing Vercel CLI `env run` for protected-preview access; tokens are read only from process environment and sent only to the exact allowlisted preview origins. No secret is stored here. Local analytics expects the candidate's production build on port 3104. All browser collection is blocked/intercepted; no emails are delivered.

The previous implementation's screenshots and results remain unchanged under `../implementation-evidence/`. Unrelated existing About/solution-page contrast findings are recorded, not silently treated as a whole-site accessibility pass. Final preview evidence/register changes are a separate documentation follow-up to the exact deployed application candidate.
