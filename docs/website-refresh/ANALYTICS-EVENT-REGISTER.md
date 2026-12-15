# Analytics event register

## VAL-WEB-002 deployed addendum — 15 December 2026

The verified homepage candidate extends only the existing `placement` parameter with `homepage_hero`, `homepage_product`, `homepage_value`, `homepage_products` and `homepage_final`. Values are an explicit allowlist, accepted only on `/`; header/mobile_nav/footer precedence is preserved and unknown values fall back to body. The same delegated listener owns CTA events. Event names, products, automatic page views, accepted-enquiry receipt deduplication and G-SW6LXY29P7 are unchanged. Homepage product demo links remain product=valeron under existing path classification; placement distinguishes section context.

[CTA evidence](val-web-002/evidence/homepage-analytics.json) verifies seven section links emit once and arbitrary personal-looking placement values are rejected. [Browser regression](val-web-002/evidence/browser-results.json) covers page views, navigation and enquiry success/failure/deduplication; [extra contexts](val-web-002/evidence/extra-browser.json) covers other forms and privacy paths. Preview suppresses Google scripts and collection; test hits in local production mode are intercepted. These additions are now deployed at 3b423733e5931e36c57c394eec0ef249dab750ad. [Production CTA checks](val-web-002/release-evidence/production-cta.json) verify all seven cases once; [production analytics/enquiry matrix](val-web-002/release-evidence/production-analytics.json) verifies navigation, privacy and 14 form scenarios. Test collection was intercepted; this does not verify live GA reporting.

## VAL-WEB-001 deployed contract

14 December 2026. Deployed production release; live account settings unchanged. [Production matrix](release-evidence/production-analytics.json) confirms event emission/privacy and [controlled enquiry](release-evidence/production-enquiry.json) confirms acceptance/replay. Test collection was intercepted; GA account results remain owner checks. Implementation evidence: [browser scenarios](implementation-evidence/browser-results.json), [additional contexts/privacy](implementation-evidence/extra-browser.json), [enquiry tests](implementation-evidence/tests.txt).

| Event | Sole owner / trigger | Safe fields and status |
|---|---|---|
| page_view | Existing Google automatic initial/history measurement | Sanitised location/referrer; one initial/client/Back/Forward view; no custom duplicate |
| generate_lead | Client after confirmed provider receipt, deduplicated | form_name, page_path, product, optional solution_interest; no receipt sent; invalid/bot/failure/malformed emit none |
| demo_cta_click | Delegated native link activation targeting internal /book-demo | cta_id=book_demo, placement, product, page_path, destination_path; includes nav CTA |
| product_cta_click | Internal product exploration outside nav/footer; excludes demo | cta_id=explore_product, placement/product/page_path/destination_path |
| form_start | Existing enhanced measurement only | Stable form ID/name/action and field metadata, no typed values; observed once per form document; no custom duplicate |
| form_submit | Existing enhanced measurement only | Interaction only; never commercial acceptance |
| outbound_product_click | Dormant approved-origin map, currently empty | Future cta_id=open_product, destination_host, page_path, placement, product; no current link exists to trigger or validate |
| file_download | Future approved commercial resource; not implemented | Choose one owner; resource_id/product/page_path, no customer-specific URL; screenshots are not commercial resources |
| roi_calculator_used | Future valid completed calculation; not implemented | calculator_id/product/page_path; separate privacy review of inputs/results |

Form names remain demo_request/contact_enquiry. Interests remain mining-workforce-management, mining-shutdown-management, sap-maintenance-analytics. Products: shunter, metricz, inspectz, requestz, timesheetz, logz, custom, valeron. Placements: header, mobile_nav, body, footer. Source policy is authoritative. Native keyboard activation generates a click. No names, emails, phone, company, message, click text, errors, raw query/referrer or user identity enter custom events.

[Enhanced measurement](https://support.google.com/analytics/answer/9216061) remains automatic owner. Future features must recheck automatic click/download metadata and avoid competing custom events. Delivery limitations and acceptance contract: [configuration](ANALYTICS-CONFIGURATION.md).
