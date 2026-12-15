# VAL-WEB-002 release evidence

Exact approved/deployed SHA **3b423733e5931e36c57c394eec0ef249dab750ad**, production **dpl_6ososaKa9STVa4N2CecgY5ALEPq4**, READY 15 December 2026, 14:22:33.130 AWST (06:22:33.130 UTC). Package closed after mandatory production checks. [Authoritative handover](../PRODUCTION-RELEASE.md).

- check-exits.json, build/lint/typecheck logs and tests.txt: refreshed checks, 26 passes, no skips. security-audit.json and preflight-2026-12-15.json: zero critical, 17 unchanged residual findings, source/version identity.
- pre-deployment-identities.json: protected exact preview and unchanged previous production immediately before release. production-deployment.json and production-domain-identity.json: exact production build and public alias. production-and-rollback.json: current and previous releases READY/rollback eligible.
- preview-remote.json was refreshed on 15 December against exact approved 3b42373. replacement-preview contains its responsive/accessibility and hero checks. Earlier preview-hero files retain 299090c history.
- production-remote.json: 16 routes, 18 non-home screenshot comparisons, navigation, controlled form flows, real no-delivery API checks, discovery, redirects and OG.
- homepage-qa.json and verified-* images: production four-viewport accessibility/responsive checks. production-hero: eight caption/content/layout samples and screenshots. Initial harness origin diagnostic is retained separately; expected production OG host comparison was corrected without a website change.
- preview-standing-seo.json / production-standing-seo.json: hierarchy, image alternatives, schema/logo, links, uniqueness and domain checks.
- production-analytics.json / production-cta.json: actual production pages with all Google collection intercepted and enquiry responses isolated; 14 form scenarios, one view per tested navigation, privacy and CTA integrity. No fresh provider/inbox or live GA report verification claimed.
- production-capture.json and production-* screenshots: final three-sample desktop/mobile loading check, CLS 0. Production OG bytes match accepted baseline.
- approved-archive-lint.json / lint-approved-candidate-failure.txt / replacement-* / platform-before-* / production-unchanged.json retain historical failed-299090c and corrected-preview evidence; they do not describe the final release state.

Archived harnesses end in .cjs.txt and remain outside application lint. Copy to the corresponding ignored .validation directory and remove .txt for replay. Use authorised origin-scoped ephemeral OIDC only for protected preview; never commit tokens/env files. SHA256SUMS.txt covers the final evidence files. Live GA4/Search Console and field CWV remain owner follow-ups.
