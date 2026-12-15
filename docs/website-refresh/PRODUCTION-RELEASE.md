# VAL-WEB-001 production release and closure

**Current website production is now VAL-WEB-002:** 3b423733e5931e36c57c394eec0ef249dab750ad / dpl_6ososaKa9STVa4N2CecgY5ALEPq4, released 15 December 2026, 14:22:33.130 AWST (06:22:33.130 UTC). [Current handover and rollback reference](val-web-002/PRODUCTION-RELEASE.md). The VAL-WEB-001 closure below remains historical and valid for its own package.

## VAL-WEB-001 closure record

Earlier status statements below are retained for audit history and superseded by the current release record above.

**CLOSED — 14 December 2026, 14:02 AWST (06:02 UTC).** Mandatory release and post-production checks passed under the owner's conditional Production Release and Package Closure approval. VAL-WEB-002 and commercial homepage changes have not commenced.

## Release identity

| Field | Final record |
|---|---|
| Production website | https://valeron.com.au |
| Application commit | cec51d9a2a37f734c20624b65d87dbc7648492a9 |
| Production deployment | dpl_5Vd13DyjDt5QSWeWewoXRu7JjCmi |
| Deployment URL | https://valeron-site-40u9pkq4h-dions-projects-820a4cef.vercel.app |
| Production ready | 14 December 2026, 13:56:13.956 AWST / 05:56:13.956 UTC |
| Protected preview | dpl_2sEpTAov3USrGVU9ozprGZeZkMf2; same application commit |
| Deployment process | Existing GitHub/Vercel integration; exact candidate fast-forwarded to master without force |
| Project / team | valeron-site / dions-projects-820a4cef |
| Previous production / rollback | dpl_4uQVxjG2ry6iVeeLpTrZg7Tn6UWL |
| Previous commit | ff66c7eaa9741d7119a380b143904f40b1ede801 |
| Analytics | Existing G-SW6LXY29P7 only; automatic page-view ownership retained |
| Live account/environment changes | None; no new stream, GTM, protection change or historical deletion |

The implementation report, register, source manifest and dependency findings were reviewed before release. The previous production deployment and remote master remained unchanged immediately before the authorised fast-forward. Final platform metadata confirms READY, the exact candidate SHA, production target and apex/WWW aliases. Closure documentation commits are separate from the deployed application commit.

## Mandatory verification results

| Check | Result and evidence |
|---|---|
| Source and mandatory checks | PASS: frozen application source matches implementation manifest; fresh build, lint and typecheck; 24 tests passed, zero skipped/failed |
| Critical dependencies | PASS: both critical package findings removed. Deployed lockfile has Next 16.5.1, cross-spawn 7.1.2 and sharp 0.35.6; Vercel build confirms Next 16.5.1 |
| Residual security review | 17 affected packages: 10 high, 7 moderate, 0 critical. Reviewed current usage; no unacceptable production risk identified for this scope. Unfixed findings remain a maintenance backlog |
| Protected preview | PASS: 16 public pages, desktop/mobile navigation, isolated enquiry flows, metadata/canonicals/discovery files/redirects. No GA tag or collection; actual API refuses preview delivery. Protection remains enabled |
| Production availability/pages | PASS: all 16 public pages return 200, including product and solution routes; desktop/mobile navigation functional, no uncaught page errors or overflow |
| Production enquiry | PASS: one labelled internal validation enquiry accepted by the real provider; exact-key replay returned the same receipt. All collection intercepted, no test lead entered GA reporting. Inbox receipt not independently verified |
| Enquiry regression matrix | PASS: 14 desktop/mobile cases: success, provider/network failure, honeypot, rapid duplicate dispatch, malformed response and retry. Accepted cases emit one lead; failed/bot cases zero; invalid native submission blocked |
| Analytics destination/views | PASS: one G-SW6LXY29P7 tag; one initial/client/Back/Forward page view; no duplicate from query/hash cleanup; demo/product CTA triggers pass |
| Analytics privacy | PASS for tested paths: identifying URL/referrer/campaign/form values absent from intercepted requests; approved campaigns retained. Unknown-path/history suppression covered on the exact implementation before deployment |
| SEO/content/indexing | PASS: title, description, canonical, H1, robots, schema and links match baseline on 16 pages. robots.txt/sitemap byte-identical; HTTP/WWW and campaign redirects correct; no authored commercial content changes |
| Open Graph | PASS with cosmetic exception below: production image 200, PNG, 1200×630, pixel-identical to accepted preview image |
| Visual regression | PASS: 20 screenshots per environment at 1440×1000/390×844. Preview maximum difference 0.000139%, production 0.001598% above channel threshold 16; no material regression. Production homepage desktop/mobile visually inspected |

Evidence: [preview](release-evidence/preview-remote.json), [production](release-evidence/production-remote.json), [analytics matrix](release-evidence/production-analytics.json), [controlled enquiry](release-evidence/production-enquiry.json), [redirects](release-evidence/domain-redirects.json), [production identity](release-evidence/production-deployment-final.json), [final protection](release-evidence/protection-final.json). Build/lint/types/tests logs and harness copies are in release-evidence. Expected mocked 503/network console errors belong to failure-path tests.

Private preview verification used existing browser authentication and CLI identity with a short-lived OIDC header restricted to the preview origin. Unauthenticated requests still redirect to SSO. Automatic approval review rejected a share-link tool because it could create a bearer URL; no link was created. Existing private authentication resolved access without changing protection or exposing the environment. No credentials are stored in evidence.

## Accepted Open Graph exception

The security update changes the generated homepage OG query fingerprint and slightly changes text metrics. Original and generated images were visually compared: same branding/copy, readable text, no clipping and unchanged 1200×630 dimensions. The protected remote preview confirmed a minor cosmetic difference; production matches that accepted preview exactly. This exception is accepted under the owner's explicit conditional authority. No broader redesign or authored metadata change occurred.

Compare [original OG](implementation-evidence/og-production.png), [accepted preview OG](release-evidence/preview-og.png) and [production OG](release-evidence/production-og.png). The original-to-candidate comparison was not byte-identical; this exception is explicitly recorded.

## Security and owner follow-up

[Security remediation](SECURITY-REMEDIATION.md) records all 17 remaining packages and scoped reachability. Development/build parsers have no identified visitor-input route. Resend's outbound HTTP plain-text flow uses fixed recipients and does not invoke receiving MIME parsing, SMTP, webhook verification, attachment fetching or vulnerable UUID buffer operations. Schedule separate dependency maintenance and reassess if usage changes. These versions are not declared fixed or universally safe.

Follow [GA4 owner handover](GA4-OWNER-HANDOVER.md): confirm the existing stream, check Realtime, mark generate_lead as a key event, verify processed campaign attribution, confirm Search Console linkage and review bounded historical privacy remediation if warranted. No GA account ingestion, key-event configuration, processed attribution or Search Console account result is claimed verified. These are explicit follow-up actions; reporting dates remain unconfirmed and non-blocking.

Existing privacy-notice/consent-policy decisions, contrast/mobile-menu behavior, social metadata, rate limiting and field performance/accessibility work remain in the [improvement register](IMPROVEMENT-REGISTER.md). This release is not a comprehensive legal, accessibility or security certification.

## Rollback and next package

The previous production deployment remains the rollback reference; no migration or environment change needs reversing. If mandatory verification subsequently fails or material regression appears, use the existing Vercel Instant Rollback path for that exact deployment, record times/IDs, and repeat availability, enquiry, analytics and SEO checks. No rollback was necessary or executed. [Release register](RELEASE-REGISTER.md) records triggers and fallback.

The rollback baseline restores original critical packages and privacy/enquiry defects: use only as a temporary emergency availability measure, preferring a verified fix-forward when feasible.

**VAL-WEB-001 is closed. VAL-WEB-002 is ready for separately authorised planning and scope approval.** Carry security/account/privacy follow-ups forward, retain this release as the new baseline, and agree commercial copy/design acceptance criteria before implementation. No commercial homepage changes have started.
