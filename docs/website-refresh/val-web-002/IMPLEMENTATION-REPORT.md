# VAL-WEB-002 implementation review

Status: implementation complete; final build and protected-preview verification in progress. Stop at the production approval gate. VAL-WEB-001 remains deployed and closed; VAL-WEB-003 has not commenced.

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

Final results, preview identity, screenshot index and performance comparison will be appended after verification. Production remains commit cec51d9a2a37f734c20624b65d87dbc7648492a9, deployment dpl_5Vd13DyjDt5QSWeWewoXRu7JjCmi. Production deployment is not authorised by this implementation brief.

The previous 17 noncritical security findings and outstanding GA4/account/privacy actions remain in the VAL-WEB-001 register. No dependency upgrade or security-scope expansion occurred in this package.
