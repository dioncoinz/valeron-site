# VAL-WEB-003 release evidence

Exact production commit `f17c19ad3ecc8fdf47640f0bd33380eacae8419c`; deployment `dpl_7X2PNqb4ne57AiBhVUtjn9yspgrn`, READY 2026-12-15T09:45:39.181Z. [Authoritative closure and limitations](../PRODUCTION-RELEASE.md).

- `preflight.json`, `releaseBuild.txt`, `releaseLint.txt`, `releaseTests.txt`: fresh checks; explicit `npx.cmd --no-install tsc --noEmit` also returned exit 0 with no output. Source was application-identical to the approved commit.
- `security-audit.json`: npm audit, 0 critical / 10 high / 7 moderate; full advisory objects unchanged from reviewed baseline.
- `deployment.json`, `aliases.json`, `project.json`, `production-and-rollback.json`: authenticated identities, protection and retained rollback. CLI inspection of the custom domain independently confirmed production identity.
- `production/qa.json`: 16 routes, 34 layouts, availability/content/metadata, keyboard/navigation, isolated forms, actual invalid/honeypot API responses, robots/sitemap and OG. Screenshots and exact rendered wording are alongside.
- `production-supplement.json`: production indexability, heading hierarchy, eight FAQ interactions, canonical redirects and continued unauthenticated preview gate.
- `production/captures.json`: clean section crops at four widths. These supersede sticky-header artefacts in element-only module captures.
- `shunter-production-analytics.json`: actual deployed runtime, six fixed module contexts plus invalid context, two eligible page views and one accepted lead/request on double submission.
- `production-analytics.json`: actual deployed navigation/back/forward, privacy, safe campaign values and 14 form/lead cases, including error/retry and deduplication. Errors and failed requests for synthetic failure cases are intentional.
- `performance-regression.json`: three runs each per environment/width, matched approved preview vs production; homepage pixel comparison. No field CWV/INP assertion.
- `runtime-errors.txt`: scoped error/fatal aggregate query returned no groups; point-in-time observation only.
- `closure.json`: final mandatory acceptance and closure timestamp.
- `*.cjs.txt`: archived verification harnesses, kept outside executable application lint as documentation. Require Playwright (`PLAYWRIGHT_MODULE` may point at an existing installation), Chrome, website dependencies and, for protected-preview comparison, authorised ephemeral OIDC. No credentials are stored. Never remove collection interception or enquiry isolation merely to rerun checks.
- `SHA256SUMS.json`: hashes of Git-normalized evidence blobs, excluding itself. Text line endings may differ in a Windows working copy.

All analytics collection was intercepted. Accepted browser enquiry responses were mocked; actual endpoint checks used invalid/honeypot requests that cannot deliver an accepted lead. No test email was sent, no live GA setting changed, and no live GA/inbox result is claimed. The original protected-preview evidence remains under `../refinement-evidence/`.
