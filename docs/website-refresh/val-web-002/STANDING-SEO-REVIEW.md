# Standing SEO release review — 15 December 2026

Approved candidate: **3b423733e5931e36c57c394eec0ef249dab750ad**. Reviewed against the owner's permanent [SEO-STANDARD.md](../SEO-STANDARD.md), supplied on 15 December. The earlier missing-source condition is resolved. **No outstanding material SEO deficiency identified; pre-deployment SEO gate passed.** This is a website release assessment, not a claim of search ranking or account reporting verification.

## Audience and search intent

Primary term: **Australian industrial software**. Secondary term: **industrial management software**. Related natural language: operational software, assets, people and work; maintenance, workforce, mining, shutdowns and fleet. Audience: Australian contractors, mining/maintenance service businesses, labour hire businesses and fleet operators evaluating practical software. Intent: commercial investigation of Valeron's capabilities, product fit and a demo conversation.

The homepage introduces the company and product family; Shunter retains the distinct industrial work-management product focus, and existing solution pages retain specific operational search intent. No duplicate landing pages were introduced. Demand and competition validation remain follow-up research; the owner supplied the preliminary keyword strategy, and this release has not independently accessed its Search Console findings.

## On-page and credibility assessment

| Requirement | Evidence and outcome |
|---|---|
| Unique title and description | Rendered title is `Operational Software Built Around Real Work | Valeron`; description names software, assets/people/work, mining, maintenance, industrial environments and Australia. Both are accurate, unique across the 16-page baseline and retained under the approved metadata-preservation requirement. |
| Optimisation decision | The title uses a relevant operational-software synonym and brand; the description supplies audience/location context. The optional `Industrial Software Australia | Valeron` proposal could make the preliminary target more explicit, but exact-match phrasing is not necessary for an accurate, relevant title. No material deficiency requiring an unapproved metadata change was identified. Future optimisation should be informed by query/CTR evidence. |
| H1 and hierarchy | One approved commercial H1, `Enterprise capability. Without enterprise complexity.`; the adjacent eyebrow explicitly says `Australian industrial software`. H2/H3 hierarchy checked without skipped levels. |
| Natural search language and useful content | Assets, people, work, industrial workflows, maintenance, workforce, mining, shutdowns and fleet appear naturally. Benefits address administration, visibility, simpler processes and scalable adoption. Existing demo/product links provide useful next steps. No keyword stuffing. |
| Image alternatives | Descriptive hero, genuine Shunter screenshot and founder alt text; width/height supplied. Public hero caption absent as approved; image and internal provenance retained. |
| Internal and external links | All 15 distinct homepage HTTP destinations (including home/shared navigation) return 200. The remaining link is the valid existing `mailto:solutions@valeron.com.au`; delivery was not tested by this link check. No external HTTP links exist on the homepage. |
| Commercial credibility | Owner-approved founder experience and product capabilities retained; no invented results, testimonials, statistics or customer endorsements. Generated scene is illustrative, with internal provenance. Shunter remains flagship; Metricz and other products remain independently positioned. Mining specificity is retained alongside broader industrial positioning. |

## Technical assessment

| Requirement | Evidence and outcome |
|---|---|
| Canonical / duplicate content | Single homepage raw canonical `https://valeron.com.au`; all 16 established routes preserve canonical/metadata/schema. Unique existing titles/descriptions checked. No new competing pages or routes. |
| Crawlability / indexability | Public apex returns 200 with no noindex header. Existing page robots and discovery files preserved. Protected preview protection and environment indexing safeguards remain in place. |
| Sitemap / robots | Byte-identical to approved baseline; homepage and existing URLs retained. Automated suite verifies sitemap canonical destinations and status codes. |
| Domain consistency / redirects | HTTP apex 308 to HTTPS apex; HTTP WWW 308 to HTTPS WWW then 308 to HTTPS apex. HTTPS WWW 308 to HTTPS apex. All terminate at `https://valeron.com.au/` with 200 and no loop. Existing legacy redirects and campaign query preservation pass. |
| Structured data | Organization JSON-LD parses, retains schema.org context, accurate name/canonical URL, AU area and accessible logo (200). Existing applicable product/service/breadcrumb data preserved and covered by tests. No unsupported review/rating markup introduced. This is source/semantic validation, not a claim of Google rich-result eligibility. |
| Social sharing | Existing OG/Twitter metadata retained; generated OG endpoint 200, PNG 1200×630. Existing minor font-metric exception remains accepted. |
| Responsive / images | Protected exact preview passes at 1440, 768, 390 and 320px, no horizontal overflow, broken images or accessibility A/AA findings. Responsive Next Image derivatives, explicit dimensions, prioritised hero and lazy lower images retained. |
| Performance / measurable CWV | Fresh hero checks: CLS 0 at all four sizes. Accepted paired lab comparison: desktop median LCP 0.95s; throttled mobile 2.79s vs 2.43s former text-led baseline. The additional hero image loading cost is an accepted design tradeoff, not a speed improvement or a field-CWV pass. See PERFORMANCE.md. Field LCP/INP and search impact require ongoing measurement. Production performance will be rechecked after deployment. |
| Analytics | Production G-SW6LXY29P7 and privacy controls retained; protected preview loads no Google analytics and sends no collection requests. No live GA settings changed. Production event integrity will be reverified with collection intercepted. |

Evidence: [supplementary SEO checks](release-evidence/preview-standing-seo.json), [full preview regression](release-evidence/preview-remote.json), [responsive/accessibility](release-evidence/replacement-preview/homepage-qa.json), [hero checks](release-evidence/replacement-preview/preview-hero/results.json), [performance](PERFORMANCE.md), [source/security preflight](release-evidence/preflight-2026-12-15.json).

## Remaining measurement and maintenance

Keyword demand/competition validation, organic impressions/clicks/CTR/positions and landing-page traffic, GA4 Realtime/key-event/attribution checks, Search Console linkage, and field performance remain assigned owner/maintenance follow-ups. They are not represented as completed account checks. Existing metadata remains eligible for a separately reviewed future optimisation; no application or commercial change was made during this review.

## Other release conditions

Fresh production-mode build, full lint and typecheck pass; all 26 applicable tests pass without skips. Audit: zero critical, 10 high and 7 moderate; advisory objects unchanged from the reviewed VAL-WEB-001 backlog, dependency manifests and usage unchanged. No unacceptable scoped production risk identified. Exact preview is READY; caption removal and provenance verified. Application files are identical to accepted 299090c and approved 3b42373. Immediately before release, master and current production remain cec51d9a2a37f734c20624b65d87dbc7648492a9 / dpl_5Vd13DyjDt5QSWeWewoXRu7JjCmi, with READY retained rollback deployment. Production verification and closure remain required. VAL-WEB-003 has not commenced.


## Production completion

Exact candidate released and package closed at 15 December 2026 at 2:31:17 pm AWST. Production domain/SEO, all 16 routes, canonicals/discovery, OG, navigation, analytics/privacy and isolated enquiry checks passed. Production lab medians: desktop 0.784s, throttled mobile 2.828s, CLS 0. No material regression or SEO deficiency identified. [Authoritative closure](PRODUCTION-RELEASE.md).
