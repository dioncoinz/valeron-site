# VAL-WEB-001 — Audit and implementation approval report

**14 December 2026 / Australia/Perth / Current decision: stop at the production approval gate.**

## Controlled implementation update

The owner approved stages 1-7, retaining G-SW6LXY29P7 and automatic page views. This supersedes the earlier implementation gate and manual-pageview proposal. Candidate implementation and isolated verification are complete; no production deployment or live settings change occurred.

Read [IMPLEMENTATION-REPORT.md](IMPLEMENTATION-REPORT.md), [SECURITY-REMEDIATION.md](SECURITY-REMEDIATION.md) and [RELEASE-REGISTER.md](RELEASE-REGISTER.md). Candidate audit: 0 critical, 10 high, 7 moderate. Enquiry, privacy, navigation and environment-isolation checks pass. A generated homepage Open Graph fingerprint/rendering difference remains for explicit review. Historical reporting dates remain unconfirmed and non-blocking.

## Original audit record - historical findings

The remainder records the initial read-only audit. References to unapproved implementation, unchanged source and proposed manual page views describe that earlier phase only. Current authority, implementation and event ownership are in the documents above.

## 1. Executive summary

The existing marketing website is operational and its repository/production identity is verified. Local, remote master and Vercel production all reference `ff66c7eaa9741d7119a380b143904f40b1ede801`. Build, lint, typecheck and the existing tests pass. All 16 sitemap pages return 200; current SEO metadata, redirects, internal links and desktop/mobile references are preserved in this audit.

The site already uses a single direct Google tag, **G-SW6LXY29P7**, and correctly emits one page view in the observed initial/client-navigation/Back cases. The brief's **G-NK69X651Y6** and **GTM-M88GXGPN** were not found in source or rendered tagging. Following the audit, the owner confirmed “production is the one”: retain **G-SW6LXY29P7** as the authoritative stream. This resolves the destination decision; account membership/settings and the reporting date range remain unverified. No ID change is required.

Commercial tracking is incomplete. Failed submissions correctly emit no lead in mocked checks, but honeypot responses can produce false leads and simultaneous submissions can produce duplicates. Nonproduction tracking is not suppressed. A synthetic probe demonstrated that name/phone query parameters remain in the intended analytics URL payload despite email redaction. These are P1 implementation proposals.

Dependency auditing found **24 affected packages: 2 critical, 14 high, 7 moderate, 1 low**. Critical Next/cross-spawn version matches require urgent applicability/mitigation review. They are not proof of compromise. Local verification used loopback only and its server was stopped; no production settings or packages were changed.

Only project documentation/evidence and ignored verification utilities were created. No application source, dependency, content, SEO directive, GA/GTM setting, infrastructure or deployment was modified. No real enquiry was submitted; browser analytics collection was intercepted.

## 2. Current repository and deployment baseline

Repository: `C:\Dev\valeron-site`, remote `dioncoinz/valeron-site`, clean tracked starting state on `master`. Next.js 16.1.6 App Router, React 19.2.3, TypeScript/Tailwind, static/SSG public pages and one Resend contact API. No website database was found.

Hosting: Vercel `valeron-site`, team `dions-projects-820a4cef`, Node 24.x, READY production deployment `dpl_4uQVxjG2ry6iVeeLpTrZg7Tn6UWL`. Existing Git previews and protected deployment aliases are verified from metadata/history. WWW 308 redirects to the apex. No new environment architecture is needed.

Three server email variables exist locally and in all Vercel environments; values were withheld. Full dashboard build overrides/branch protections, actual inbox delivery and a rollback drill remain unverified. See [website baseline](WEBSITE-BASELINE.md) and [release/rollback procedure](RELEASE-REGISTER.md).

## 3. Existing analytics architecture

Direct `gtag.js` loads after hydration from the shared layout on all public pages. The googletagmanager.com script hostname is not evidence of a GTM container. Current custom event: `generate_lead`, with fixed form classification and enumerated solution interest. Page views are presently automatic, including observed history changes.

The focused browser test captured intended payloads while fulfilling all collection requests locally; this verifies emission, not GA ingestion. No GA4/GTM/GSC account connector was available. Property membership, enhanced measurement controls, key-event settings, report timezone/currency and historical data remain owner-verification tasks. See [analytics configuration](ANALYTICS-CONFIGURATION.md).

## 4. Identified tracking deficiencies

| Finding | Evidence / implication |
|---|---|
| Measurement ID discrepancy — decision resolved | Owner confirmed production G-SW6LXY29P7 is the stream to retain. Account-level history/settings verification remains outstanding |
| Nonproduction collection possible | Same hardcoded ID queued by local production build; no deployment/hostname guard |
| Honeypot false conversion | API silently succeeds without sending; client interprets it as accepted lead |
| Duplicate submission/event | Two synchronous submits produced two mocked POSTs and two lead events |
| Unsafe URL parameters | Synthetic email redacted; synthetic name/phone survive in intended page_location |
| Commercial event gaps | No custom demo/product CTA or form_start instrumentation; account automatic settings unknown |
| Consent/privacy uncertainty | Cookies set before any consent interaction; no privacy link found; applicable requirements need owner review |
| Attribution loss on legacy path | `/examples` drops UTMs before redirect destination loads |

Current automatic SPA page views are **not** a demonstrated deficiency; the recommendation must not add a competing page-view listener without disabling the old owner.

## 5. Recommended analytics architecture

Keep direct GA4 and the existing historical property, retaining owner-confirmed **G-SW6LXY29P7**; leave GTM unpublished. Add production-only gating, explicit safe parameter contracts and stronger accepted-enquiry/deduplication semantics. For consistent URL privacy, propose one sanitised router page-view owner coordinated with disabling competing automatic page views. Preserve current event naming and property history. Document the cutover; do not imply that missing historical data can be reconstructed.

The detailed, approval-dependent event and settings contract is in [ANALYTICS-CONFIGURATION.md](ANALYTICS-CONFIGURATION.md) and [ANALYTICS-EVENT-REGISTER.md](ANALYTICS-EVENT-REGISTER.md). Future downloads/calculator events remain documentation only. No external application link was found to instrument now.

## 6. SEO preservation baseline

All 16 sitemap pages are inventoried with exact titles, descriptions, canonicals, H1, Open Graph and parsed structured data. Robots allows public pages, disallows `/api/`; no noindex/X-Robots-Tag was observed for sitemap pages. Known Shutdown Suite 308 redirect is intact and retains UTMs. HTTP/WWW redirects preserve UTMs. All 28 distinct extracted relative link destinations passed HTTP checks.

Deficiencies retained for later approval: missing OG image on Shunter/About, generic OG text on some pages, and `/examples` campaign loss. `/solutions/sap-maintenance-analytics` is currently 404 and absent from sitemap/current links; its historical status requires evidence before proposing a redirect. Technical indexability does not establish Google indexing or ranking preservation. No GSC data was available. See [exact SEO baseline](SEO-BASELINE.md).

## 7. Website health findings

Build/lint/typecheck pass; 13 contact tests and 5 local HTTP tests pass (HTTP count includes the parent). Twenty screenshots cover ten priority pages at 1440px/390px. No horizontal overflow in sampled layouts, no page exceptions or failed requests in the page crawl. Mobile menu opens by keyboard and navigates but remains open afterward.

Axe found contrast violations on all ten sampled pages. Single-run unthrottled desktop timings were TTFB ~87–416ms, LCP ~448–1164ms and initial CLS 0; these are not field/mobile Core Web Vitals or a full performance assessment. Real email delivery, comprehensive screen-reader behavior, all browser/device sizes and security exploitability were not tested.

Urgent security findings and reachability qualifications are in [WEBSITE-BASELINE.md](WEBSITE-BASELINE.md#security-triage-and-containment). Read-only containment consisted of controlled local testing, transport/provider mocks, no public local-server exposure and stopping the temporary server. No live system was changed or declared remediated.

## 8. Prioritised improvement register

The persistent [register](IMPROVEMENT-REGISTER.md) contains 18 unique records with category, affected component, issue, proposed change, evidence, commercial rationale, priority, package, status, acceptance criteria and verification evidence.

P1: urgent security triage; production gating; success semantics; deduplication; URL privacy; privacy/consent decision; commercial event coverage; legacy UTM preservation; account baselines; nonproduction email controls; release discipline. The stream destination decision is resolved by the owner's confirmation. P2 backlog: contrast, mobile menu, social metadata, form hardening and broader health coverage. P3: future commercial resources/calculator tracking. Verified findings, proposed improvements and approved work are explicitly separate. Only audit/documentation is currently approved.

## 9. Proposed implementation changes

| Area | Candidate files/settings | Change requiring review |
|---|---|---|
| Direct analytics | GoogleAnalytics, analytics helper, proposed router observer; deployment variable configuration | Confirmed stream; production gating; safe URL/referrer and one page-view owner |
| Conversion integrity | ContactForm, contact API, analytics helper, focused tests | Distinct provider acceptance, synchronous guard, receipt/idempotency dedupe |
| Commercial actions | ButtonLink/Navbar/ProductCTA/form context as appropriate | Stable event IDs, safe product/page enums, exclusive CTA categories |
| Attribution | examples redirect; campaign documentation/tests | Preserve registered UTMs without changing destination/content |
| Account settings | Existing GA stream/property | Coordinated automatic measurement ownership, redaction, key event and custom dimensions |
| Privacy/security prerequisites | Owner-approved notice/consent decision; targeted dependency plan; preview delivery controls | Specific scope and exact changes must be approved; no blanket dependency or SEO changes |

Maintain all current public URLs, titles, descriptions, headings, content and indexing rules. No Shunter/Metricz application work, database changes, architecture rebuild or product redesign. Obtain a separate metadata/content approval for any privacy page/social improvement outside this initial tracking implementation.

## 10. Manual actions required from the business owner

1. Destination decision completed: retain production G-SW6LXY29P7, per owner confirmation. Still capture its property ID, stream URL/name and linked Google tag destinations for account verification, and confirm the reporting period. Describe any published use of GTM-M88GXGPN; no switch to the brief's other ID is proposed.
2. Supply dated GA settings/report evidence and GSC query/page/indexing/sitemap exports. Confirm Australia/Perth and AUD; review current enhanced/created events, data filters, privacy settings and key events. No password/secret is needed in documentation.
3. Approve the direct-GA architecture and the specific implementation IDs, including coordinated page-view ownership. Recommend generate_lead as the primary commercial key event, not form_submit. Review custom dimensions and LinkedIn channel reporting.
4. Decide the applicable privacy/consent policy and approve any required notice/content. Review shared nonproduction email configuration.
5. Prioritise the critical advisory triage and approve a targeted remediation scope if warranted. Obtain provider mitigation evidence; do not treat passing builds as a security clearance.
6. After implementation, review candidate/preview/evidence and explicitly approve any production deployment. No production approval is being inferred now.

## 11. Risks, dependencies and outstanding decisions

Changing the ID without mapping streams could split historical reporting. Adding manual views without coordinated account settings could double-count. Sanitisation must preserve valid initial campaign values while excluding arbitrary user text. Consent or blocked tags legitimately reduce observed events; do not convert analytics failure into enquiry failure. Provider acceptance is not delivery to an inbox. Retrying accepted submissions requires an explicit idempotency contract.

Critical advisories are a release risk pending applicability/mitigation review. Current rollback candidates may contain the same vulnerable dependencies. GSC growth, historical traffic quality, session attribution, key-event totals and legal compliance cannot be verified from public HTML or mocked requests. Full dashboard deployment controls and rollback execution remain prerequisites for release.

The business figures (53 active/new users, 47 seconds engagement, 271 events, 60 sessions, 40 direct, 13 organic, seven demo-page users) are retained as owner-provided, undated observations. Do not infer a conversion rate, no leads, or no LinkedIn traffic from them.

## 12. Stage-by-stage status

Status scores current verified readiness, not permission to implement. A PARTIAL stage has evidence but unresolved account/approval/coverage items. FAIL identifies a demonstrated acceptance gap.

| Stage | Status | Basis / remaining work |
|---|---|---|
| A — Repository/environment | PARTIAL | Commit, host, environments, domains, variables and build verified; full dashboard controls and rollback drill outstanding |
| B — Analytics audit | PARTIAL | Direct implementation/transport understood and production stream confirmed by owner; account settings/date range remain unverified |
| C — Commercial conversion tracking | FAIL | Current false honeypot leads and duplicate submissions violate required lead semantics; new event design prepared, implementation withheld |
| D — Marketing attribution | PARTIAL | Domain/shutdown UTM preservation verified; examples loses UTMs; actual GA session attribution unverified |
| E — SEO preservation baseline | PASS | Public technical baseline captured; all protected values unchanged. GSC historical/indexing evidence remains an explicit limitation |
| F — Website health | PARTIAL | Build/tests pass and browser baseline captured; contrast/security findings remain; live delivery/field coverage limited |
| G — Improvement register | PASS | Persistent, prioritised register with evidence and approval distinction established |
| H — Documentation | PASS | Required documents plus report, campaign guide and evidence created; existing documentation retained |

Overall: **audit deliverable complete; package acceptance and production release not complete**.

## 13. Recommended next execution instruction

The owner has confirmed production G-SW6LXY29P7 as the destination. Review the implementation and outstanding policy/security decisions next. Suggested execution instruction:

> Continue VAL-WEB-001 in a nonproduction branch. Retain production GA4 stream G-SW6LXY29P7 and its existing property. Approve implementation of VAL-002–005, VAL-007–008 and the agreed account changes in the event/analytics registers; treat VAL-006 and VAL-011 according to the owner-approved privacy and delivery decisions. Perform urgent VAL-010 applicability/mitigation triage and present any targeted dependency amendment before upgrading. Keep all existing content, URLs and SEO metadata unchanged. Verify build/tests, event privacy/deduplication and campaign behavior in the existing preview workflow. Return the concrete candidate diff, preview, acceptance evidence and rollback target for separate production approval. Do not deploy to production or publish GTM.

This wording is a proposal, not an instruction executed by the audit. The initial request explicitly says **“Stop at the audit and implementation approval gate.”** No source/configuration work will proceed until that review authorises it.
