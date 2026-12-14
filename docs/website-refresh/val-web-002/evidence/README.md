# Verification evidence

The source candidate and preview identity are in ../IMPLEMENTATION-REPORT.md. before-* is the retained production baseline; after-* is the approval screenshot set. local-* captures are historical implementation checks, not the approval candidate. verified-* covers responsive/accessibility checks.

Browser harnesses use an existing Playwright installation at C:/Dev/shunter/node_modules/@playwright/test and local Chrome. They do not modify that application. Run from repository root; archive copies retain original relative imports, so copy them into .validation/val-web-002 to replay. Protected checks require an ephemeral Vercel OIDC environment token, passed only as a header to the exact preview origin. No credential is stored in evidence. Collection requests are intercepted; form success/failure tests are mocked. Real preview API probes are restricted to no-delivery outcomes.

Build/lint/typecheck/unit logs, browser-results.json, extra-browser.json and homepage-analytics.json cover the local production-mode build. preview-remote.json and homepage-qa.json cover the authenticated preview. Production analytics reporting is not verified. performance-paired.json records synthetic controlled measurements, not field Core Web Vitals. SOURCE-SHA256SUMS.txt identifies changed application/test files; EVIDENCE-SHA256SUMS.txt protects this handover snapshot.

Archived harnesses use the .cjs.txt extension so documentation is not treated as application code by repository-wide lint. To replay, copy into .validation/val-web-002 and remove the final .txt suffix. Source contents are unchanged.
