# VAL-WEB-003 production release and closure

**CLOSED — 15 December 2026 at 17:55:43.635 AWST (09:55:43.635 UTC).** The owner approved exact candidate `f17c19a` and explicitly confirmed final visual acceptance: “Yes — visual review accepted; deploy if checks pass”. Mandatory pre-production and production checks passed. No application changes were made during release verification. VAL-WEB-001 and VAL-WEB-002 remain closed. **VAL-WEB-004 has not commenced and requires separate scope/content approval.**

## Release identity

| Field | Verified record |
|---|---|
| Public page | https://valeron.com.au/shunter |
| Approved and deployed commit | `f17c19ad3ecc8fdf47640f0bd33380eacae8419c` |
| Production deployment | `dpl_7X2PNqb4ne57AiBhVUtjn9yspgrn`, READY |
| Deployment URL | https://valeron-site-ku9o7jrar-dions-projects-820a4cef.vercel.app |
| Production ready time | **15 December 2026, 17:45:39.181 AWST / 09:45:39.181 UTC** |
| Approved protected preview | `dpl_CP6Poy6WTQPMWWJN2hr6jXft9jUF`, same exact SHA |
| Previous production / rollback commit | `3b423733e5931e36c57c394eec0ef249dab750ad` |
| Retained rollback deployment | `dpl_6ososaKa9STVa4N2CecgY5ALEPq4`, READY |
| Rollback URL | https://valeron-site-f8xdx1jmv-dions-projects-820a4cef.vercel.app |
| Release process | Normal fast-forward `master` from `3b42373` to exact `f17c19a`; existing Git/Vercel integration built with production environment |
| Identity checks | Vercel deployment, project, live-domain CLI inspection and deployment aliases agree; remote `master` equals exact approved SHA |

[Deployment metadata](release-evidence/deployment.json), [domain aliases](release-evidence/aliases.json), [project/protection](release-evidence/project.json), [production and rollback record](release-evidence/production-and-rollback.json). Documentation follow-up is versioned separately and is not a replacement production candidate.

## Commercial and evidence acceptance

The released page retains **Industrial work management. Built around your business.**, both individual-module and whole-business adoption, **Start small. Think big. Scale when you're ready.**, stronger customer benefits, enquiry-led pricing and independent Metricz positioning. All six approved commercial module names remain exact:

| Module | Released public availability disclosure |
|---|---|
| Projects | In development |
| Assets & Maintenance | Available for sale and demonstration |
| Workforce | Demo available · rollout by agreement |
| Inventory & Logistics | Availability by enquiry |
| Documents | Availability by enquiry |
| Operations | Demo available · rollout by agreement |

The introduction and purchasing FAQ confirm available features, dependencies and additional work before commitment. Benefit lines describe customer priorities and module purposes; they do not establish unreleased workflow functionality. Dashboard, Administration and Master Data are shared supporting capabilities. BOM remains provisional within Inventory & Logistics internally and is not advertised as a verified capability. No Control Centre, no-code permissions, advanced Projects scheduling/reporting, integrated Reportz, custom timesheet checking, customer-specific Marlu/APEX functionality, certifications, named integrations, numerical savings or endorsements were introduced. Older November branches were not substituted as production evidence.

The adjacent Workforce screenshot is the unchanged genuine product capture `public/images/shunter/workforce-request.webp`, with synthetic demonstration data and an October 2026 caption. Its source and limitations remain in [landing-page evidence](../../landing-page-evidence.md). Owner visual acceptance covers the crop, placement and final wording. This image is historical evidence, not proof of current v1.3.0 release status. [Final live wording](release-evidence/production/final-wording.txt), [claim treatment](COMMERCIAL-REFINEMENT.md), [permanent capability register](../SHUNTER-COMMERCIAL-CAPABILITY-REGISTER.md).

## Verification results

| Requirement | Result and evidence |
|---|---|
| Candidate and unchanged baseline | Exact SHA confirmed. Local follow-up differs only in documentation. Production was `3b42373` immediately before the authorised push. Homepage source, product image and dependency manifests unchanged from accepted baselines. [Preflight](release-evidence/preflight.json) |
| Build, lint, types, tests | Fresh production build, lint and explicit `tsc --noEmit` exit 0; **29 passed, 0 failed, 0 skipped**. [Build](release-evidence/releaseBuild.txt), [lint](release-evidence/releaseLint.txt), [tests](release-evidence/releaseTests.txt) |
| Protected preview | Exact-candidate evidence passes 16 routes/34 layouts, enquiries, accessibility, navigation, SEO, zero Google requests and valid-preview delivery guard. Owner accepted visually. Protection remains enabled; no public bypass created. [Accepted preview](refinement-evidence/preview/qa.json), [preview supplement](refinement-evidence/preview/supplement.json) |
| Production public pages | All **16 routes return 200**; 15 non-Shunter pages retain baseline main content, title, description, H1, canonical and schema. Shunter content/metadata/schema/OG exactly match accepted preview. No page errors. [Production browser audit](release-evidence/production/qa.json) |
| Responsive and accessibility | **34 layouts**, including Shunter at 1440/768/390/320px, no horizontal overflow. Zero automated Shunter A/AA findings at all four widths. Keyboard CTA, mobile/tablet route and same-route menu closure, Escape/focus, eight FAQs and module links pass. Existing unrelated contrast findings exactly match accepted preview; no whole-site WCAG certification claimed |
| Analytics and attribution | Actual deployed runtime and real Google tag tested with all collection intercepted. **G-SW6LXY29P7 only**; one page view per initial/client/back/forward navigation; six module events once; invalid context omitted; approved UTM source/medium/campaign/content preserved, identifying query/referrer/hash/form values excluded. No additional stream or GTM container. [Site analytics](release-evidence/production-analytics.json), [Shunter analytics](release-evidence/shunter-production-analytics.json) |
| Enquiry integrity | 12 responsive UI cases plus 14 analytics/form cases cover success, failure, network error, honeypot, malformed response, double submission and retry. One request/lead for double submit; retry retains submission key; failed/unaccepted responses do not create leads. Actual production API: invalid request 400, honeypot 200 with no acceptance. Success responses/provider are isolated; no email sent and no newly verified inbox delivery is claimed |
| SEO/social | Standing standard reviewed; unique Shunter title/description, one H1/logical headings, descriptive genuine image alt, correct canonical, parsed Organization/SoftwareApplication schema and social metadata. All 16 pages indexable in sampled responses. Robots and sitemap byte-identical to baseline. HTTP, WWW and trailing slash redirect correctly (308). All Shunter main links resolve, no external HTTP link introduced. OG returns 200 at **1200 × 630**. [SEO supplement](release-evidence/production-supplement.json), [SEO release review](SEO-RELEASE-REVIEW.md) |
| Performance / visual regression | Three matched runs each per environment/width: median LCP approved preview **0.948s desktop / 2.608s throttled mobile**; production **0.868s / 2.692s**; CLS **0** throughout. Mobile difference +84ms/3.2%, within observed run variation; no material regression. Homepage pixel difference 61/9,430,560 desktop and 0/3,233,100 mobile, tolerance 10/channel. Mobile lab median exceeds 2.5s; no field CWV/INP pass claimed. [Comparison](release-evidence/performance-regression.json) |
| Security | Fresh audit **0 critical / 10 high / 7 moderate**; complete advisory objects unchanged from reviewed baseline. No new dependencies or newly exposed flagged operations. Next 16.5.1/sharp 0.35.6/cross-spawn 7.1.2 remediations retained in the exact deployed source. [Audit](release-evidence/security-audit.json), [residual risk review](../SECURITY-REMEDIATION.md) |
| Runtime / identity | Production READY; custom-domain identity independently inspected; scoped runtime error/fatal query returned no groups during the verification window. This is a point-in-time check, not ongoing monitoring. [Runtime result](release-evidence/runtime-errors.txt) |

Legacy validation expectations were corrected for the approved `?interest=shunter` demo URL and standards-compliant relative redirect Location. Reruns pass; these were harness corrections, not application changes. Clean section captures avoid the sticky-header artefact caused by element-only screenshots.

## Production screenshots

| View | Evidence |
|---|---|
| Desktop | [Hero and image](release-evidence/production/shunter-hero-and-image-1440.png), [full page](release-evidence/production/shunter-full-1440.png) |
| Tablet | [Hero and image](release-evidence/production/shunter-hero-and-image-768.png), [six modules](release-evidence/production/shunter-modules-768.png) |
| Mobile | [Hero and image](release-evidence/production/shunter-hero-and-image-390.png), [adoption](release-evidence/production/shunter-adoption-390.png), [full page](release-evidence/production/shunter-full-390.png) |
| Narrow mobile | [Hero and image](release-evidence/production/shunter-hero-and-image-320.png), [modules](release-evidence/production/shunter-modules-320.png) |

Desktop/mobile hero, tablet module grid and mobile adoption/image captures were visually inspected. The owner-accepted native crop retains full-source access and its historical-data caption.

## Accepted exceptions and remaining work

- **R1 remains outstanding:** final Shunter v1.3.0 production manifest, Package B handover and per-capability records. Owner-approved conservative public wording may remain; specific unverified capability claims remain blocked. Product readiness classifications were not promoted by this website release.
- **Security backlog:** 17 existing noncritical package findings remain open under the documented scoped risk review; not declared fixed or risk-free. Reassess when dependencies or usage change.
- **Accessibility backlog:** existing About contrast issues (13 nodes) and five independent solution pages (3 each) remain outside the accepted bounded scope. Shunter and homepage scoped checks pass; findings match the accepted preview.
- **Imagery/social:** accepted historical synthetic-data Shunter crop/provenance retained. The prior VAL-WEB-001 cosmetic generated Open Graph exception remains; dimensions and sharing functionality pass. VAL-WEB-002 homepage image and internal provenance are unchanged, with no public AI caption restored.
- **Measurement:** original Search Console workbook inspection, keyword demand validation, actual indexing/rankings, field performance and processed GA4 reporting remain outstanding. Collection tests prove browser event behaviour, not live Realtime or account attribution. Follow [GA4/Search Console owner actions](../GA4-OWNER-HANDOVER.md), including key-event/linkage and historical privacy review. No live GA4 settings were changed.
- **Future scope:** evidence-led module landing pages, refreshed product captures and business-justification pathways remain separately staged. No new public page or VAL-WEB-004 work was started.

## Rollback and closure

No mandatory acceptance failure or material regression occurred; rollback was not required. Retain `dpl_6ososaKa9STVa4N2CecgY5ALEPq4` / `3b423733e5931e36c57c394eec0ef249dab750ad`. If rollback becomes necessary, use the existing authenticated Vercel process to run `vercel rollback dpl_6ososaKa9STVa4N2CecgY5ALEPq4 --scope team_7hT5ujcaNeaF9sdcjQj2IqXb` from the confirmed project context, then verify domain identity and the same mandatory smoke checks. Do not force-reset Git. Rollback can disable production auto-assignment; explicitly restore the approved promotion process before a subsequent release.

The improvement, capability, SEO, analytics and release registers, project plan and production baseline are updated. Mandatory release criteria are satisfied; residual product evidence and owner reporting work remain explicitly open without preventing closure of this accepted website scope. **VAL-WEB-003 is formally closed.**
