# Website improvement register

## Current production: VAL-WEB-003 CLOSED

Released **15 December 2026, 17:45:39.181 AWST (09:45:39.181 UTC)**: `f17c19ad3ecc8fdf47640f0bd33380eacae8419c` / `dpl_7X2PNqb4ne57AiBhVUtjn9yspgrn`. Owner final visual acceptance confirmed; all mandatory checks pass. [Authoritative production handover](val-web-003/PRODUCTION-RELEASE.md). Previous production and retained rollback: `3b423733e5931e36c57c394eec0ef249dab750ad` / `dpl_6ososaKa9STVa4N2CecgY5ALEPq4` (READY). Production URL: https://valeron.com.au/shunter.

Fresh build/lint/typecheck and 29 tests pass; protected preview and production 16-route/34-layout verification pass; no material regression; zero critical dependency findings (10 high/7 moderate remain). G-SW6LXY29P7, privacy, enquiry integrity, campaign attribution, existing URLs, VAL-WEB-002 homepage and independent Metricz positioning are retained. Detailed Shunter release evidence, existing security/accessibility backlog and owner GA/GSC checks remain open. **VAL-WEB-004 has not commenced.**

## Historical candidate and release records

The pending-approval/open-package statements below describe earlier stages and are superseded by the current closure above. Older production/rollback references apply only to their named historical package.

**Latest VAL-WEB-003 refinement:** accepted layout/branding/module structure retained; customer benefits and adoption wording strengthened; genuine existing image moved immediately after the hero; concise material availability labels retained. Candidate `f17c19a` awaits revised commercial acceptance and production approval. [Current handover](val-web-003/COMMERCIAL-REFINEMENT.md). No capability status has been promoted; release-evidence, security and unrelated accessibility backlogs remain.

**VAL-WEB-003 implementation update:** the owner approved protected-preview work and bounded contrast/mobile-menu fixes. The Shunter candidate, conservative claim handling and verification are recorded in [IMPLEMENTATION-HANDOVER.md](val-web-003/IMPLEMENTATION-HANDOVER.md). No production release or VAL-WEB-004 work is authorised. This supersedes the planning-only VAL-WEB-003 state below; closed packages and residual security/reporting backlog remain unchanged.

**15 December 2026: VAL-WEB-002 CLOSED and production verified.** Exact commit 3b423733e5931e36c57c394eec0ef249dab750ad, deployment dpl_6ososaKa9STVa4N2CecgY5ALEPq4. [Production handover](val-web-002/PRODUCTION-RELEASE.md). VAL-WEB-001 remains closed. **VAL-WEB-003 implemented in protected preview; commercial acceptance and production approval pending.** [Review pack](val-web-003/README.md), [package priorities](val-web-003/IMPROVEMENT-REGISTER.md).

## Current dispositions

| Item | State / evidence | Next action |
|---|---|---|
| Commercial homepage and caption refinement | Approved content, generated hero, founder and product positioning deployed; caption absent, image/provenance retained | Closed |
| Documentation packaging / exact candidate approval | Archived harnesses use .cjs.txt; revised exact 3b42373 approved and released; all 26 tests/build/lint/types pass | Closed |
| Standing SEO | Permanent standard recorded and referenced; candidate and production reviewed, no material deficiency | Apply to every package/page; validate preliminary keyword demand/competition |
| Homepage metadata / VAL-014 | Existing accurate unique metadata, canonicals and social behaviour preserved; OG unchanged | Optional wording refinement requires a future reviewed candidate; broader social metadata backlog remains |
| CTA section measurement | Five fixed placements deployed; seven CTA cases emit once, unsafe values rejected | No new stream/GTM; retain G-SW6LXY29P7 |
| Enquiry / analytics integrity | Production isolated matrices and real no-delivery API checks pass; test collection intercepted | Live GA reports and fresh provider/inbox delivery not claimed |
| Hero loading shift / VAL-016 | CLS 0 at all tested sizes; production median desktop LCP 0.784s / throttled mobile 2.828s | Accepted imagery tradeoff; field CWV/INP monitoring and broader accessibility work remain |
| Security / VAL-010 | Fresh audit 0 critical, 10 high, 7 moderate; both prior critical findings remain remediated; scoped residual review unchanged | Separately scope the 17 noncritical package findings; reassess if usage changes |
| GA account / privacy / VAL-006 / VAL-009 | Website transmission controls verified; account, processed reporting and historic privacy review open | Owner: stream, Realtime, generate_lead, attribution, GSC and bounded privacy review |
| Organic measurement | Standing SEO standard requires impressions, clicks, CTR, positions and organic landing-page traffic | Owner/account access and ongoing measurement; no fabricated account evidence |
| VAL-WEB-003 | Candidate `1799db8`: flagship proposition, two adoption paths, six modules, conservative availability, genuine image crop, SEO, scoped contrast/menu corrections and bounded CTA context implemented; protected preview verified | Commercial acceptance and exact production approval remain; obtain release proof before expanding specific capability claims |
| VAL-WEB-004 resources | Existing demo CTA retained; no unavailable tools or packs advertised | Separately authorise resource/ROI scope and event contract |

No product application, dedicated product page, infrastructure, dependency or live GA configuration change was introduced by VAL-WEB-002. Historical audit proposals below are retained; the current dispositions above supersede their pending states.

## Original audit summary (historical; current disposition above)


| ID | Category | Priority | Assigned package | Finding state | Implementation status |
|---|---|---|---|---|---|
| VAL-001 | Analytics destination | P1 | VAL-WEB-001 | Production stream confirmed by owner | Destination resolved; account verification pending |
| VAL-002 | Analytics environment isolation | P1 | VAL-WEB-001 | Verified gap | Proposed, unapproved |
| VAL-003 | Conversion success semantics | P1 | VAL-WEB-001 | Verified defect | Proposed, unapproved |
| VAL-004 | Conversion deduplication | P1 | VAL-WEB-001 | Verified defect | Proposed, unapproved |
| VAL-005 | Analytics URL privacy | P1 | VAL-WEB-001 | Verified exposure path | Proposed, unapproved |
| VAL-006 | Privacy / consent | P1 | VAL-WEB-001 decision; content implementation separately approved | Verified missing site notice; legal requirements unresolved | Owner/privacy review required |
| VAL-007 | Commercial event coverage | P1 | VAL-WEB-001 | Verified custom event gaps | Proposed, unapproved |
| VAL-008 | Attribution redirect | P1 | VAL-WEB-001 | Verified UTM loss | Proposed, unapproved |
| VAL-009 | Analytics and GSC account baseline | P1 | VAL-WEB-001 | Missing verification | Owner action pending |
| VAL-010 | Dependency security | P1 urgent | VAL-WEB-001 prerequisite amendment proposed | Verified advisory matches; exploitability unresolved | Immediate triage proposed, no upgrade approved |
| VAL-011 | Preview enquiry isolation | P1 | VAL-WEB-001 decision | Verified shared environment targeting | Proposed, unapproved |
| VAL-012 | Accessibility | P2 | Future accessibility package, unassigned | Verified contrast failures | Backlog only |
| VAL-013 | Navigation | P2 | Future usability package, unassigned | Verified mobile menu persistence | Backlog only |
| VAL-014 | SEO / social previews | P2 | Future SEO package, unassigned | Verified incomplete/generic OG metadata | Backlog; explicit metadata approval needed |
| VAL-015 | Form abuse resilience | P2 | Future hardening package or approved security amendment | Source gaps verified; platform controls unknown | Proposed, unapproved |
| VAL-016 | Performance / test coverage | P2 | Future health package, unassigned | Coverage limitations verified | Backlog only |
| VAL-017 | Future conversion features | P3 | Future resource/ROI package, unassigned | Proposed opportunity, features absent | Deferred; no implementation |
| VAL-018 | Release evidence and controls | P1 | VAL-WEB-001 | Verified baseline / documentation delivered | Documentation complete; release approval pending |

## Final production disposition - 14 December 2026

| IDs | Production status / evidence |
|---|---|
| VAL-001 | PASS: retained G-SW6LXY29P7; automatic tracking preserved; history range non-blocking |
| VAL-002, VAL-011 | PASS: environment + origin analytics guards, nonproduction server delivery guard; protected remote preview, development browser evidence and route tests |
| VAL-003, VAL-004 | PASS: accepted receipt contract, synchronous client lock, provider idempotency and receipt event dedupe; 14 production desktop/mobile isolated scenarios, route concurrency/lost-response tests and real controlled provider acceptance/replay |
| VAL-005 | PASS for tested paths: URL/referrer allowlists, unknown-path suppression, safe enhanced form metadata; historic investigation remains manual |
| VAL-007 | PASS for existing triggers; outbound_product_click deliberately dormant; no competing form_start |
| VAL-008 | PASS transport: examples preserves registered UTMs; processed GA attribution unverified |
| VAL-010 | PASS critical remediation: Next 16.5.1 / cross-spawn 7.1.2; 17 residual findings documented |
| VAL-015 | PARTIAL: validation/length limits/safe provider errors/idempotency added as part of integrity work; rate limiting remains backlog |
| VAL-018 | CLOSED: conditional release approved; exact commit deployed after protected preview; all mandatory post-production checks passed; rollback and evidence recorded |
| VAL-006, VAL-009 | Owner account/privacy review remains open; unconfirmed historical dates explicitly non-blocking |
| VAL-012, VAL-013, VAL-014, VAL-016, VAL-017 | Backlog unchanged; no design/content/metadata feature implementation |

[Production release record](PRODUCTION-RELEASE.md) is the current acceptance record. The minor generated OG fingerprint/text-metric difference was reviewed and accepted; production matches the accepted preview. No SEO redesign occurred. The 17 residual security findings remain separately scoped maintenance work; GA reporting and privacy policy actions remain with the owner.

## Detailed records - original audit findings/proposals

### VAL-001 — Reconcile measurement destination

- **Page/component:** Shared layout, GoogleAnalytics, README, GA4 account.
- **Issue/evidence:** Source and intercepted production requests use G-SW6LXY29P7; brief names G-NK69X651Y6 and GTM-M88GXGPN. [Focused transport](evidence/analytics-browser-audit.json).
- **Proposed improvement:** Retain owner-confirmed production stream G-SW6LXY29P7 and its existing property. Verify account metadata and retain one direct GA architecture; no ID switch required.
- **Commercial justification:** Reliable attribution and continuity of commercial reporting.
- **Acceptance criteria:** Owner supplies property/stream mapping and approves destination; candidate emits only to it; historical reports remain accessible.
- **Verification evidence:** Current mismatch reproduced; owner subsequently answered “production is the one,” resolving the destination decision in favour of G-SW6LXY29P7. Account/property metadata and implementation acceptance remain unverified. This confirmation does not authorise code/settings changes.

### VAL-002 — Exclude nonproduction collection

- **Page/component:** GoogleAnalytics and analytics helper.
- **Issue/evidence:** No environment/hostname guards; [local browser](evidence/form-browser-audit.json) queues production ID on localhost.
- **Proposed improvement:** Explicit production environment and canonical-host allowlist, fail closed; isolated test spy in preview/local.
- **Commercial justification:** Prevent test/developer visits from distorting a low-volume funnel.
- **Acceptance criteria:** Production canonical pages emit eligible events; localhost, previews and deployment aliases emit no production events; tests cover all modes.
- **Verification evidence:** Source gap and local configuration verified; future guards not implemented.

### VAL-003 — Qualify successful enquiries

- **Page/component:** Contact API, ContactForm, trackEnquiry.
- **Issue/evidence:** Honeypot returns `{ok:true}` without delivery; browser's matching mock emits a lead. Unit tests confirm no provider send for honeypot.
- **Proposed improvement:** Distinct provider-accepted outcome and opaque receipt; only that outcome qualifies for lead tracking.
- **Commercial justification:** Prevent bot traffic inflating sales enquiries.
- **Acceptance criteria:** Accepted contact/demo produces one event; honeypot, validation, timeout and provider refusal produce none; generic bot-facing behavior retained.
- **Verification evidence:** [Form scenarios](evidence/form-browser-audit.json), `tests/contact-route.test.mjs`; real delivery not exercised.

### VAL-004 — Deduplicate submissions and leads

- **Page/component:** ContactForm, contact API, analytics helper.
- **Issue/evidence:** Two synchronous submit events generate two requests and two lead events; disabled button state is not a synchronous lock.
- **Proposed improvement:** In-flight guard, stable per-attempt idempotency with provider support, dedupe confirmed receipts; no personal identifiers used as keys.
- **Commercial justification:** Keep unique leads accurate and avoid repeated enquiry emails.
- **Acceptance criteria:** Double submit, request retry and response replay generate at most one provider acceptance and one lead per attempt; a genuinely new attempt remains possible.
- **Verification evidence:** [Double mode](evidence/form-browser-audit.json) reproduces defect; actual provider idempotency behavior remains to validate.

### VAL-005 — Sanitize analytics URLs

- **Page/component:** Direct tag configuration, all page views/referrers/automatic events.
- **Issue/evidence:** Email redacted but synthetic name/phone retained in intended `dl`. Source lacks global sanitisation.
- **Proposed improvement:** Allowlist known paths, registered UTMs and interests; remove fragments and arbitrary queries; safe referrer policy; one coordinated owner for sanitised page views.
- **Commercial justification:** Protect visitors while retaining useful acquisition reporting.
- **Acceptance criteria:** Synthetic identifying values in query/referrer/path/fragment/campaign never enter any outbound event; attribution still passes; no duplicate views.
- **Verification evidence:** [Synthetic query probe](evidence/analytics-browser-audit.json). Collection was intercepted; no real PII disclosure established.

### VAL-006 — Establish privacy notice and consent policy

- **Page/component:** Sitewide tracking, contact/demo, footer, policy page.
- **Issue/evidence:** No privacy link/notice or consent commands found; cookies set in fresh browser; common privacy paths 404.
- **Proposed improvement:** Owner/privacy adviser determines applicable requirements, approved notice, collection/retention disclosures and consent behavior; implement only with explicit content/policy approval.
- **Commercial justification:** Transparent visitor handling and reduced privacy risk.
- **Acceptance criteria:** Approved policy available and linked; tag respects applicable denied/granted/withdrawn behavior; forms explain handling appropriately.
- **Verification evidence:** [Production crawl](evidence/production-audit.json), [focused cookie observation](evidence/analytics-browser-audit.json); legal compliance not determined.

### VAL-007 — Complete commercial event coverage

- **Page/component:** Shared links, product CTAs, ContactForm.
- **Issue/evidence:** Only custom generate_lead found. No custom demo/product click or form-start implementation; enhanced settings unknown.
- **Proposed improvement:** Apply [event register](ANALYTICS-EVENT-REGISTER.md), exclusive CTA classification, safe product/page enums and one owner per automatic/custom event.
- **Commercial justification:** Explain the journey from product interest to enquiry.
- **Acceptance criteria:** Each eligible action emits once with correct context; enhanced duplicates absent; no invented outbound/download/calculator triggers.
- **Verification evidence:** Source inventory complete; new event behavior pending implementation.

### VAL-008 — Preserve campaigns through examples redirect

- **Page/component:** `/examples` redirect.
- **Issue/evidence:** 307 goes to `/solutions` without any of four UTMs; other tested domain and shutdown redirects preserve them.
- **Proposed improvement:** Preserve approved campaign parameters through existing destination without changing public route meaning or SEO metadata.
- **Commercial justification:** Avoid losing attribution before initial landing collection.
- **Acceptance criteria:** All four parameters survive; one final page view; no loop; destination unchanged; actual session reporting confirmed.
- **Verification evidence:** Redirect chains in [production audit](evidence/production-audit.json); fix pending.

### VAL-009 — Confirm account reporting and search baseline

- **Page/component:** GA4, GTM and GSC administration/reports.
- **Issue/evidence:** Owner confirmed the production stream; business metrics still lack reporting dates and authenticated account/property evidence. No authenticated connector for these accounts.
- **Proposed improvement:** Capture dated account exports/settings, timezone/currency, key events, enhanced measurement and GSC query/page/indexing evidence.
- **Commercial justification:** Make before/after comparisons defensible; protect valuable organic discovery.
- **Acceptance criteria:** Date range/property/stream documented; generate_lead key-event decision recorded; UTM session report verified; GSC export retained.
- **Verification evidence:** Owner-supplied figures explicitly labelled in analytics document; account acceptance outstanding.

### VAL-010 — Urgent dependency advisory triage

- **Page/component:** Next 16.1.6, sharp 0.34.5, development cross-spawn 7.0.6 and dependency tree.
- **Issue/evidence:** [npm audit](evidence/npm-audit.json) reports 24 affected packages, including critical Next/cross-spawn. See [reachability qualifications](WEBSITE-BASELINE.md#security-triage-and-containment).
- **Proposed improvement:** Verify Vercel mitigations and runtime reachability; approve targeted patched dependency plan and regression checks. No unrelated upgrades or automatic forced fixes.
- **Commercial justification:** Protect site continuity, build environment and visitor trust.
- **Acceptance criteria:** Critical/high runtime findings resolved or supported by specific accepted mitigation evidence; updated lockfile/build tested in preview; owner approves rollout and rollback implications.
- **Verification evidence:** Advisory/installed-version matches verified; no exploit test or compromise finding. Local test server restricted to loopback then stopped; no live containment mutation authorised.

### VAL-011 — Isolate nonproduction enquiry delivery

- **Page/component:** Vercel environment targeting, contact API and preview tests.
- **Issue/evidence:** Same email configuration entries target production, preview and development; existing tests correctly mock delivery.
- **Proposed improvement:** Owner-approved nonproduction delivery sink/guard or provider test arrangement within current environments; continue intercepting browser tests.
- **Commercial justification:** Avoid test enquiries reaching sales and reduce accidental use of production credentials.
- **Acceptance criteria:** A preview test cannot deliver to live sales; production delivery remains correct; secret values never enter logs/docs.
- **Verification evidence:** [Redacted metadata](evidence/deployment-baseline.json); no real delivery tested.

### VAL-012 — Resolve shared color contrast failures

- **Page/component:** CTA buttons, muted labels, breadcrumbs and footer text.
- **Issue/evidence:** All ten axe-sampled pages contain contrast violations, including white/orange 3.58:1 CTA text.
- **Proposed improvement:** Later approved accessible color/token refinements preserving commercial design intent.
- **Commercial justification:** Improve readability and enquiry access.
- **Acceptance criteria:** Targeted contrast rules pass at desktop/mobile, with manual visual and focus checks; no accidental hierarchy changes.
- **Verification evidence:** Detailed selectors/ratios in [production audit](evidence/production-audit.json); no style changes made.

### VAL-013 — Close mobile menu on navigation

- **Page/component:** Navbar details menu.
- **Issue/evidence:** Keyboard Enter opens menu and selecting Metricz navigates, but menu remains open.
- **Proposed improvement:** Close menu on route selection/change and verify keyboard/focus behavior.
- **Commercial justification:** Let visitors see the destination content immediately.
- **Acceptance criteria:** Mouse/keyboard selection closes menu; focus remains usable; no overflow at 320/390px.
- **Verification evidence:** `mobileMenu.remainsOpen=true` in production audit; wider behavior not exhaustively tested.

### VAL-014 — Improve social metadata after approval

- **Page/component:** Shunter, About and generic page Open Graph.
- **Issue/evidence:** Shunter/About have no rendered OG image; several unique pages share generic OG text.
- **Proposed improvement:** Approved page-specific social metadata and shared fallback image while preserving URL strategy.
- **Commercial justification:** Better LinkedIn share previews and product recognition.
- **Acceptance criteria:** Owner approves exact metadata; correct image/title/description in rendered output and social preview validation; canonicals unchanged.
- **Verification evidence:** Exact [SEO baseline](SEO-BASELINE.md); prohibited from changing now.

### VAL-015 — Review enquiry abuse and error controls

- **Page/component:** `/api/contact`.
- **Issue/evidence:** No source-level rate limit, payload caps or idempotency; provider error.message is returned. Platform protection settings beyond deployment access were not inspected.
- **Proposed improvement:** Review platform rate controls, input limits, safe user errors and request identity without exposing form details; coordinate with VAL-003/004.
- **Commercial justification:** Protect email budget and keep enquiry service available.
- **Acceptance criteria:** Approved controls handle excessive/invalid input, retain valid enquiries, and reveal no provider internals; tests use mock provider.
- **Verification evidence:** Source inspection only; no abuse/exploit testing performed.

### VAL-016 — Broaden health measurement

- **Page/component:** Sitewide performance/accessibility, browser acceptance.
- **Issue/evidence:** Audit provides one unthrottled desktop timing per page, 390px samples and limited keyboard checks; no field CWV/INP or comprehensive assistive-technology checks.
- **Proposed improvement:** Later controlled mobile/Lighthouse and field-data review plus manual accessibility and full-page checks; refresh browser support data only as an approved dependency change.
- **Commercial justification:** Base speed/usability improvements on representative visitor evidence.
- **Acceptance criteria:** Reproducible device/network settings, field source/dates and accessibility scope documented; meaningful regression thresholds agreed.
- **Verification evidence:** Timings and scope in website baseline; no claim of comprehensive performance or accessibility compliance.

### VAL-017 — Future commercial resources and ROI use

- **Page/component:** No current matching feature.
- **Issue/evidence:** No approved downloadable resource, calculator or external product application CTA in current link inventory.
- **Proposed improvement:** Define events when corresponding owner-approved features exist, using privacy-safe resource/calculator IDs.
- **Commercial justification:** Measure future sales resources without manufacturing present activity.
- **Acceptance criteria:** Real approved feature and trigger exist; event has a unique owner; no private input values transmitted.
- **Verification evidence:** Future rows documented in event register; deliberately not implemented.

### VAL-018 — Maintain release and baseline evidence

- **Page/component:** Repository documentation and release process.
- **Issue/evidence:** Existing README is general and October evidence is page-specific; no refresh register existed.
- **Proposed improvement:** Maintain this register, frozen SEO/browser evidence, approved manifest and release/rollback record in existing repository.
- **Commercial justification:** Make each incremental release reviewable and reversible.
- **Acceptance criteria:** Audit docs complete, source unchanged, one active package, owner gate before implementation and deployment, production verification recorded before closure.
- **Verification evidence:** Documentation created in `docs/website-refresh`; implementation/deployment gates remain open, not silently satisfied.
