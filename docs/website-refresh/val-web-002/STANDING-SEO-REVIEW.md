# Standing SEO release review — 15 December 2026

Approved candidate: **3b423733e5931e36c57c394eec0ef249dab750ad**. The owner accepted the documentation packaging correction and authorised this exact SHA, subject to review of newly established standing SEO requirements.

**New standing requirements: awaiting source text/path/link.** They were not present in the repository's existing SEO baseline, approved homepage brief or SEO review. Searches of accessible connected documents did not locate them. The owner has been asked to supply the requirements while independent release checks continue. No claim of compliance with an unavailable policy is made, and production has not been deployed.

## Known, approved SEO preservation requirements

| Requirement | Candidate evidence / disposition |
|---|---|
| Homepage URL and canonical | Preserved: https://valeron.com.au |
| Existing public URLs and internal discovery | Existing product, solution, industry, founder and enquiry paths retained; homepage links covered by browser and automated checks |
| Homepage title | Retained: Operational Software Built Around Real Work |
| Homepage description | Retained: Valeron builds operational software connecting assets, people and work across mining, maintenance and complex industrial environments in Australia. |
| Commercial H1 | Approved: Enterprise capability. Without enterprise complexity.; single H1 |
| Heading hierarchy / descriptive imagery | Existing tested structure retained; image alt text unchanged; public caption removal does not remove the alt text or image |
| Industrial/mining terminology | Mining, maintenance, workforce, shutdown and fleet language retained naturally in copy and discovery links |
| Structured data | Existing accurate Organization schema preserved; no fabricated reviews, awards or customer claims introduced |
| Sitemap, robots and indexing behaviour | Existing preservation checks cover sitemap entries, canonical paths, robots and redirects; no indexing changes introduced |
| Social metadata | Existing Open Graph metadata and generated 1200×630 image retained |
| Optional metadata proposal | The previously documented title/description proposal remains optional and unimplemented; it is not a newly identified release defect |

No material SEO deficiency has been identified against the **known approved preservation scope**. That does not establish compliance with the newly referenced standing requirements. Actual Google indexing/rankings and Search Console linkage remain owner/account checks, as previously recorded.

## Current release checks

- Application files, commercial copy, image, CSS, analytics and SEO are identical to accepted 299090c. Documentation-only correction is now approved.
- Fresh production-mode build, repository-wide lint and typecheck pass. The first sandboxed build could not fetch existing Google Fonts; the network-enabled rerun passed without source changes.
- All 26 applicable automated tests pass, zero failures/skips.
- Fresh audit: zero critical findings; 10 high / 7 moderate residual findings remain on the previously reviewed backlog.
- Exact approved protected preview is READY. Responsive/accessibility and hero checks pass at 1440, 768, 390 and 320px with CLS 0, no overflow and the public caption absent.
- Fresh full preview regression passes all 16 routes, 18 non-home screenshot comparisons, navigation, eight isolated enquiry flows, three no-delivery API probes, homepage links, canonical/schema/metadata preservation, byte-identical robots/sitemap, redirects and Open Graph functionality. Preview analytics remains disabled.
- Production baseline remains cec51d9a2a37f734c20624b65d87dbc7648492a9 / dpl_5Vd13DyjDt5QSWeWewoXRu7JjCmi; rollback reference unchanged. No master push or production promotion occurred.

Review the supplied standing requirements against this candidate before deployment. If they reveal a material deficiency, report it before proceeding as the owner instructed. If they pass, the existing exact-SHA deployment approval remains valid; no repeat approval is needed. VAL-WEB-002 remains open until production verification and closure. VAL-WEB-003 has not commenced.
