# Pre-release evidence and blocked release

15 December update: 3b42373 is explicitly approved; the prior exact-SHA approval blocker is resolved. Current build/lint/typecheck logs, tests.txt, security-audit.json, preview-remote.json and replacement-preview results were refreshed and pass. preflight-2026-12-15.json confirms exact identity and unchanged source. The outstanding condition is the new standing SEO review; its source text/path/link has been requested. No production deployment occurred. See ../STANDING-SEO-REVIEW.md. The earlier record below remains historical.

See ../RELEASE-GATE.md. No production deployment or post-production verification occurred.

Original approved 299090c: approved-archive-lint.json checks exact archived Git blobs and reports 26 errors. lint-approved-candidate-failure.txt is the full working-documentation lint run (29 errors, including a subsequent caption-check archive).

Corrected documentation-only 3b42373: check-exits.json and build/lint/typecheck logs all pass; tests.txt has 26 passing tests. security-audit.json is fresh and unchanged from the reviewed 17 noncritical findings. replacement-identity.json confirms no application changes.

preview-remote.json, homepage-qa.json and preview-hero cover approved preview 299090c. replacement-preview covers the corrected preview at the same application source. Browser checks are authenticated and collection/delivery are isolated. No live GA reporting or real commercial email is claimed.

platform-before-* freezes the project, approved preview and original production identity. replacement-deployment.json records the new preview; production-unchanged.json confirms production remains the earlier VAL-WEB-001 release.

Archived harnesses end in .cjs.txt so they are documentation, not lint targets. For replay copy to the corresponding .validation path and remove .txt; use the existing Playwright/Chrome paths and ephemeral origin-scoped Vercel OIDC access. Tokens are not stored.
