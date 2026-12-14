# Final release evidence

Release application: cec51d9a2a37f734c20624b65d87dbc7648492a9. Production: dpl_5Vd13DyjDt5QSWeWewoXRu7JjCmi. Preview: dpl_2sEpTAov3USrGVU9ozprGZeZkMf2. Final acceptance: [production release](../PRODUCTION-RELEASE.md).

- build.txt, lint.txt, typecheck.txt and tests.txt: final local release checks, all exit 0. Typecheck succeeds without stdout. Tests: 24 pass, zero fail/skip.
- security-audit.json: fresh audit, 0 critical / 10 high / 7 moderate. npm audit reports findings with a nonzero exit; this is not a claim that all dependencies are fixed.
- preview/production-build.txt: Vercel build logs for the exact application SHA. CLI log streaming ended nonzero despite successful build completion; platform READY metadata independently confirms success.
- preview/production-remote.json: 16 public routes, 20 screenshots each, desktop/mobile navigation, isolated form cases, no-delivery API probes, SEO/discovery/redirect/OG assertions.
- production-analytics.json: real deployed code and Google tag configuration; collection answered locally with 204, enquiry API mocked; navigation/CTA/privacy and 14 form cases. Expected failure-path network/503 messages are retained.
- production-enquiry.json: one explicitly labelled internal validation message accepted by the real provider, same receipt on exact-key replay. All analytics intercepted. Inbox receipt not independently verified.
- production-deployment-final.json, preview-deployment.json, baseline-deployment.json and protection-final/baseline.json: platform identity and unchanged protection records.
- domain-redirects.json: HTTP/WWW canonical-host redirects preserve registered UTMs.
- preview/production-og.png: accepted remote image, same production/preview bytes; compare original image in implementation-evidence. The cosmetic original-to-candidate exception is documented.
- verification-summary.json and SHA256SUMS.txt: aggregate assertions and local evidence byte hashes (before any Git checkout line-ending conversion).

Harnesses are text copies for review, not application source. remote.cjs.txt was used for the preview and production checks; its final mobile navigation selector is more specific than the first preview run's successful selector. It authenticates only the preview origin using a short-lived existing CLI OIDC token from the process environment, never persisted. production-analytics.cjs.txt intercepts collection and enquiry. production-enquiry.cjs.txt sends a real labelled email and replays its key: do not rerun casually or interpret it as a passive test.

All real-provider testing was limited to the controlled single message. Synthetic browser analytics never reached reporting. Account ingestion, key-event settings, processed attribution and GSC linkage remain owner checks. Evidence contains generated test browser identifiers/opaque acceptance receipts, not visitor form contents or credentials. The original evidence/ and implementation-evidence/ remain frozen.
