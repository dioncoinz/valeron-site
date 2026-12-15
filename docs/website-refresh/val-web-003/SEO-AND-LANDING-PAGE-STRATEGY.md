# VAL-WEB-003 — SEO and landing-page strategy

**Current disposition: VAL-WEB-003 CLOSED and deployed**, 15 December 2026, 17:45:39.181 AWST. Exact approved commit f17c19ad3ecc8fdf47640f0bd33380eacae8419c / production dpl_7X2PNqb4ne57AiBhVUtjn9yspgrn; final owner visual acceptance confirmed. [Authoritative production handover](PRODUCTION-RELEASE.md), [standing SEO release review](SEO-RELEASE-REVIEW.md). The planning/candidate statements below are historical and superseded where approval, production or current status is discussed. Product capability evidence and separately staged pages remain outstanding. VAL-WEB-004 has not commenced.

**Planning proposal, 15 December 2026.** Applies the [standing SEO standard](../SEO-STANDARD.md). No public page, title, description, canonical, indexing rule or sitemap has been changed. Commercial module names follow the owner's approved six-module structure; all functionality is governed by the [capability register](../SHUNTER-COMMERCIAL-CAPABILITY-REGISTER.md).

## Evidence and search baseline

The owner supplied these totals for `valeron.com.au-Performance-on-Search-2026-12-13.xlsx`, covering **12 September–11 December 2026**:

| Metric | Owner-reported baseline |
|---|---:|
| Search impressions | 2,138 |
| Organic clicks | 20 |
| CTR | 0.94% |
| Average position | 28.8 |
| Australian impressions | 1,627 |
| Mining workforce page impressions | 1,286 |
| Mining shutdown page impressions | 274 |

The workbook was not located within the website repository or available connected-document searches. These are **owner-reported totals, not independently inspected workbook findings**. Query, device, page-click and filter breakdowns remain unavailable. The existing SEO-BASELINE.md is technical metadata/crawl evidence, not Search Console performance data. Do not infer query rankings, demand, competition, conversions or individual-page CTR from these totals. Page and property aggregation may differ.

The owner confirmed that the original workbook is held separately in the ChatGPT Library and authorised these supplied totals for preliminary planning. Its local availability remains unconfirmed; the workbook was not inspected. This gap is non-blocking for planning.

Planning inference: preserve and strengthen the established workforce and shutdown URLs before creating competing pages. The workforce impression count makes that page a sensible early review priority, but it does not prove commercial conversion or the demand for a new broad Workforce landing page.

When the workbook arrives, confirm Search type and reporting filters; separate branded/nonbranded queries; group query intent by page; inspect clicks/impressions/CTR/position by country and device; check which queries are shared across URLs; compare equivalent periods after release. Record date range and exclusions. Link with organic landing-page traffic and accepted enquiries only where GA evidence is actually available. Do not modify live account settings.

## Current website findings

Fresh evidence: [rendered crawl and screenshots audit](evidence/audit.json), [technical supplement](evidence/supplement.json), [exact metadata inventory](CURRENT-SEO-INVENTORY.md). Sixteen sitemap pages returned HTTP 200, each with one H1 and one canonical. No robots meta or X-Robots-Tag exclusion was observed. All extracted HTTP links and fragment targets passed; no external HTTP destination was present in the captured anchor set. Email delivery was not tested. This verifies crawlability in the sample, not actual Google indexing.

| Area | Finding | Proposed disposition |
|---|---|---|
| Shunter primary topic | Title is “Shunter Operational Management Platform”; H1 is “One connected platform for operational work.” Neither clearly leads with industrial work management | Use brand + industrial work management in a unique title and a natural H1; do not duplicate the company homepage's broader topic |
| Shunter description | A broad feature list including areas whose current readiness is unverified | Replace with accurate modular buying proposition; no unsupported breadth |
| Workforce page | Strong exact-topic title/H1, workflow sequence, two historically evidenced screenshots, limitations and FAQs | Retain URL and useful workflow detail; reconcile with current production boundaries, exact Workforce module name and adoption model |
| Shutdown page | Clear mining shutdown title/H1 and practical scope/readiness/approval sequence | Retain URL; verify every capability and relationship to Projects, Operations and Workforce; no inferred advanced project engine |
| Other solution pages | Distinct Inspectz, Requestz, Timesheetz, Logz and custom-services intent | Retain independent products and URLs. Do not rename these as Shunter modules or duplicate their content |
| Heading hierarchy | Shunter and the two relevant solution pages have one H1 with logical H2/H3 sequences | Preserve hierarchy; use exact commercial module names as card H3s under one module H2 |
| Internal links | Shunter links to workforce and shutdown but offers little module-level discovery | Add descriptive links to approved module destinations; reciprocal links to `/shunter`; avoid links to absent pages |
| Duplicate content | No duplicate title/description or identical whole-page main text in the sitemap sample; shared templates/navigation are expected | Prevent new intent duplication rather than rewriting all shared components. Actual keyword cannibalisation needs query-level GSC data |
| Indexability | Apex canonicals; sitemap includes existing routes; robots allows `/` and excludes `/api/` | Retain exact indexed URLs and self-canonicals; add only approved, useful new pages to sitemap |
| Structured data | Shunter has parseable Organization + SoftwareApplication JSON-LD; relevant solution pages have Organization, Service and BreadcrumbList | Align descriptions with verified content. Parseability is not rich-result eligibility or a full external validator result. Validate schema again on the implementation candidate; no fabricated offers, ratings or certifications |
| Open Graph | `/shunter` has OG title/description/URL but **no og:image**; root image endpoint is a separate check | Explicitly supply an approved image in the future Shunter metadata. Check absolute URL, image response, dimensions and social readability; do not assume a working endpoint means the page advertises it |
| Image optimisation | WebP, responsive Next image URLs, reserved ratios; desktop gallery cards displayed about 578px wide request 1200px variants at DPR1 | Match `sizes` to actual layout, retain sharp text and avoid over-downloading; test DPR1 and DPR2 in implementation |
| Image meaning | Current alt labels identify screens but rarely explain the workflow; gallery detail is tiny on mobile | Describe the actual task shown, use approved crops/full-size links and adjacent useful text; no keyword stuffing |
| Mobile UX | No Shunter horizontal overflow at 320/390/768/1440px; small UI text and long page; 15 contrast-failing nodes per tested width | Improve within approved scope. Existing shared mobile menu stays open after navigation; separately approve a bounded shared fix and regress other pages |
| Performance | Shunter lab median LCP 0.812s desktop / 2.476s throttled mobile; all six sampled CLS values 0 | Baseline only. Mobile runs ranged 2.392–2.772s. Third-party blocking, short observation and synthetic device conditions limit conclusions; field CWV/INP not verified |

Do not claim an SEO release pass for an unimplemented candidate. Missing image metadata, capability accuracy and proposed-page readiness must be addressed in future acceptance. Existing shared contrast/navigation findings remain visible in the improvement register.

## Keyword and dedicated landing-page strategy: all six modules

Terms below are commercially relevant hypotheses supported by website context and limited primary-source research. **No search volumes, keyword difficulty, paid-tool estimates or ranking forecasts are available.** Validate against the actual query export and further market research before committing to additional pages.

| Exact commercial module | Audience / intent | Primary term hypothesis | Secondary terms / boundaries | Existing versus proposed destination and publication gate |
|---|---|---|---|---|
| Projects | Industrial project coordinators evaluating project-work coordination | industrial project management software | industrial project coordination software; project work tracking. Do not target advanced CPM, resource levelling or P6 replacement without evidence | **Future dedicated `/shunter/projects`**, held while in development/validation. Existing shutdown page remains a specific cross-module use case, not proof of Projects release. No new Projects page in the initial implementation recommendation |
| Assets & Maintenance | Equipment operators, maintenance contractors and fleet owners seeking physical asset/maintenance control | industrial asset maintenance software | asset management software; equipment maintenance management software; fleet maintenance software; inspections/defects. Avoid IT/financial asset-management ambiguity | **Prioritise proposed `/shunter/assets-maintenance`** after capability verification and copy approval. Maintenance/prestarts/defects initially sections on this page. Existing Inspectz prestart page stays independent; it is not a substitute Shunter module page |
| Workforce | Mining service contractors, workforce/mobilisation coordinators and labour-hire operations seeking people/readiness/assignments | mining workforce management software | workforce management software for mining; workforce mobilisation software; labour hire workforce coordination. Exclude payroll/recruitment/FIFO-travel promises | **Reuse `/solutions/mining-workforce-management` as the initial dedicated discovery destination for Workforce.** Retain mining focus and URL. A future `/shunter/workforce` needs distinct cross-industry evidence and search intent; do not create a parallel page now |
| Inventory & Logistics | Industrial stores, maintenance and logistics coordinators evaluating parts/stock information | industrial inventory management software | spare parts inventory software; maintenance inventory software; industrial stock control. BOM terminology conditional on verification; no transport optimisation, full WMS or ERP assumption | **Future dedicated `/shunter/inventory-logistics`**, held for production and commercial readiness. `/solutions/tool-equipment-tracking` is Logz's custody/movement use case; do not convert it into this module |
| Documents | Operational document owners and supervisors evaluating controlled instructions and access | operational document management software | document control software for industry; controlled procedures software; work instruction management. “Document control” requires verified revision/approval behaviour | **Future dedicated `/shunter/documents`**, independent module. No directly equivalent existing landing page; build only after lifecycle capability, entitlement/dependencies and independent offer are confirmed |
| Operations | Industrial planners, dispatchers and supervisors evaluating daily work/resource coordination | industrial operations management software | operational work coordination software; resource allocation software, if verified. Distinguish daily execution from Projects lifecycle and Shunter platform overview | **Reuse `/solutions/mining-shutdown-management` for the existing shutdown journey now; future `/shunter/operations` for distinct general operational workflows.** Do not rename the shutdown page as Operations or imply every shutdown feature belongs solely to it. New module page waits for evidence and content differentiation |

Recommended discovery destinations do not imply a new URL for every module immediately. Each module has its own SEO content brief and decision gate. Reusing a specific solution page is appropriate while it serves the audience; a later broad module page must answer different purchasing questions with original evidence.

## Platform, use-case and independent-product boundaries

| Page / route | Search role and action |
|---|---|
| `/` | Valeron company and Australian industrial software; preserve approved homepage scope |
| `/shunter` | Shunter brand + industrial work management software; platform, six-module model and adoption choices |
| `/solutions/mining-workforce-management` | Workforce mining use case and initial module discovery destination; retain relevant mining search terminology |
| `/solutions/mining-shutdown-management` | Cross-module shutdown coordination intent; preserve. Verify scope boundaries before strengthening functional claims |
| `/solutions/digital-prestart-fleet-management` | Inspectz; digital prestarts/fleet. Shunter Assets & Maintenance should explain its distinct platform context without copying this page |
| `/solutions/contractor-mobilisation` | Requestz; client/vendor nomination and mobilisation workflow. Shunter Workforce focuses on personnel requirements/readiness/assignments |
| `/solutions/mining-timesheet-labour-capture` | Timesheetz; labour capture. Do not claim custom timesheet checking is released in Shunter |
| `/solutions/tool-equipment-tracking` | Logz; equipment custody/issue/return. Inventory & Logistics should address verified stock/material intent, not mirror Logz |
| `/solutions/custom-mining-software`, `/custom-solutions` | Bespoke services; not catch-all Shunter module landing pages |
| `/metricz` | Independent SAP maintenance analytics. No Shunter integration or bundled Reportz/Metricz claim |
| Future business justification | Distinct evidence-led industrial software business case intent; separate scope, no invented savings or unavailable calculator |

Keep useful cross-links between distinct products, with explicit product names and no implied integration. Do not use cross-canonicals between genuinely different pages to hide content duplication. Merge or avoid overlapping proposals before publication; preserve existing URLs unless a separately reviewed redirect plan is necessary.

## Proposed on-page metadata and headings

These are review drafts, **not approved or implemented metadata**. Final descriptions must be checked against release evidence and the page's exact content. Titles shown are the intended final rendered titles; avoid doubling the Valeron template suffix.

| Page | Proposed title | Proposed H1 | Draft meta description |
|---|---|---|---|
| Shunter | Industrial Work Management Software \| Shunter \| Valeron | Industrial work management. Start with the module you need. | Explore Shunter, Valeron's industrial work management platform. Discuss an individual module or a wider operational scope and book a practical demo. |
| Projects — held | Industrial Project Management Software \| Shunter \| Valeron | Projects for industrial work | Discuss industrial project coordination with Valeron. Confirm Shunter Projects availability, supported workflows and implementation scope. |
| Assets & Maintenance — conditional | Asset & Maintenance Management Software \| Shunter \| Valeron | Assets & Maintenance for industrial equipment | Explore Shunter Assets & Maintenance for industrial equipment. Discuss asset records, maintenance and field checks with Valeron. |
| Workforce — existing URL | Mining Workforce Management Software \| Shunter \| Valeron | Mining workforce management software | Discuss workforce requirements, readiness and assignments with Shunter Workforce. See the mining use case and confirm your implementation scope. |
| Inventory & Logistics — held | Industrial Inventory Management Software \| Shunter \| Valeron | Inventory & Logistics for industrial operations | Discuss parts, stock and operational logistics with Valeron. Confirm available Shunter Inventory & Logistics capabilities and implementation scope. |
| Documents — held | Operational Document Management Software \| Shunter \| Valeron | Documents for operational teams | Explore the scope of Shunter Documents for operational teams. Discuss available document workflows, access requirements and implementation. |
| Operations — held new page | Industrial Operations Management Software \| Shunter \| Valeron | Operations for industrial work coordination | Discuss operational work and resource coordination with Valeron. Confirm the available Shunter Operations workflows for your business. |

The held-page metadata must not be published as thin availability/enquiry pages. Once readiness is established, replace provisional language with specific, verified customer value and substantial original content. Retain the shutdown page's accurate existing title/H1 unless its separately approved copy review identifies a clear improvement.

## Keyword and competitor research

Research performed 15 December 2026 using public search and primary vendor/product documentation. Queries included industrial work management software Australia; mining workforce management software contractor mobilisation Australia; equipment maintenance software/digital prestarts; document control; industrial inventory; project scheduling. Search results are discovery evidence, not an Australian Google ranking study. Vendor claims were observed, not independently product-tested. No competitor volume, traffic, pricing, security or savings comparison is asserted.

| Primary source | Observed commercial/search pattern | Planning inference for Shunter |
|---|---|---|
| [Assignar feature page](https://assignar.com/feature/) | Groups construction operations around crew/equipment, scheduling, field activity and reporting, with feature links and role-based journeys | Use benefits, concrete tasks and module discovery. Do not imply feature parity or copy its claims |
| [MEX maintenance FAQ](https://mex.zendesk.com/hc/en-us/articles/34047980019469-Maintenance-Software-FAQ) | Explains asset/maintenance context, separately packaged inventory and practical implementation/import questions | Clearly explain module boundaries and buyer implementation questions. Do not inherit its ROI or setup claims |
| [Scope Systems mining workforce article](https://scopesystems.com.au/mining-workforce-management-software/) | Covers a broad mining workforce category, including competencies, mobilisation, rosters and travel | The search category can imply more than Shunter's verified scope. Be explicit about assignment/readiness boundaries; do not promise travel, fatigue or payroll |
| [Oracle P6 Professional introduction](https://docs.oracle.com/cd/G48902_01/English/User_Guides/p6_pro_user/introducing_primavera_project_management.htm) | Describes project structures, CPM scheduling and resource levelling | Projects and shutdown searches can imply advanced planning. Avoid P6-replacement positioning unless supported by future evidence |
| [Pronto Xi inventory overview](https://engage.pronto.net/hubfs/Pronto%20Xi%20Overviews/Distribution/Pronto-Xi-780-Inventory-overview.pdf) | Describes inventory in a wider purchasing/manufacturing and warehouse context | Give Inventory & Logistics a precise stock/material scope. Do not infer ERP, manufacturing or logistics breadth from the module name |
| [Ideagen document control page](https://www.ideagen.com/solutions/quality/document-control-system) | Positions document control around versions, approvals and auditability | Documents needs evidence for its lifecycle and control claims, not just a screenshot of a document list. No borrowed certifications, AI claims or results |

These sources support vocabulary and buying-question hypotheses, not proof of search demand or Shunter capabilities. Broader cross-industry keyword validation remains outstanding. Proposed keyword ownership should be revisited after the export is inspected, without automatically creating six new pages.

## Implementation acceptance and measurement

For every modified or new page: approve audience/intent and distinct keyword ownership; verify title/description/H1/hierarchy; check natural wording, alt text, internal links, commercial accuracy and nonduplication. Validate canonical, indexability, sitemap, robots, HTTP status, redirects/WWW consistency, applicable structured data, social metadata, image optimisation and mobile performance. Test all new links and fragment targets, keyboard navigation and readable contrast. Record lab conditions and field-data limitations.

Preserve **G-SW6LXY29P7**, URL/privacy allowlists, one eligible page view per navigation and one lead per accepted enquiry receipt. A future new route or interest must be reviewed against existing analytics allowlists; it must not silently bypass privacy safeguards. Account-level organic reporting and key-event/GSC linkage remain owner checks. Establish a dated pre-release baseline, then review comparable 28-day and longer periods; with low click counts, avoid attributing every fluctuation to the page change.
