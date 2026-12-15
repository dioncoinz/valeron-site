# VAL-WEB-003 — implementation and acceptance handover

**Current disposition: VAL-WEB-003 CLOSED and deployed**, 15 December 2026, 17:45:39.181 AWST. Exact approved commit f17c19ad3ecc8fdf47640f0bd33380eacae8419c / production dpl_7X2PNqb4ne57AiBhVUtjn9yspgrn; final owner visual acceptance confirmed. [Authoritative production handover](PRODUCTION-RELEASE.md), [standing SEO release review](SEO-RELEASE-REVIEW.md). The planning/candidate statements below are historical and superseded where approval, production or current status is discussed. Product capability evidence and separately staged pages remain outstanding. VAL-WEB-004 has not commenced.

**Superseded for current commercial acceptance by candidate `f17c19a`.** The owner accepted this design and six-module structure, then requested focused messaging and image-placement refinements. See [COMMERCIAL-REFINEMENT.md](COMMERCIAL-REFINEMENT.md) for the revised preview, wording, before/after comparison and verification. This document remains the original implementation evidence and production/rollback procedure; production remains unchanged.

**Implementation and protected-preview verification complete, 15 December 2026. Commercial acceptance and production approval pending.** This record supersedes the planning-only status in the earlier review pack; planning evidence remains historical. No VAL-WEB-004 work is authorised or commenced.

## Implemented scope

Shunter is presented as Valeron's flagship industrial work management platform with equal individual-module and whole-business adoption paths. The homepage's navy/white/orange visual language is applied within a Shunter-scoped stylesheet. The six exact commercial modules appear in the approved order with explicit availability boundaries. Assets & Maintenance is an adoption example, not the platform's primary category.

The page includes practical problems/benefits, genuine synthetic-data product evidence, implementation/support steps, assurance scoping, eight purchasing FAQs and prominent demo pathways. Existing Workforce and shutdown links remain. No module landing pages, pricing, ROI tool, new infrastructure or product application changes were introduced. Existing solution-page copy, metadata and URLs remain unchanged.

Shared changes are bounded: the mobile menu closes on route/same-route navigation and Escape restores summary focus; shared primary-button orange is darkened for readable white text; footer and screenshot-caption text are darkened. No homepage content or stylesheet change was made.

## Capability claims and remaining approvals

The [permanent capability register](../SHUNTER-COMMERCIAL-CAPABILITY-REGISTER.md) remains authoritative. Production v1.3.0/Package B evidence is still unavailable to this website project. No old branch is substituted as release proof.

| Candidate wording / claim | Supporting evidence and boundary |
|---|---|
| Flagship industrial work management; single-module and multiple-module adoption | Owner-approved positioning and implementation instruction |
| Exact six-module catalogue; Documents independent; shared Dashboard/Administration/Master Data | Owner-approved commercial structure; shared access/configuration qualification retained |
| Assets & Maintenance available for sale and demonstration | Owner's explicit commercial classification; no detailed workflow production certification implied |
| Workforce and Operations demonstrations/scoping | Owner's working classification; current functionality/rollout limits explicitly need confirmation |
| Projects in development | Owner's stated development/validation status; no advanced scheduling/reporting claim |
| Inventory & Logistics / Documents release scope confirmed by enquiry | Conservative treatment of unresolved readiness; module packaging does not imply release |
| Genuine Workforce test image | October local provenance record and existing synthetic-data capture; explicitly historical, not a current production record |
| Implementation and assurance | Describes matters to scope, not guaranteed services, security controls, certifications, data residency, recovery times or supported integrations |

Specific owner acceptance items: the exact conservative availability wording; the “confirm during scoping” implementation/support and assurance wording; the selected historical synthetic-data image and visible crop. Detailed functional expansions remain withheld pending release evidence. No customer names, logos or pilot details were added to the page. No BOM, Control Centre, no-code permissions, advanced Projects, integrated Reportz, custom timesheet checking or named third-party integration promises were added.

## Imagery and final wording

The candidate uses only `public/images/shunter/workforce-request.webp`, whose genuine persisted test origin and synthetic data are documented in [landing-page-evidence.md](../../landing-page-evidence.md). The file bytes are unchanged. The display is a CSS detail crop at native CSS scale: source top-left offset x=24, y=460, viewport height 220px, responsive width. It avoids shrinking a full desktop interface onto a phone. A labelled link opens the unaltered full capture. No new product UI, image generation or customer evidence was created. The first desktop screenshot in the preliminary local capture preceded lazy-image decode; final/preview captures explicitly await image decode.

Final source: [Shunter page](../../../app/shunter/page.tsx). Rendered wording and before/after screenshot links are recorded with the final protected-preview verification below. Before: [desktop](evidence/shunter-hero-1440.png), [mobile](evidence/shunter-hero-390.png), [full screenshot index](SCREENSHOTS-AND-IMAGERY.md).

## SEO and analytics implementation

Primary search focus: **industrial work management software**. Audience: industrial SMB owners/coordinators, with larger organisations explicitly included. Intent: evaluate platform fit, modular adoption and demo scope. Secondary terms are module names and conservative industrial equipment/workforce/work-coordination language, not unverified feature claims. [Standing SEO standard](../SEO-STANDARD.md) applies.

| Field | Before | Candidate |
|---|---|---|
| Title | Shunter Operational Management Platform \| Valeron | Industrial Work Management Software \| Shunter \| Valeron |
| Description | One connected platform for assets, maintenance, workforce, compliance, scheduling, documents, inventory and operational reporting. | Explore Shunter, Valeron’s industrial work management platform. Start with an individual module or plan whole-business adoption across multiple modules. |
| H1 | One connected platform for operational work. | Industrial work management. Built around your business. |
| Canonical / URL | https://valeron.com.au/shunter | Unchanged |
| OG image | Missing | Existing approved `/opengraph-image`, 1200×630; explicit metadata and meaningful alt |
| Social fields | Partial Shunter OG; generic inherited Twitter values | Matching unique title/description and large-image Twitter card |
| Structured data | Organization + SoftwareApplication | Retained; Shunter description aligned with page, explicit canonical software URL/publisher. No fabricated offers, reviews or ratings |

One H1, logical H2/H3 hierarchy, descriptive alt text, preserved relevant internal links and unchanged robots/sitemap routes. No duplicate module pages created. Structured data is parsed and inspected against visible content; no search-engine rich-result eligibility or actual indexing claim. GSC baseline remains owner-reported, not workbook-verified.

GA4 remains **G-SW6LXY29P7**. Existing `demo_cta_click` / `product_cta_click` conventions now accept six fixed Shunter placement values and six fixed module identifiers only on `/shunter`. No arbitrary text enters event parameters. Fixed `interest=shunter` supplies the demo form/email and `generate_lead` context. No new event stream, GTM, live account change or duplicate page-view owner. Production-only isolation, safe URL/campaign handling, receipt-based lead deduplication and preview delivery guard remain intact.

## Verification and residual findings

Build, lint, typecheck and all **29 automated tests** pass, including the existing suite and three new Shunter privacy/context/SEO checks. The local browser pass covers all 16 public pages at desktop/mobile plus Shunter tablet/narrow mobile, 12 isolated form scenarios, real no-delivery API outcomes and menu/keyboard behaviour. All non-Shunter page main text, titles, descriptions, H1s, canonicals and schema match the captured production baseline.

Shunter and homepage automated contrast checks pass at tested sizes. Existing About-page contrast findings (13 nodes) and breadcrumb/eyebrow findings on five independent solution pages (3 nodes each) remain outside the scoped redesign; these are not presented as whole-site accessibility conformance. The modified shared controls introduce no new finding in the local pass. Final protected-preview results and matched production performance comparison are recorded below. Fresh production checks reproduce the residual About/solution findings; shared corrections reduce the total affected nodes rather than introduce new failures.

Analytics browser verification executes the current source under an intercepted production origin with real Google tag execution and **all collection intercepted**. Six module events each emitted once; unsafe module/placement values were omitted; entry and demo navigation emitted one page view each; a double submission produced one request and one Shunter `generate_lead`. The candidate's preview build omits analytics, so the isolated harness installs the same source explicitly for the production-path check. Existing account reporting and real provider/inbox delivery are not claimed.

Dependency audit: **0 critical, 10 high, 7 moderate**; advisory details unchanged from the closed VAL-WEB-002 review. No dependency upgrade. Retain the existing [security remediation/backlog](../SECURITY-REMEDIATION.md) and [owner account checks](../GA4-OWNER-HANDOVER.md).

## Production and rollback procedure — not executed

Current production is **3b423733e5931e36c57c394eec0ef249dab750ad / dpl_6ososaKa9STVa4N2CecgY5ALEPq4**, verified READY with production aliases; it is the rollback target for a future VAL-WEB-003 release. Use the existing authenticated `valeron-site` Vercel project and production branch `master`; preview protection remains enabled. Account and team identifiers are not required in this handover.

After commercial acceptance and explicit production approval of the exact candidate: confirm unchanged/understood production baseline, current mandatory checks and residual risk; fast-forward the production branch through the existing Git/Vercel process to the approved commit. Verify exact deployed identity, all public routes, responsive/navigation behaviour, isolated enquiry integrity, analytics measurement/privacy/deduplication, social image, sitemap/robots/canonicals and performance. Do not promote a preview under the assumption that it is an identical production-environment build. Record release/deployment time and evidence, then close the package only after mandatory production acceptance passes.

If mandatory production checks fail or a material regression occurs, restore **dpl_6ososaKa9STVa4N2CecgY5ALEPq4** through the existing Vercel rollback process and verify restored identity, availability, navigation, enquiries, analytics and SEO. Record failure/restoration and account for Vercel rollback's effect on automatic domain assignment before any later release.

## Final protected-preview acceptance record

| Field | Verified record |
|---|---|
| Exact candidate | **1799db811e117a344cafc981501ff0e9d1b4a727** (`1799db8`) |
| Branch | `work/val-web-003-shunter`; pushed to the existing linked website repository; `master` unchanged |
| Protected preview | [Review Shunter](https://valeron-site-7u4qyaggx-dions-projects-820a4cef.vercel.app/shunter) - normal authorised Vercel sign-in required |
| Deployment | `dpl_2T7yXo6Mbq3hK8EUHY9UVW1t1iYr`, READY, preview target, exact Git SHA independently checked |
| Ready time | 15 December 2026, **16:45:21.287 AWST** / 08:45:21.287 UTC |
| Production/protection recheck | 15 December 2026, **16:54:27 AWST**: production remains `3b42373` / `dpl_6ososaKa9STVa4N2CecgY5ALEPq4`, READY with apex/www aliases; SSO `all_except_custom_domains` remains enabled |
| Access | Existing short-lived OIDC authorisation, scoped to preview origin; no public share link, protection change or persisted credential |
| Build / static checks | Build, lint and typecheck pass; **29 tests pass, 0 fail, 0 skipped** |
| Browser / layout | **16 public routes, 34 layouts**, Shunter at 1440/768/390/320px, no horizontal overflow or page errors |
| Accessibility | Shunter: **0 automated A/AA violations** at all four sizes; homepage: 0 at desktop/mobile. Keyboard CTA and mobile route/same-route/Escape closure pass. This is not a manual full WCAG certification |
| Enquiries | 12 isolated browser scenarios pass; actual API invalid=400, honeypot=200/accepted false, preview delivery=503. No test email or commercial lead was delivered |
| Analytics | Preview produces **0 Google requests**. Intercepted production-path checks verify six module events once, safe parameters, single page views and one accepted lead on double submission; ID remains **G-SW6LXY29P7** |
| Preservation | Non-Shunter main text, titles, descriptions, H1s, canonicals and schemas match all captured production pages; homepage and solution sources unchanged |
| SEO / social | Shunter canonical unchanged; sitemap/robots byte-identical to baseline; all Shunter main links resolve; OG returns 200 at **1200 x 630**; no new routes or duplicate landing pages |
| Security | **0 critical, 10 high, 7 moderate**; unchanged dependency tree and previously reviewed residual backlog |

[Machine-readable deployment record](implementation-evidence/deployment-record.json), [browser evidence](implementation-evidence/preview/qa.json), [final technical supplement](implementation-evidence/preview/supplement.json), [checks and reproducible evidence index](implementation-evidence/README.md).

The application candidate is committed and pushed at the exact SHA above. Final preview evidence and register updates are a separate local documentation follow-up; they do not alter the deployed preview or constitute a new application candidate. No application files changed after verification.

### Performance and homepage regression

Three fresh-context lab runs per environment and device, cache disabled, same workstation/Chrome. Mobile uses 4x CPU throttling, 100ms latency and 200,000 bytes/s. All third-party traffic is blocked. Differences include the protected preview environment; these are not field Core Web Vitals, INP or a ranking/outcome claim.

| Shunter metric | Existing production | Candidate preview |
|---|---:|---:|
| Desktop median LCP | 1.160s (0.904-1.532) | **0.892s** (0.868-0.940) |
| Throttled mobile median LCP | 2.508s (2.440-2.592) | **2.404s** (2.160-2.436) |
| CLS, all runs | 0 | **0** |
| Desktop page height, 1440px | 7,863px | 6,674px |
| Mobile page height, 390px | 12,416px | 11,174px |

No material measured performance regression. Homepage full-page comparison: **0 differing pixels on mobile**; **61 of 9,430,560 pixels on desktop** above the per-channel tolerance of 10 (0.000647%), with matching dimensions and no material visual change. Homepage content and metadata also match. [Full measurement and existing contrast evidence](implementation-evidence/performance-regression.json).

### Before / after and final commercial copy

| View | Existing production | Implemented protected preview |
|---|---|---|
| Desktop hero | [Before](evidence/shunter-hero-1440.png) | [After](implementation-evidence/preview/shunter-hero-1440.png) |
| Mobile hero | [Before](evidence/shunter-hero-390.png) | [After](implementation-evidence/preview/shunter-hero-390.png) |
| Complete desktop | [Before](evidence/shunter-full-1440.png) | [After](implementation-evidence/preview/shunter-full-1440.png) |
| Complete mobile | [Before](evidence/shunter-full-390.png) | [After](implementation-evidence/preview/shunter-full-390.png) |
| Six modules | [Original groupings](evidence/shunter-modules-1440.png) | [Desktop](implementation-evidence/preview/shunter-modules-1440.png), [mobile](implementation-evidence/preview/shunter-modules-390.png) |
| Equal adoption pathways | Not explicit in baseline | [Desktop](implementation-evidence/preview/shunter-adoption-1440.png), [mobile](implementation-evidence/preview/shunter-adoption-390.png) |
| Product detail | Dense full desktop interfaces | [Readable mobile detail](implementation-evidence/preview/shunter-image-390.png) with full original access |

[Exact final rendered commercial wording](implementation-evidence/preview/final-wording.txt). The [permanent capability register](../SHUNTER-COMMERCIAL-CAPABILITY-REGISTER.md) records exact visible availability labels and evidence boundaries.

### Standing SEO acceptance

On-page intent, unique title/description, single H1/logical headings, natural terminology, original customer-focused copy, descriptive image alt and relevant internal links were reviewed. Shunter owns industrial work management; the homepage retains industrial software positioning and the workforce/shutdown pages retain distinct solution intent. No new page competes for an existing solution's primary intent. No unverified numerical benefit or endorsement was introduced.

Technical review covers all 16 route statuses and canonical metadata, existing sitemap inclusion, robots configuration, parsed Organization/SoftwareApplication JSON-LD, social metadata/image response, responsive presentation, genuine WebP image delivery and lab loading performance. Shunter main destinations are internal and resolve; no new external destination was introduced. The same-day baseline verifies HTTP to HTTPS, www to apex and trailing-slash redirects; redirect/routing configuration is unchanged. Protected-preview noindex is expected and does not change production indexing. No material SEO deficiency was identified in the approved implementation scope. Keyword demand/competition validation, actual indexing, GSC/GA reporting, field CWV and historical account privacy review remain owner/account tasks; no outcomes are claimed.

### Remaining acceptance and backlog

1. **Commercial acceptance:** review final availability labels, scoped implementation/support/assurance wording and the labelled historical synthetic-data crop. These are the concrete remaining content choices, not requests to reapprove the six-module structure.
2. **Production approval:** approve the exact candidate only after commercial acceptance; production deployment has not occurred. Apply the procedure and rollback reference above.
3. **Release evidence:** obtain Shunter v1.3.0/Package B records before adding specific unverified capability claims. No security-control certification is inferred from this website work.
4. **Existing backlog:** retain the 17 noncritical dependency findings, unrelated About/five solution-page contrast findings, owner GA/GSC checks, keyword validation and staged module pages. These do not represent newly implemented capabilities or a whole-site accessibility pass.

No new exception was silently accepted on the owner's behalf. The previously authorised conservative claim treatment is applied; remaining final content acceptance is explicit. The production baseline and closed VAL-WEB-001/002 status remain unchanged. **VAL-WEB-003 remains open at commercial acceptance and production approval. VAL-WEB-004 has not commenced.**
