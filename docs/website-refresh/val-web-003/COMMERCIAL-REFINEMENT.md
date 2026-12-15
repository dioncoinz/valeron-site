# VAL-WEB-003 — commercial messaging refinement

**Current disposition: VAL-WEB-003 CLOSED and deployed**, 15 December 2026, 17:45:39.181 AWST. Exact approved commit f17c19ad3ecc8fdf47640f0bd33380eacae8419c / production dpl_7X2PNqb4ne57AiBhVUtjn9yspgrn; final owner visual acceptance confirmed. [Authoritative production handover](PRODUCTION-RELEASE.md), [standing SEO release review](SEO-RELEASE-REVIEW.md). The planning/candidate statements below are historical and superseded where approval, production or current status is discussed. Product capability evidence and separately staged pages remain outstanding. VAL-WEB-004 has not commenced.

15 December 2026. The owner accepted the layout, branding, palette and six-module structure, and authorised a focused commercial-copy revision with genuine product imagery next to the hero. Production remains unapproved. This record supersedes the earlier candidate's copy acceptance items; the earlier implementation handover remains the historical verification record.

## Changes and claim boundaries

The hero headline is unchanged: **Industrial work management. Built around your business.** The supporting statement **Start small. Think big. Scale when you're ready.** is added to the existing adoption section. Individual-module adoption now offers a focused first step; whole-business adoption explains a wider plan delivered in manageable stages. Module cards use a bold customer-benefit line followed by a short purpose description. Repeated development/verification terminology is removed from customer copy.

| Module | Benefit line | Concise purchasing disclosure |
|---|---|---|
| Projects | Clearer ownership. Better project visibility. | In development |
| Assets & Maintenance | Put equipment priorities in focus. | Available for sale and demonstration |
| Workforce | Match the people to the work. | Demo available · rollout by agreement |
| Inventory & Logistics | A clearer picture of what the job needs. | Availability by enquiry |
| Documents | Useful information, closer to the work. | Availability by enquiry |
| Operations | Keep daily work moving. | Demo available · rollout by agreement |

These are customer priorities and module purposes, not new assertions about delivered workflows. Projects retains its development label. Workforce/Operations demonstrations do not establish unrestricted rollout readiness. Inventory & Logistics/Documents availability remains by enquiry. The module introduction and purchasing FAQ explain that available features, dependencies and any additional work must be agreed before commitment. Documents remains independent; Dashboard, Administration and Master Data remain shared. No integration, automation, certification, saving, customer endorsement or unverified released capability has been added. The missing v1.3.0/Package B evidence requirement remains unchanged in the permanent capability register.

Implementation/support and assurance wording now explains the buying process and matters to agree in the proposal. It promises no new service level, included service or security control. Pricing remains enquiry-led. Metricz and other products remain independent.

## Genuine product imagery

The existing genuine `public/images/shunter/workforce-request.webp` image is reused without alteration, with the same native-scale CSS crop and full-image link. Its existing approval basis is the website's synthetic-data imagery and the owner's instruction to use genuine screenshots. [Provenance](../../landing-page-evidence.md) records a real persisted Workforce test; it is not a new production capture or customer evidence.

The existing image section is moved immediately after the hero, rather than adding a duplicate image or redesigning the hero. Its public caption is now **Shunter Workforce candidate review. Synthetic demonstration data, October 2026.** The date and synthetic-data label preserve context without exposing internal release-verification language. The existing fixed-height crop reserves space; eager loading suits the new position. The page's accepted section grids, palette and spacing remain, with only benefit/supporting-statement text emphasis added.

## Preservation and verification

Only `app/shunter/page.tsx` and its scoped stylesheet are changed in the application. Title, description, canonical, JSON-LD, OG/Twitter metadata, image bytes, six module identifiers, analytics placements, CTA destinations, GA4 G-SW6LXY29P7 and enquiry code are unchanged. No new route, dependency, shared component or production setting is introduced.

The revised candidate is **f17c19ad3ecc8fdf47640f0bd33380eacae8419c**. [Open protected preview](https://valeron-site-ez5s2sqga-dions-projects-820a4cef.vercel.app/shunter), requiring normal authorised Vercel access. Deployment **dpl_CP6Poy6WTQPMWWJN2hr6jXft9jUF** is READY with the exact Git SHA, since **15 December 2026, 17:11:10.133 AWST** (09:11:10.133 UTC). [Deployment record](refinement-evidence/deployment.json). The prior candidate for comparison is **1799db811e117a344cafc981501ff0e9d1b4a727** / **dpl_2T7yXo6Mbq3hK8EUHY9UVW1t1iYr**. Its accepted design is preserved. Production remains **3b42373** / **dpl_6ososaKa9STVa4N2CecgY5ALEPq4**, also the rollback reference for any later authorised VAL-WEB-003 release.

**Gate: revised commercial acceptance and explicit production approval. No production deployment authorised or performed. No VAL-WEB-004 work.**

## Revised acceptance evidence

| Check | Result |
|---|---|
| Build / lint / typecheck | Pass; final production build passes TypeScript, plus explicit `tsc --noEmit` |
| Automated tests | **29 passed, 0 failed, 0 skipped** against the local production build |
| Protected preview | **16 public routes / 34 responsive layouts**; HTTP 200 and no page errors |
| Shunter responsive / accessibility | **320, 390, 768 and 1440px**; no horizontal overflow; **0 automated A/AA violations** at every width; existing mobile menu/keyboard behaviour passes |
| Availability and benefit copy | Exact six names and material labels retained; required supporting statement present; screenshot section immediately follows hero |
| SEO preservation | Shunter title, description, canonical, H1, schema and OG metadata exactly match prior candidate; all other public-page content/metadata unchanged; sitemap/robots unchanged; OG 200 at 1200 x 630 |
| Enquiries | 12 isolated browser scenarios pass; actual validation=400, honeypot=200/accepted false, preview delivery guard=503; no email sent |
| Analytics | **0 Google requests on preview**; isolated production-path test confirms six module interactions once, safe context, single page views and one request/lead on double submission; G-SW6LXY29P7 unchanged |
| Security | Same-day audit reused: **0 critical, 10 high, 7 moderate**; no dependency/package-lock change |
| Existing backlog | Unrelated About and five solution-page contrast findings remain unchanged; detailed product release evidence and owner GA/GSC checks remain outstanding |

[Checks](refinement-evidence/checks/results.json), [browser results](refinement-evidence/preview/qa.json), [intercepted analytics](refinement-evidence/analytics.json). Existing automated tests are reused; no content-mirroring unit tests were added for this copy revision. The analytics harness executes actual current source with all collection intercepted, not live reporting. No full manual WCAG certification or inbox-delivery claim.

## Before-and-after screenshots and wording

The comparison is against the owner-accepted **1799db8** layout candidate, not the earlier production design.

| View | Before | Revised |
|---|---|---|
| Desktop hero / adjacent image | [Before](implementation-evidence/preview/shunter-hero-1440.png) | [Revised hero and image](refinement-evidence/preview/shunter-hero-and-image-1440.png) |
| Mobile hero / adjacent image | [Before](implementation-evidence/preview/shunter-hero-390.png) | [Revised hero and image](refinement-evidence/preview/shunter-hero-and-image-390.png) |
| Complete desktop | [Before](implementation-evidence/preview/shunter-full-1440.png) | [After](refinement-evidence/preview/shunter-full-1440.png) |
| Complete mobile | [Before](implementation-evidence/preview/shunter-full-390.png) | [After](refinement-evidence/preview/shunter-full-390.png) |
| Module cards | [Before desktop](implementation-evidence/preview/shunter-modules-1440.png) | [After desktop](refinement-evidence/preview/shunter-modules-1440.png), [mobile](refinement-evidence/preview/shunter-modules-390.png) |
| Adoption message | [Before mobile](implementation-evidence/preview/shunter-adoption-390.png) | [After desktop](refinement-evidence/preview/shunter-adoption-1440.png), [mobile](refinement-evidence/preview/shunter-adoption-390.png) |

[Final commercial wording, including expandable FAQ answers](refinement-evidence/preview/final-wording.txt). The exact benefit lines and concise disclosures are also tabulated above. All image files remain genuine and unchanged; screenshot presentation uses the existing documented crop.

The final performance/protection comparison is recorded below. Application commit remains `f17c19a`; subsequent evidence and register changes are documentation only. The existing [production and rollback procedure](IMPLEMENTATION-HANDOVER.md#production-and-rollback-procedure--not-executed) applies only after separate production approval of the exact candidate.

## Performance, protection and final disposition

Matched previous/revised protected-preview runs used the same Chrome workstation, three fresh contexts per environment/device, cache disabled and analytics/third-party requests blocked. Mobile used 4x CPU, 100ms latency and 200,000 bytes/s. [Full results](refinement-evidence/performance-regression.json).

| Metric | Previous preview | Revised preview |
|---|---:|---:|
| Median desktop LCP | 0.836s | **0.832s** |
| Median throttled-mobile LCP | 2.324s | **2.432s** |
| CLS across all runs | 0 | **0** |
| Desktop page height | 6,674px | 6,648px |
| Mobile page height | 11,174px | 11,082px |

Moving the genuine image next to the hero and loading it eagerly increases the initial image work. Mobile median LCP increased by 108ms (4.6%); desktop remained effectively unchanged. No material performance regression or layout shift was found in this lab sample. These measurements do not establish field Core Web Vitals or INP. Homepage pixel comparison found only 155/9,430,560 pixels on desktop (0.00164%) and 45/3,233,100 on mobile (0.00139%) above the channel tolerance of 10, with unchanged dimensions/content and no material visual change.

At **15 December 2026, 17:16:15 AWST**, production still points to **3b42373 / dpl_6ososaKa9STVa4N2CecgY5ALEPq4**, READY with apex/www aliases. Vercel SSO remains enabled for `all_except_custom_domains`. The protected preview uses the existing authorised access mechanism; no protection or analytics account setting was changed. [Final protection/redirect checks](refinement-evidence/preview/supplement.json) record the unauthenticated access gate, expected preview noindex and preserved redirects.

**Result: revised implementation and verification complete. Ready for commercial acceptance of candidate f17c19a and separate explicit production approval.** Review the benefit wording, concise purchasing disclosures and the existing genuine screenshot's new position/caption. The accepted layout, colour palette, six-module structure and hero headline remain. Detailed unverified capability claims are still withheld. No production deployment or VAL-WEB-004 work occurred.
