# VAL-WEB-002 implementation review

**Current status: VAL-WEB-002 CLOSED**, released exact 3b423733e5931e36c57c394eec0ef249dab750ad / dpl_6ososaKa9STVa4N2CecgY5ALEPq4 at 15 December 2026, 14:22:33.130 AWST (06:22:33.130 UTC). All mandatory production checks passed; application unchanged from accepted candidate. Standing SEO gate resolved without a material deficiency. [Authoritative handover](PRODUCTION-RELEASE.md).

## Historical implementation record

Earlier status statements below are retained for audit history and superseded by the current release record above.

15 December current status: **3b42373 is approved**, superseding the previous exact-SHA blocker. Fresh build/lint/typecheck, all 26 tests, zero-critical audit and protected preview checks pass. Application, commercial copy and visuals remain unchanged. Deployment awaits the source text/path/link for the newly required standing SEO review; see [current review](STANDING-SEO-REVIEW.md). No further commit approval is required, and production remains unchanged.

Latest release status: **not deployed**. Exact approved 299090c fails lint on archived evidence scripts added after earlier validation. Documentation-only replacement **3b42373** fixes this with identical application files; it requires replacement-SHA approval. [Release gate and current evidence](RELEASE-GATE.md) supersede earlier final-lint/readiness claims for 299090c. Production remains unchanged; package open.

Current candidate update, 14 December 2026: **299090c6d2cda06b3fe572c5f310e3e3da55ec74** removes only the public hero caption at the owner's request. The image and internal provenance remain. Preview: https://valeron-site-luz01831m-dions-projects-820a4cef.vercel.app, deployment **dpl_HmJLpoPFgGMowjj1hjXFmhdY3gjS**. [Refinement record and checks](CAPTION-REFINEMENT.md) supersede the caption/identity statements in the original implementation record below. Production approval is still required.

Status: implementation complete; production approval gate. VAL-WEB-001 remains deployed and closed; VAL-WEB-003 has not commenced.

Application candidate **62970ffa14a62e819f09a97add8964d70e058467**, branch **work/val-web-002-homepage**. Protected preview **dpl_4Ti4EuZkQNAZEL94Doj7P8msRQXY**, READY at **14 December 2026, 14:53:31.210 AWST**: https://valeron-site-cu6jw2cby-dions-projects-820a4cef.vercel.app. Use existing Vercel access. Protection remains enabled; no publicly accessible share link was created.

## Scope and decisions

Eight homepage sections implement the approved commercial sequence: hero, customer benefits, Shunter flagship, commercial value, target industries, founder credibility, independent products and final demo conversion.

The homepage uses navy/white, restrained orange accents, larger type, open layouts and minimal borders. The owner subsequently requested a generated industrial hero scene because no stored photography was available. It is explicitly labelled AI-generated, with full provenance and prompt in [IMAGE-PROVENANCE.md](IMAGE-PROVENANCE.md). The genuine Shunter workforce request capture and existing founder portrait remain unchanged. Synthetic screenshot records are disclosed; no customer evidence or product UI was fabricated.

The existing nav order and links are retained. Homepage-only header/footer colours align with the new design; the footer text colour was darkened after an accessibility check found insufficient contrast. Other routes retain their existing presentation. No material site-wide navigation restructuring occurred.

Commercial value currently links to the existing demo enquiry. Its two-column section can later accommodate approved VAL-WEB-004 resources; there are no inactive controls or claims that resources already exist. Metricz and the other existing products retain independent links and positioning. Mining workforce, shutdown, fleet and other product discovery routes remain accessible.

## Source changes

- app/page.tsx: approved homepage structure and copy; baseline metadata retained.
- app/home.module.css: scoped responsive design and homepage-only header/footer presentation.
- public/images/home/industrial-yard-generated.webp: owner-requested illustrative hero asset.
- lib/analytics-policy.ts: fixed homepage placement allowlist restricted to the homepage path.
- lib/analytics-browser.ts: existing delegated CTA listener adds validated section placement; existing event names and page-view ownership retained.
- tests/analytics-integrity.test.mjs: unsafe placement rejection regression.
- tests/seo-http.test.mjs: homepage discovery/canonical regression.
- docs/website-refresh/: implementation/release/evidence records.

No dedicated product page, other application, dependency manifest/lockfile, form/API implementation, GA account setting or hosting configuration was changed.

## Analytics

G-SW6LXY29P7 remains the sole measurement ID. Existing automatic page views, privacy filtering, campaign attribution and accepted-enquiry deduplication remain intact. New fixed placement values: homepage_hero, homepage_product, homepage_value, homepage_products and homepage_final. Unsupported values and values on other pages fall back to existing behaviour. No DOM text, arbitrary attributes or personal data enter those parameters.

Local tests use production mode with canonical URLs mapped to the local build, while every collection request is intercepted. Forms use isolated mock responses. Protected preview must suppress the tag and real enquiry delivery; live GA reporting is not verified by these checks.

## SEO review

Homepage URL, canonicals, discovery files, structured data and OG implementation remain unchanged. The approved H1 replaces the old capability-led H1. Title and description remain at the baseline in this candidate; a concrete optional metadata proposal is in [SEO-REVIEW.md](SEO-REVIEW.md). No metadata setting is silently included in release approval.

## Verification and handover

Production remains commit cec51d9a2a37f734c20624b65d87dbc7648492a9, deployment dpl_5Vd13DyjDt5QSWeWewoXRu7JjCmi. Production deployment is not authorised by this implementation brief. The final candidate supersedes 56886fc after performance diagnostics found an intrinsic-width image expansion. Explicit width reserves the final image space; no finished-layout redesign was needed.

| Check | Result and evidence |
|---|---|
| Build / lint / TypeScript | All exit 0; [exit record](evidence/check-exits.json) and matching logs. Existing stale Browserslist-data warning retained; no unrelated dependency update |
| Automated tests | 26 passed, zero failed/skipped, including new placement privacy and homepage discovery cases; [log](evidence/tests.txt) |
| Desktop/mobile/accessibility | 1440, 768, 390 and 320px; no overflow, broken images, page errors or axe WCAG A/AA/2.1 AA findings; both hero CTAs visible; keyboard focus/activation and mobile nav pass; [results](evidence/homepage-qa.json) |
| Existing pages | All 16 established public routes return 200; metadata/schema/URLs preserved, 18 non-home screenshots pass comparison; homepage links return 200; homepage-only header styles clear on navigation; [preview results](evidence/preview-remote.json) |
| Enquiries | Production-mode isolated browser matrix covers desktop/mobile success, failure, network, honeypot, malformed acceptance, double submission and retry; other form contexts pass. Preview additionally passes eight mocked form flows and real no-delivery invalid/honeypot/disabled probes. No commercial email sent |
| Analytics | Exactly one initial/client/Back/Forward page view; CTA events once; accepted leads deduplicate; safe attribution retained; identifying URLs/values excluded. New homepage placements verified. Preview has no Google loader, readiness or collection requests. [Browser](evidence/browser-results.json), [extra](evidence/extra-browser.json), [CTA](evidence/homepage-analytics.json) |
| SEO / OG | Baseline metadata/canonicals/schema preserved, sitemap and robots byte-identical, legacy campaign redirects intact, OG 200 PNG at 1200×630. Approved H1 and new commercial copy are intended changes |
| Images | Hero WebP 305,552 bytes, 1122×1402 source; responsive Next Image; existing product/founder images retained and lazy-loaded; caption and alt text present |

The full analytics/enquiry browser matrix ran before the final CSS-only width fix; none of its application code changed. Protected preview layout, routes, enquiries, screenshots and performance were rechecked against the corrected SHA. A harness-only hidden desktop-navigation selector was corrected to restore a desktop viewport before that check; no application navigation defect was found.

Accessibility checks are automated plus focused keyboard review, not a comprehensive assistive-technology certification. Browser performance is synthetic; live GA reporting, real inbox receipt and search indexing/rankings are not established by these checks.

Owner review materials: [before/after screenshot index](SCREENSHOTS.md), [final rendered homepage wording](HOMEPAGE-WORDING.md), [optional metadata proposal](SEO-REVIEW.md), [image and full generation prompt provenance](IMAGE-PROVENANCE.md), [proposed deployment/rollback procedure](RELEASE-PROCEDURE.md), [release register](../RELEASE-REGISTER.md) and [improvement register](../IMPROVEMENT-REGISTER.md).

No blocking imagery or copy requirement remains. A genuine commissioned industrial photo can be considered later, but the owner requested this generated alternative. The visible AI caption, scoped header/footer colours, unavailable-resource replacement with a real demo CTA, and retained metadata are the material design decisions. There are no invented testimonials, customer counts, prices, savings statistics or unavailable downloads.

The previous 17 noncritical security findings and outstanding GA4/account/privacy actions remain in the VAL-WEB-001 register. No dependency upgrade or security-scope expansion occurred in this package.

## Final performance and readiness

Five sequential paired samples per viewport give median LCP **0.82 → 0.95 seconds desktop** and **2.43 → 2.79 seconds mobile** (4× CPU, 1.6 Mbps, 100 ms latency). Final candidate CLS is **0 in every sample**, including the separate screenshot runs. The industrial photo is mobile's LCP element, replacing baseline text; its additional loading cost is explicit. [Full methodology, ranges and limitations](PERFORMANCE.md).

Ready for owner review and production approval of the exact candidate, including the labelled generated image and retained metadata. Implementation and protected-preview criteria are satisfied. This is not a production release or package closure: the brief explicitly requires the production approval gate. After approval, follow the proposed release procedure and mandatory production verification before closing VAL-WEB-002. VAL-WEB-003 remains unstarted.
