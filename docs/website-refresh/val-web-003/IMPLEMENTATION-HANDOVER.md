# VAL-WEB-003 — implementation and acceptance handover

**Implementation authorised for protected preview only, 15 December 2026. Production approval pending.** This record supersedes the planning-only status in the earlier review pack; planning evidence remains historical. No VAL-WEB-004 work is authorised or commenced.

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

Shunter and homepage automated contrast checks pass at tested sizes. Existing About-page contrast findings (13 nodes) and breadcrumb/eyebrow findings on five independent solution pages (3 nodes each) remain outside the scoped redesign; these are not presented as whole-site accessibility conformance. The modified shared controls introduce no new finding in the local pass. Full protected-preview results and performance comparison must be recorded before handing over the final candidate.

Analytics browser verification executes the current source under an intercepted production origin with real Google tag execution and **all collection intercepted**. Six module events each emitted once; unsafe module/placement values were omitted; entry and demo navigation emitted one page view each; a double submission produced one request and one Shunter `generate_lead`. The candidate's preview build omits analytics, so the isolated harness installs the same source explicitly for the production-path check. Existing account reporting and real provider/inbox delivery are not claimed.

Dependency audit: **0 critical, 10 high, 7 moderate**; advisory details unchanged from the closed VAL-WEB-002 review. No dependency upgrade. Retain the existing [security remediation/backlog](../SECURITY-REMEDIATION.md) and [owner account checks](../GA4-OWNER-HANDOVER.md).

## Production and rollback procedure — not executed

Current production is **3b423733e5931e36c57c394eec0ef249dab750ad / dpl_6ososaKa9STVa4N2CecgY5ALEPq4**, verified READY with production aliases; it is the rollback target for a future VAL-WEB-003 release. Use the existing authenticated `valeron-site` Vercel project and production branch `master`; preview protection remains enabled. Account and team identifiers are not required in this handover.

After commercial acceptance and explicit production approval of the exact candidate: confirm unchanged/understood production baseline, current mandatory checks and residual risk; fast-forward the production branch through the existing Git/Vercel process to the approved commit. Verify exact deployed identity, all public routes, responsive/navigation behaviour, isolated enquiry integrity, analytics measurement/privacy/deduplication, social image, sitemap/robots/canonicals and performance. Do not promote a preview under the assumption that it is an identical production-environment build. Record release/deployment time and evidence, then close the package only after mandatory production acceptance passes.

If mandatory production checks fail or a material regression occurs, restore **dpl_6ososaKa9STVa4N2CecgY5ALEPq4** through the existing Vercel rollback process and verify restored identity, availability, navigation, enquiries, analytics and SEO. Record failure/restoration and account for Vercel rollback's effect on automatic domain assignment before any later release.

**Current gate: protected-preview verification and final candidate identity to be appended; production deployment is not authorised.**
