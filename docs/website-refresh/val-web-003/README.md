# VAL-WEB-003 — Shunter commercial and SEO review

**Current disposition: VAL-WEB-003 CLOSED and deployed**, 15 December 2026, 17:45:39.181 AWST. Exact approved commit f17c19ad3ecc8fdf47640f0bd33380eacae8419c / production dpl_7X2PNqb4ne57AiBhVUtjn9yspgrn; final owner visual acceptance confirmed. [Authoritative production handover](PRODUCTION-RELEASE.md), [standing SEO release review](SEO-RELEASE-REVIEW.md). The planning/candidate statements below are historical and superseded where approval, production or current status is discussed. Product capability evidence and separately staged pages remain outstanding. VAL-WEB-004 has not commenced.

**Latest candidate: `f17c19a`.** The accepted layout and six-module structure are retained with stronger benefits/adoption wording and genuine imagery immediately after the hero. [Current refinement handover, preview, screenshots and final wording](COMMERCIAL-REFINEMENT.md). Commercial acceptance and production approval remain pending. Earlier candidate records below are historical.

**Current status: candidate `1799db8` implemented and verified in protected preview; commercial acceptance and production approval pending. [Final handover](IMPLEMENTATION-HANDOVER.md).** The planning record below is retained as the basis for the owner's subsequent implementation approval; its earlier “no implementation authorised” statements are historical. Production remains unchanged.

**Historical planning-stage record, superseded above.** Prepared 15 December 2026. No application code, public content, metadata, analytics, infrastructure or deployment was changed. VAL-WEB-001 and VAL-WEB-002 remain closed. VAL-WEB-003 is not an implemented or released package.

## Recommendation

Position Shunter as Valeron's flagship industrial work management platform with a clear choice: start with an individual module, or plan a wider adoption across multiple modules. Use the six exact owner-approved names: **Projects; Assets & Maintenance; Workforce; Inventory & Logistics; Documents; Operations**. Lead the practical adoption example with Assets & Maintenance, whose sale/demo availability the owner confirmed, while verifying the exact workflows before publication.

Retain “Enterprise capability. Without enterprise complexity.” and “Built by industry. Designed for industry.” Give each module a distinct discovery strategy, strengthen the existing workforce and shutdown pages, and avoid launching six thin or overlapping pages simply to match the commercial catalogue.

## Review pack

| Deliverable | Record |
|---|---|
| Final implemented candidate, preview, verification and production gate | [IMPLEMENTATION-HANDOVER.md](IMPLEMENTATION-HANDOVER.md) |
| Historical page assessment, recommendation and scope | This document |
| Permanent commercial module and capability register | [SHUNTER-COMMERCIAL-CAPABILITY-REGISTER.md](../SHUNTER-COMMERCIAL-CAPABILITY-REGISTER.md) |
| Ten-part page structure and actual proposed wording | [PROPOSED-PAGE-AND-COPY.md](PROPOSED-PAGE-AND-COPY.md) |
| Keyword strategy, competitor research and six-module landing-page map | [SEO-AND-LANDING-PAGE-STRATEGY.md](SEO-AND-LANDING-PAGE-STRATEGY.md) |
| Current titles, descriptions, canonicals and on-page inventory | [CURRENT-SEO-INVENTORY.md](CURRENT-SEO-INVENTORY.md) |
| Desktop/mobile screenshots, image inventory and capture requirements | [SCREENSHOTS-AND-IMAGERY.md](SCREENSHOTS-AND-IMAGERY.md) |
| Priorities, acceptance criteria and owner decisions | [IMPROVEMENT-REGISTER.md](IMPROVEMENT-REGISTER.md) |
| Read-only browser/crawl evidence | [audit.json](evidence/audit.json), [supplement.json](evidence/supplement.json) |

## Current Shunter page assessment

The page has a coherent visual identity, genuine existing product imagery and clear demo/contact destinations. Its main commercial weakness is buying clarity: a visitor sees broad connected-platform language, five capability groups and a long gallery, but little explanation of which commercial module to start with or which capabilities are ready today. Existing enterprise integration and identity language also exceeds the release evidence available to this website project.

| Area | Assessment | Retain, improve, replace or remove |
|---|---|---|
| Hero / value proposition | Clear platform concept and visible demo CTA; feature-heavy body, no explicit industrial work management category or single-module buying path | **Improve:** flagship/category statement, immediate-problem starting point, modular adoption and a verified workflow image |
| Customer benefits | Benefits are mixed with feature lists; little help choosing the first scope | **Improve:** practical problems, task-linked benefits and honest implementation expectations; no invented savings |
| Modular proposition | “Operations do not happen in modules” can undermine the approved commercial model | **Replace:** explain that operational work connects while adoption can start with one module |
| Module presentation | Five groups: Assets, Workforce, Operations, Information and Intelligence. These do not match the six approved commercial modules | **Replace:** exact six names, distinct customer purpose and evidence-backed availability. Maintenance belongs within Assets & Maintenance; BOM provisionally within Inventory & Logistics |
| Shared capability presentation | Dashboards/reporting appear as an Intelligence group, while document and stock functions are grouped together | **Improve:** Documents is independent; Dashboard, Administration and Master Data are shared, permission/configuration dependent capabilities, not extra modules |
| Product screenshots | Hero dashboard, seven desktop gallery images and an operator image show breadth. Dense desktop screens are hard to read at mobile size; general gallery provenance/current release match is incomplete | **Retain selectively / improve:** authentic current captures tied to a task; full-size access and truthful crops. Keep the two documented historical Workforce captures only with accurate provenance |
| Calls to action | Demo and contact links are prominent and functional; Shunter hero goes to generic `/book-demo` with no Shunter-specific interest | **Retain / improve:** stable enquiry flow and clear module discovery. A bounded interest enhancement requires explicit implementation scope and existing privacy safeguards |
| Desktop presentation | Balanced two-column hero, readable headings and consistent page sections; large detached screenshot gallery lengthens the journey | **Improve:** concise module cards, selected evidence beside benefits, earlier adoption guidance |
| Tablet and mobile | No horizontal overflow at tested widths; stacked layout works. At 390px page height is 12,416px; feature-pill stacks and gallery dominate scrolling | **Improve:** reduce repetition and show useful workflow detail. Do not mistake a long stitched screenshot for a usability pass |
| Implementation / support | Australian support context is useful, but migration, configuration, training, boundaries and rollout steps are not clearly answered | **Retain factual local context / add:** scoped process and FAQs after owner confirms service commitments |
| Security / assurance | Role access, multi-site, audit, integration and identity cards; named Business Central/Entra/MFA claims are not backed by current release evidence here | **Replace or qualify pending evidence:** supported configuration and scoping questions. No certifications, universal audit coverage or no-code role configuration promises |
| Mining use cases | Workforce and shutdown links provide useful specificity; detailed solution pages contain limitations and buyer questions | **Retain / reconcile:** keep URLs and original useful content; verify current functionality and module boundaries |
| Overall sales effectiveness | Strong visual platform introduction, weaker purchase-path and readiness explanation | **Improve:** answer “where do I start, what can I adopt, what is available, what happens next?” before presenting broad architecture |

No existing claim is removed in this planning task. The table records proposed implementation treatment only. No customer names or endorsements are proposed from pilot or development discussions.

## Browser and technical observations

Captured on 15 December 2026 from the public site, with browser third-party requests blocked and no form submissions. Screenshots cover 1440×1000 desktop, 768×1024 tablet, 390×844 mobile and 320×740 narrow mobile. All Shunter images loaded; no horizontal overflow or page-script error was recorded in the crawl. The demo link was exercised with keyboard activation and reached `/book-demo`. Mobile navigation reached Metricz; the existing shared menu remained open after route navigation. This is recorded as a bounded shared-component proposal, not silently fixed.

Automated axe WCAG A/AA checks found **15 color-contrast-failing nodes at each Shunter width**: orange CTA text about 3.58:1, light-section screenshot caption 4.4:1, dark-gallery captions 3.68:1 and footer small text 3.99:1. These are real audit findings, not a full accessibility conformance assessment.

| Performance sample | LCP | CLS | Interpretation |
|---|---:|---:|---|
| Shunter desktop, three runs | Median 0.812s; range 0.648–0.848s | 0 in all samples | Controlled lab baseline |
| Shunter throttled mobile, three runs | Median 2.476s; range 2.392–2.772s | 0 in all samples | Near the 2.5s reference point; preserve performance budget and improve image sizing |
| Workforce solution, one throttled mobile run | 2.244s | 0 | Directional sample only; no overflow or missing image alt |
| Shutdown solution, one throttled mobile run | 2.132s | 0 | Directional sample only; no overflow or missing image alt |

Mobile conditions: 390×844, DPR1, 4× CPU slowdown, 100ms network latency, 200,000 bytes/s download, fresh context/cache disabled. Metrics sampled after network idle plus 1.5 seconds; third parties blocked. No field CWV, real-device INP, conversion improvement or live GA reporting is claimed.

Sixteen sitemap pages returned 200 with one H1 and one canonical each. HTTP, WWW and trailing-slash Shunter variants redirected to HTTPS apex `/shunter`; legacy `/examples` reached `/solutions`. Shunter lacks `og:image` despite the global image endpoint returning 200 PNG. Existing page metadata is frozen in the inventory for future comparison. Search engine indexing and query performance were not independently verified.

## Proposed implementation scope — requires separate approval

1. Refresh `/shunter` with the approved commercial structure, two adoption pathways, evidence-backed copy, concise module discovery, selected genuine screenshots, implementation/assurance answers and FAQs.
2. Review and improve `/solutions/mining-workforce-management` and `/solutions/mining-shutdown-management` only where current release evidence supports the wording. Preserve URLs, useful mining intent, limitations and independent-product boundaries.
3. Consider one new Assets & Maintenance landing page after release evidence and copy approval. The remaining proposed new module URLs stay in the future content plan until ready and differentiated. Workforce initially reuses its existing page; Operations uses the shutdown journey where relevant.
4. Include Shunter-specific metadata/social-image completion, responsive image sizing, alt text, internal links and contrast within the approved page scope. A shared menu/CTA/footer change must be explicitly included and checked across affected pages; it is not automatically authorised by this recommendation.
5. Preserve existing enquiry and analytics contracts. Any new route/interest/event placement must be fixed, allowlisted and regression-tested. No account changes or new streams.

Do not include homepage redesign, unverified Projects functionality, Control Centre, no-code permissions, integrated Reportz, custom timesheet checking, customer-specific development promises, pricing publication, an ROI calculator, other product application changes or infrastructure work. No new public pages or implementation are authorised by the planning instruction.

## Evidence disposition and approval gate

The owner confirmed that v1.3.0 and Package B closure were reported in the separate Shunter development project, but exact final records are unavailable to this website project. **The owner explicitly accepted this gap as non-blocking for planning and a blocker for publishing specific unverified capability claims.** Older November branches must not substitute for current production evidence.

The Search Console workbook is in the owner's separate ChatGPT Library. Its presence locally is unconfirmed and it was not accessible in this review. Use the supplied totals for preliminary planning, with the provenance and limitations recorded. No further source request is needed to complete this planning stage.

The six module names and commercial structure are approved. Detailed feature copy, public availability treatment, new pages, final design and implementation scope remain unapproved. The [prioritised register](IMPROVEMENT-REGISTER.md) identifies decisions and evidence required before implementation/publication. **Stop here at the commercial design and implementation approval gate.**

## Scope verification

Website production remains the recorded VAL-WEB-002 release, commit `3b423733e5931e36c57c394eec0ef249dab750ad`, deployment `dpl_6ososaKa9STVa4N2CecgY5ALEPq4`. The local documentation baseline is `eee74ad8ac3e81786be6cec1dc17d8b4f384fd71`; application paths have no difference from the production commit. This task made documentation/evidence changes only, plus ignored audit tooling within the website workspace. It did not deploy, publish repository changes or alter product applications. Build/lint/application tests and dependency audits were not rerun for this documentation-only planning exercise; previous release results are not relabelled as new VAL-WEB-003 verification.
