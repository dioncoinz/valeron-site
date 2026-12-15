# VAL-WEB-001 security remediation

**VAL-WEB-003 production revalidation, 15 December 2026:** f17c19a / dpl_7X2PNqb4ne57AiBhVUtjn9yspgrn retains critical remediations. [Fresh audit](val-web-003/release-evidence/security-audit.json): **0 critical / 10 high / 7 moderate**. Full advisory objects equal the previously reviewed baseline; manifests and flagged usage unchanged. No unacceptable production risk identified for this scoped change; all 17 residual findings remain open. [Production checks](val-web-003/PRODUCTION-RELEASE.md). Current rollback is the patched VAL-WEB-002 deployment dpl_6ososaKa9STVa4N2CecgY5ALEPq4, not the original vulnerable baseline. Earlier package-specific rollback statements below are historical.

**15 December 2026 revalidation:** VAL-WEB-002 production 3b423733e5931e36c57c394eec0ef249dab750ad / dpl_6ososaKa9STVa4N2CecgY5ALEPq4 retains both critical remediations. Fresh audit: 0 critical / 10 high / 7 moderate; full advisory objects and dependency usage unchanged from the review below. No unacceptable scoped production risk identified. Residual findings remain open. [Current audit](val-web-002/release-evidence/security-audit.json), [release](val-web-002/PRODUCTION-RELEASE.md).

## VAL-WEB-001 remediation and residual risk review

Earlier status statements below are retained for audit history and superseded by the current release record above.

14 December 2026. **Deployed and verified in production** at commit cec51d9a2a37f734c20624b65d87dbc7648492a9 / dpl_5Vd13DyjDt5QSWeWewoXRu7JjCmi. Both critical package findings remain resolved. Final audit: [release evidence](release-evidence/security-audit.json); 0 critical, 10 high, 7 moderate. Build/lint/types, 24 tests, protected preview and production regression checks passed. See [release acceptance](PRODUCTION-RELEASE.md).

The targeted update removes both critical package findings. [Before](implementation-evidence/security-before.json): 24 affected packages (2 critical, 14 high, 7 moderate, 1 low). [After](implementation-evidence/security-after.json): 17 (0 critical, 10 high, 7 moderate). Counts are affected packages, not distinct CVEs. No forced audit fix was used.

| Package | Baseline / relationship | Candidate | Applicability and disposition |
|---|---|---|---|
| next | 16.1.6, direct production framework | 16.5.1 | Patched all critical matches listed below, within major 16. Runtime image processing potentially reachable; Windows development also relevant. No evidence of compromise was found; this was source/advisory review, not incident forensics |
| cross-spawn | 7.0.6, transitive development tooling through ESLint | 7.1.2 | Patched Windows command injection findings. Not a website request handler; malicious command arguments in Windows tooling are the relevant boundary |
| eslint-config-next | 16.1.6, direct development tooling | 16.5.1 | Kept aligned with framework; associated toolchain resolutions changed |
| sharp | 0.34.5, Next transitive production dependency | 0.35.6 | Updated by Next dependency resolution; exceeds image-processing advisory mitigation minimum |

## Authoritative critical advisory review

| Advisory | Affected / fix | Reachability and impact |
|---|---|---|
| [Next Windows RCE, CVE-2026-75604 / GHSA-p293-qw3h-jr36](https://github.com/vercel/next.js/security/advisories/GHSA-p293-qw3h-jr36) | Next 16.0.0 to below 16.3.3; fixed 16.3.3 | Windows local development is relevant; loopback-only testing limits network exposure. Vercel Linux production does not satisfy the Windows condition |
| [Next AVIF image RCE / GHSA-2xp9-vwfh-vxw4](https://github.com/vercel/next.js/security/advisories/GHSA-2xp9-vwfh-vxw4) | 16.0.0 to below 16.3.3; fixed 16.3.3 | Image optimisation is used. No user upload or arbitrary remote-image allowlist found. Existing trusted images reduce the identified input route, but do not justify leaving vulnerable runtime code |
| [Next SVG image RCE / GHSA-2464-fhr4-w9xw](https://github.com/vercel/next.js/security/advisories/GHSA-2464-fhr4-w9xw) | Through 16.4.0; fixed 16.4.1; sharp 0.35.5+ mitigation | glibc Linux image processing relevant to production platform; same trusted-input qualification. Both framework and sharp patched |
| [Next use-cache typed array RCE / GHSA-673q-mjm6-r5xr](https://github.com/vercel/next.js/security/advisories/GHSA-673q-mjm6-r5xr) | Through 16.4.0; fixed 16.4.1 | No application use-cache/Cache Components/server-action entry point found. Removed by framework update nevertheless |
| [cross-spawn / GHSA-ghv9-86vm-4v8m](https://github.com/moxystudio/node-cross-spawn/security/advisories/GHSA-ghv9-86vm-4v8m) | 7.0.x; fixed 7.1.0 | Windows batch/command argument injection. npm classified package critical; primary advisory rates this finding high. Record the discrepancy rather than silently relabelling |
| [cross-spawn follow-up / GHSA-w3gc-668g-rf8f](https://github.com/moxystudio/node-cross-spawn/security/advisories/GHSA-w3gc-668g-rf8f) | Below 7.1.1; fixed 7.1.1 | Selected 7.1.2 covers follow-up rather than stopping at the first patch |

The full before audit retains every advisory and range; the after audit has no Next or cross-spawn finding. [Dependency change manifest](implementation-evidence/dependency-changes.json) records exact direct/transitive resolutions. React 19.2.3, Resend and unrelated direct dependencies remain unchanged. Next peer requirements accept the installed React and Node 24 deployment runtime. Same-major updates still carry regression risk, especially generated assets, image handling, routing and tooling; build, typecheck, lint, HTTP, browser and screenshot checks cover this candidate.

## Remaining findings and scope

| Remaining packages | Reachability assessment / disposition |
|---|---|
| @humanfs/node, ajv, brace-expansion, browserslist, flatted, js-yaml, minimatch, picomatch, postcss-selector-parser | Development/build tooling. No public endpoint accepts their vulnerable patterns, YAML, schemas or files. Keep untrusted repository/config inputs out of build jobs. Retained for separately scoped dependency maintenance |
| baseline-browser-mapping, source-map-js | Present in the production dependency tree but inspected usage is build/browser-target/source-map tooling; no application endpoint accepts their vulnerable input. Not equivalent to proving universal nonreachability |
| resend, mailparser, linkify-it, nodemailer, svix, uuid | Existing Resend dependency tree remains flagged. Application uses only plain-text outbound HTTP email send with fixed server recipients. It does not use incoming MIME parsing, SMTP transports, webhook verification, raw/file/URL attachments or caller-supplied UUID buffers. Inspected Resend code separates receiving/simpleParser from outbound POST /emails. No identified route reaches the flagged operations; versions remain vulnerable and require follow-up review if usage changes |

These residual findings are not declared fixed or risk-free. Broad upgrades were outside this approval. All 17 were reviewed again before production release. No unacceptable production risk was identified for the current scoped usage; evidence does not establish an active exploit or immediate attacker-controlled route to the remaining vulnerable operations. Keep separately scoped dependency maintenance open and reassess if usage changes. The previous rollback deployment still contains the original critical packages; the current production release contains the targeted remediation.
