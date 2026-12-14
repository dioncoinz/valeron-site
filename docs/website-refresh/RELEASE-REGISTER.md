# Release register and production gate

## VAL-WEB-001 candidate

| Field | Record |
|---|---|
| Status | Controlled implementation verified locally; stopped at production approval gate |
| Approval | Owner explicitly approved controlled stages 1-7; no deployment/live settings approval |
| Branch | work/val-web-001-controlled; working-tree candidate, not committed or pushed |
| Baseline SHA | ff66c7eaa9741d7119a380b143904f40b1ede801 |
| Baseline production | dpl_4uQVxjG2ry6iVeeLpTrZg7Tn6UWL, https://valeron.com.au |
| Hosting | Existing Vercel valeron-site project, team dions-projects-820a4cef; Node 24 |
| Candidate preview | Local production-mode and preview-mode builds; no remote candidate deployment |
| Source changes | Targeted Next/toolchain security update, analytics privacy/isolation/CTA events, enquiry acceptance/idempotency, examples campaign redirect, tests |
| GA destination | G-SW6LXY29P7 only, existing automatic page views and enhanced form events retained |
| Live GA/GTM/env changes | None |
| Verification | Build/lint/types pass; 24 tests including HTTP pass; browser privacy/enquiry/navigation and environment isolation pass |
| Security | Candidate 0 critical, 10 high, 7 moderate; live baseline still unpatched |
| Review exception | Generated homepage OG cache fingerprint and local text rendering differ after the security update; authored metadata and all public-page screenshots preserved |
| Closure | Open pending owner review, approved rollout and post-release acceptance; VAL-WEB-002 not started |

Review [implementation report](IMPLEMENTATION-REPORT.md), [security summary](SECURITY-REMEDIATION.md), [source hashes](implementation-evidence/CANDIDATE-SHA256SUMS.txt) and [evidence hashes](implementation-evidence/SHA256SUMS.txt). The candidate is reviewable locally; no commit identifier is claimed. Baseline raw evidence remains in evidence/.

## Proposed production procedure — not executed

1. Review the concrete candidate diff and evidence, including residual security findings, the generated OG exception, registered campaign policy and enquiry/analytics delivery limits. Resolve the OG exception explicitly: accept this framework-generated artifact change with the security update, or separately scope an image-preservation change. Do not silently waive the no-SEO-change constraint.
2. Freeze the approved source as a commit on the existing work branch. Verify Git/Vercel integration and branch protection before push: master is potentially production-deploying. Record SHA, clean diff and exact project/team. Do not deploy a working tree that differs from the approved manifest.
3. Build/deploy an existing protected Vercel Preview from that commit and verify environment=preview, tag suppression, no live email delivery, routes and generated assets. No new environment or infrastructure is needed. Local preview simulation is current evidence; remote platform verification remains outstanding.
4. Obtain explicit production deployment approval for the exact candidate SHA, preview, documented exceptions and rollback target. No automatic/manual page-view cutover or live GA changes are required. If desired GA changes are separately approved, record their exact scope and reversal.
5. Deploy through the verified existing Git/Vercel production path. Production must build with VERCEL_ENV=production; do not simply promote a preview-built artifact containing a statically suppressed tag. Verify the resulting artifact/environment, approval timestamp (Perth), SHA, deployment ID and aliases.
6. Read-only smoke test apex/WWW, all priority routes, redirects, canonicals/robots/sitemap and public enquiry usability. Verify no duplicate tags, accepted-event contract and environment isolation. Synthetic email and analytics remain mocked unless the owner explicitly authorises a real end-to-end smoke test. Actual inbox receipt and GA ingestion were not proved locally.
7. With approved account access, check the existing stream's actual events/key-event configuration and later processed session attribution. Preserve historical reporting; obtain reporting dates when available (non-blocking). Record post-release evidence and close VAL-WEB-001 only after acceptance.

## Rollback procedure — documented, not executed

Baseline candidate target: **dpl_4uQVxjG2ry6iVeeLpTrZg7Tn6UWL**, SHA **ff66c7eaa9741d7119a380b143904f40b1ede801**. Confirm its retention/eligibility and actual current production before rollout. Select the exact approved deployment in the existing Vercel project and use Instant Rollback only under incident/deployment authority; never choose an unverified latest deployment. [Vercel guidance](https://vercel.com/docs/instant-rollback) describes eligibility and subsequent automatic production-domain behavior.

Triggers: broken enquiry acceptance, duplicate delivery/leads, identifying analytics payloads, wrong destination/environment collection, availability failure or unacceptable SEO/asset regression. Capture failed/restored IDs and times; verify homepage/priority routes, enquiry availability, SEO and analytics again. No database migration or new infrastructure exists to reverse. Environment/account changes need separate reversal; none were made here.

**The baseline reintroduces the original critical packages and privacy/enquiry defects.** Prefer a reviewed fix-forward when feasible; an emergency rollback is a temporary availability action, not a security solution. If the old deployment is unavailable or security-inappropriate, use an approved revert/fix-forward commit through the normal deployment path. Do not force-push/reset shared history. No rollback drill or live deployment occurred.
