# VAL-WEB-002 production release and closure

| Field | Final record |
|---|---|
| Package | **VAL-WEB-002 CLOSED**; mandatory production acceptance passed |
| Production URL | https://valeron.com.au |
| Exact approved / deployed commit | 3b423733e5931e36c57c394eec0ef249dab750ad |
| Deployment | dpl_6ososaKa9STVa4N2CecgY5ALEPq4, READY; production custom-domain alias independently verified |
| Deployment URL | https://valeron-site-f8xdx1jmv-dions-projects-820a4cef.vercel.app |
| Release time | 15 December 2026, 14:22:33.130 AWST (06:22:33.130 UTC) |
| Closure verification time | 15 December 2026 at 2:31:17 pm AWST / 2026-12-15T06:31:17.146Z |
| Previous production / rollback commit | cec51d9a2a37f734c20624b65d87dbc7648492a9 |
| Previous deployment / rollback target | dpl_5Vd13DyjDt5QSWeWewoXRu7JjCmi; retained READY and rollback eligible |
| Rollback URL | https://valeron-site-40u9pkq4h-dions-projects-820a4cef.vercel.app |
| Approved protected preview | dpl_D5hi6dmrsrdyeXmS6Mnd8DFgRtTY, exact same SHA |
| Release method | Normal fast-forward of master to exact approved SHA through existing Git/Vercel integration; production environment build |
| Security | Fresh audit: 0 critical, 10 high, 7 moderate; critical remediation retained; residual scoped review unchanged |
| Analytics | G-SW6LXY29P7 only; privacy and enquiry integrity preserved; no live account changes |
| SEO | Standing standard reviewed before release; no material deficiency; existing URLs, metadata, canonicals and indexing preserved |
| Next package | VAL-WEB-003 not commenced; commercial content and scope approval required |

## Authority and exact release

The owner's revised approval explicitly authorised 3b42373, superseding 299090c, and accepted the documentation packaging correction. Application code, commercial content, visuals, image and analytics are identical to accepted 299090c. The public hero caption remains removed; the image, descriptive alt text and [internal provenance](IMAGE-PROVENANCE.md) remain. The standing SEO standard was supplied, saved, linked from project instructions/plan/release criteria and reviewed before deployment. No material SEO blocker was found. No additional application change was introduced for release or closure.

Immediately before release, remote master and production were still cec51d9 / dpl_5Vd13DyjDt5QSWeWewoXRu7JjCmi. Exact 3b42373 was fast-forwarded without force. Vercel built it for production, assigned the custom domains, and returned READY. The public domain resolves to the recorded deployment and remote master still identifies the approved SHA. Documentation follow-up commits are separate on work/val-web-002-homepage; they are not substitutes for the deployed SHA.

## Verification results

| Check | Result and evidence |
|---|---|
| Build / lint / types / tests | PASS: all command exits 0; 26 tests, 0 failures/skips. [Exits](release-evidence/check-exits.json), [test log](release-evidence/tests.txt). The initial sandbox Google Fonts fetch restriction was resolved by an authorised network-enabled build, without source changes. |
| Protected exact preview | PASS: 16 routes, isolated enquiries, analytics disabled, metadata/discovery preserved, 1440/768/390/320 layouts and accessibility. Existing Vercel protection and origin-scoped authorised OIDC retained; no public share URL. [Remote checks](release-evidence/preview-remote.json), [responsive checks](release-evidence/replacement-preview/homepage-qa.json). |
| Availability / identity / navigation | PASS: all 16 public routes 200; desktop/mobile and keyboard navigation, calls to action and existing product/solution pages pass. [Production domain identity](release-evidence/production-domain-identity.json), [remote regression](release-evidence/production-remote.json). |
| Approved content / imagery | PASS: main text differs from initial accepted candidate only by approved caption removal; image retained; no replacement disclosure. Metadata, headings, links and schema preserved. Four viewport screenshots inspected; 18 non-home screenshot comparisons pass. [Hero evidence](release-evidence/production-hero/results.json), [homepage QA](release-evidence/homepage-qa.json). |
| Responsive / accessibility | PASS at 1440, 768, 390 and 320px: no overflow or broken images, hero CTAs remain visible, no tested WCAG A/AA/2.1 AA axe violations. No page errors. This is targeted automated/visual evidence, not a complete accessibility certification. |
| Enquiry integrity | PASS: 14 desktop/mobile analytics form scenarios cover accepted success, failure, network failure, honeypot, repeated submission, malformed success and retry. One lead only for an accepted receipt; double submission produces one request; retry reuses the key. Contact/demo UI also verified by remote matrix, native invalid submissions blocked. Real production no-delivery API probes return invalid 400 and honeypot 200/accepted:false. [Analytics/enquiry matrix](release-evidence/production-analytics.json), [API/UI checks](release-evidence/production-remote.json). No commercial email sent; fresh provider delivery and inbox receipt are not claimed. API/provider code and settings are unchanged from VAL-WEB-001, whose controlled provider acceptance evidence remains historical. |
| Analytics / privacy | PASS: G-SW6LXY29P7 only; one page_view on initial, client, Back and Forward navigation; unsafe history/hash changes do not create duplicate views. Safe campaign values retained; tested personal query/referrer/form/placement values excluded. Seven homepage CTA placements emit once; arbitrary placement falls back safely. [Event matrix](release-evidence/production-analytics.json), [CTA checks](release-evidence/production-cta.json). All test Google collection intercepted before ingestion; no live GA reporting verification claimed. |
| Technical SEO / social | PASS: standing standard review; unique title/description, one H1, logical headings, descriptive images and all homepage links. Canonicals and schema retained across 16 routes, robots/sitemap byte-identical, legacy query-preserving redirects pass, WWW/HTTP terminate at HTTPS apex. OG endpoint 200, PNG 1200×630, byte-identical to accepted preview and VAL-WEB-001 production. [SEO review](STANDING-SEO-REVIEW.md), [production SEO](release-evidence/production-standing-seo.json). |
| Performance / layout stability | PASS against accepted candidate: three fresh samples per desktop/mobile viewport, median LCP 0.784s desktop / 2.828s throttled mobile; CLS 0 in all performance and eight hero samples. No material loading or layout regression. Field CWV/INP are not established by these lab samples. [Capture](release-evidence/production-capture.json), [method/accepted comparison](PERFORMANCE.md). |
| Security remediation | PASS: exact approved deployment retains Next 16.5.1, sharp 0.35.6 and cross-spawn 7.1.2. Dependency manifests and relevant usage unchanged. Fresh audit 0 critical / 10 high / 7 moderate, advisory objects identical to previously reviewed backlog; no unacceptable risk identified for current scoped usage. [Audit](release-evidence/security-audit.json), [source/version review](release-evidence/preflight-2026-12-15.json), [residual assessment](../SECURITY-REMEDIATION.md). Not a claim that all vulnerabilities are fixed. |
| Regression / rollback | Mandatory checks pass; no material regression identified; rollback was not required or executed. Previous release remains retained and eligible. [Production and rollback identities](release-evidence/production-and-rollback.json). |

## Accepted exceptions and evidence qualifications

- Owner-requested generated industrial image, with internal provenance and descriptive alt text; public caption removal explicitly approved. No new public badge or disclosure added.
- Accepted hero imagery has a mobile loading cost relative to the former text-led homepage: prior paired medians 2.43s baseline / 2.79s candidate. Current 2.828s is consistent with that candidate. No claim of a mobile speed improvement; field monitoring remains open.
- Existing minor generated OG font-metric/fingerprint exception remains accepted. This release's OG bytes match the accepted baseline exactly.
- Optional target-keyword metadata wording is not implemented. Current metadata is relevant, accurate and unique; the standing review found no material deficiency. Keyword demand/competition and account evidence remain unverified follow-ups.
- The first production hero harness compared a preview-host OG URL literally with the correct production-host URL. The harness now checks the expected production hostname while preserving image path/query and every other metadata field. No website correction was needed; diagnostic retained. The supplementary canonical check similarly uses the raw attribute to avoid DOM URL slash normalisation. These were verification-harness issues, not production regressions.
- The connector's rollback-filtered listing returned a permission error. Existing authorised CLI access confirmed retention; the normal scoped production-history call then independently confirmed both releases READY and rollback eligible. No protection or permissions changed.

## Remaining actions

The 17 noncritical dependency findings remain the separately scoped security backlog; reassess before future releases or relevant usage changes. Continue field performance/accessibility work and demand/competition research. Business owner retains GA4 stream/account, Realtime, generate_lead key-event, processed campaign attribution, Search Console linkage and bounded historical privacy review actions in [GA4-OWNER-HANDOVER.md](../GA4-OWNER-HANDOVER.md). Monitor organic impressions, clicks, CTR, positions and landing-page traffic under [SEO-STANDARD.md](../SEO-STANDARD.md). No live GA settings were changed.

## Rollback reference

For a later mandatory acceptance failure or material regression, reconfirm current state and use the existing Vercel project to restore **dpl_5Vd13DyjDt5QSWeWewoXRu7JjCmi**, commit **cec51d9a2a37f734c20624b65d87dbc7648492a9**. This retains VAL-WEB-001 security/privacy remediation. Do not use the older ff66c7e release. The CLI equivalent is `vercel rollback dpl_5Vd13DyjDt5QSWeWewoXRu7JjCmi --scope dions-projects-820a4cef`; use existing authorised access, record times/identities and reverify essential paths. Instant rollback can suspend automatic production assignment; reconcile that state before a subsequent approved release. No database migration or account setting change needs reversing. No rollback drill was performed.

**Final status: VAL-WEB-002 CLOSED.** VAL-WEB-003 has not commenced and requires approved commercial content and scope. The site is ready for that separately authorised planning, with the standing SEO standard mandatory from the outset.
