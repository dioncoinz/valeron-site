# SEO preservation baseline

## Current SEO release register — VAL-WEB-003

15 December 2026: f17c19a deployed and verified in production. [Standing SEO acceptance](val-web-003/SEO-RELEASE-REVIEW.md), [exact live metadata and content](val-web-003/release-evidence/production/qa.json), [indexability/redirects](val-web-003/release-evidence/production-supplement.json). Shunter now targets industrial work management software with the accepted unique title/description and modular buying proposition. Existing URL/canonical, sitemap, robots and independent solution intent are preserved. Other 15 public pages retain baseline content/metadata. No material scoped deficiency identified; no verified search-volume, actual indexing, field CWV or live reporting claim. Owner account/keyword evidence remains outstanding.

Earlier preservation-only instructions and metadata below are the frozen historical baseline, not a requirement to restore superseded Shunter copy.

**Current requirement:** [SEO-STANDARD.md](SEO-STANDARD.md) is mandatory for every release/page. VAL-WEB-002 preserved the technical baseline and passed its [standing SEO review](val-web-002/STANDING-SEO-REVIEW.md); [production verification](val-web-002/PRODUCTION-RELEASE.md) passed.

## Frozen preservation baseline

Earlier status statements below are retained for audit history and superseded by the current release record above.

**Historical baseline retained.** VAL-WEB-001 is now closed and production verified at cec51d9a2a37f734c20624b65d87dbc7648492a9. See [final release record](PRODUCTION-RELEASE.md) for the new production identity, unchanged-content/SEO verification and accepted cosmetic generated OG exception. The baseline evidence below remains unchanged.

Frozen pre-implementation baseline. Current candidate changes and comparison exceptions are recorded in [IMPLEMENTATION-REPORT.md](IMPLEMENTATION-REPORT.md); this baseline is retained for audit history.
Captured from rendered production on 14 December 2026, Australia/Perth. Source/deployment commit: ff66c7eaa9741d7119a380b143904f40b1ede801. **Preservation only: no SEO/content/indexing changes approved.**

## Coverage

All 16 sitemap entries returned 200 and contain one H1 and one canonical. No noindex meta or X-Robots-Tag was observed on those pages. This establishes technical crawlability, not actual Google indexing or rankings. Search Console historical reports and URL inspection are outstanding. All internal anchor URLs extracted from these pages are preserved in [production-audit.json](evidence/production-audit.json); 28 unique relative destinations were checked without an HTTP error. External application links were not found. Fragment targets were not exhaustively checked.

[robots.txt](evidence/robots.txt) allows /, disallows /api/, and references the apex sitemap. [sitemap.xml](evidence/sitemap.xml) has 16 entries, no duplicate entries, no legacy redirects. Its root and the raw homepage canonical are both https://valeron.com.au (without a trailing slash). The browser DOM `.href` property normalises the root to a trailing slash in the JSON crawl; the exact source attribute was separately checked by HTTP and is recorded below.

## Exact page metadata

The following titles, descriptions, canonicals and H1s must be retained during VAL-WEB-001. Open Graph maps and full JSON-LD are preserved verbatim as parsed values in the evidence JSON.

### /

| Field | Baseline |
|---|---|
| URL / HTTP | https://valeron.com.au/ / 200 |
| Title | Operational Software Built Around Real Work |
| Description | Valeron builds operational software connecting assets, people and work across mining, maintenance and complex industrial environments in Australia. |
| Canonical | https://valeron.com.au |
| H1 | Operational software, built around the way work actually happens. |
| Robots meta / X-Robots-Tag | Not present / Not present |
| JSON-LD types | Organization |
| OG title | Valeron \| Operational Software Australia |
| OG description | Modern operational software connecting assets, people and work. |
| OG URL | https://valeron.com.au |
| OG image | https://valeron.com.au/opengraph-image?19908df5a82f6f6c |

### /shunter

| Field | Baseline |
|---|---|
| URL / HTTP | https://valeron.com.au/shunter / 200 |
| Title | Shunter Operational Management Platform \| Valeron |
| Description | One connected platform for assets, maintenance, workforce, compliance, scheduling, documents, inventory and operational reporting. |
| Canonical | https://valeron.com.au/shunter |
| H1 | One connected platform for operational work. |
| Robots meta / X-Robots-Tag | Not present / Not present |
| JSON-LD types | Organization, SoftwareApplication |
| OG title | Shunter \| One Connected Platform for Operational Work |
| OG description | Connect assets, people and work in Valeron’s operational management platform. |
| OG URL | https://valeron.com.au/shunter |
| OG image | Not present |

### /metricz

| Field | Baseline |
|---|---|
| URL / HTTP | https://valeron.com.au/metricz / 200 |
| Title | SAP Maintenance Analytics \| Metricz \| Valeron |
| Description | Explore Metricz for maintenance data exported from SAP. Upload Excel/CSV files, investigate material returns and trace findings to source rows. |
| Canonical | https://valeron.com.au/metricz |
| H1 | SAP maintenance analytics from Excel and CSV exports |
| Robots meta / X-Robots-Tag | Not present / Not present |
| JSON-LD types | Organization, WebPage, SoftwareApplication, BreadcrumbList |
| OG title | SAP Maintenance Analytics \| Metricz \| Valeron |
| OG description | Explore Metricz for maintenance data exported from SAP. Upload Excel/CSV files, investigate material returns and trace findings to source rows. |
| OG URL | https://valeron.com.au/metricz |
| OG image | https://valeron.com.au/opengraph-image |

### /solutions

| Field | Baseline |
|---|---|
| URL / HTTP | https://valeron.com.au/solutions / 200 |
| Title | Operational Software Solutions \| Valeron |
| Description | Explore Shunter and focused Valeron software for shutdowns, workforce, maintenance analytics, fleet, mobilisation, labour capture, equipment tracking and complex operational workflows. |
| Canonical | https://valeron.com.au/solutions |
| H1 | A connected platform when the operation needs one. Focused software when it does not. |
| Robots meta / X-Robots-Tag | Not present / Not present |
| JSON-LD types | Organization |
| OG title | Valeron \| Operational Software Australia |
| OG description | Modern operational software connecting assets, people and work. |
| OG URL | https://valeron.com.au/solutions |
| OG image | https://valeron.com.au/opengraph-image |

### /industries

| Field | Baseline |
|---|---|
| URL / HTTP | https://valeron.com.au/industries / 200 |
| Title | Industries \| Valeron |
| Description | Operational software for mining, heavy industry, field services, equipment operations, maintenance contractors and infrastructure. |
| Canonical | https://valeron.com.au/industries |
| H1 | For organisations where assets, people and operational work are inseparable. |
| Robots meta / X-Robots-Tag | Not present / Not present |
| JSON-LD types | Organization |
| OG title | Valeron \| Operational Software Australia |
| OG description | Modern operational software connecting assets, people and work. |
| OG URL | https://valeron.com.au/industries |
| OG image | https://valeron.com.au/opengraph-image |

### /custom-solutions

| Field | Baseline |
|---|---|
| URL / HTTP | https://valeron.com.au/custom-solutions / 200 |
| Title | Custom Operational Software \| Valeron |
| Description | Purpose-built operational software for workflows that off-the-shelf systems cannot solve effectively. |
| Canonical | https://valeron.com.au/custom-solutions |
| H1 | Operational problems do not always fit off-the-shelf software. |
| Robots meta / X-Robots-Tag | Not present / Not present |
| JSON-LD types | Organization |
| OG title | Valeron \| Operational Software Australia |
| OG description | Modern operational software connecting assets, people and work. |
| OG URL | https://valeron.com.au/custom-solutions |
| OG image | https://valeron.com.au/opengraph-image |

### /about

| Field | Baseline |
|---|---|
| URL / HTTP | https://valeron.com.au/about / 200 |
| Title | About Valeron — Built from Industry Experience \| Valeron |
| Description | Valeron is a Western Australian operational software company shaped by 20+ years across mining, shutdowns, maintenance and complex industrial operations. |
| Canonical | https://valeron.com.au/about |
| H1 | Built from operations. |
| Robots meta / X-Robots-Tag | Not present / Not present |
| JSON-LD types | Organization |
| OG title | About Valeron \| Built from Operations |
| OG description | Operational software shaped by more than two decades inside complex industrial environments. |
| OG URL | https://valeron.com.au/about |
| OG image | Not present |

### /book-demo

| Field | Baseline |
|---|---|
| URL / HTTP | https://valeron.com.au/book-demo / 200 |
| Title | Book a Demo \| Valeron |
| Description | Book a practical walkthrough of Shunter or another Valeron operational software solution. |
| Canonical | https://valeron.com.au/book-demo |
| H1 | See the software in the context of your operation. |
| Robots meta / X-Robots-Tag | Not present / Not present |
| JSON-LD types | Organization |
| OG title | Valeron \| Operational Software Australia |
| OG description | Modern operational software connecting assets, people and work. |
| OG URL | https://valeron.com.au/book-demo |
| OG image | https://valeron.com.au/opengraph-image |

### /contact

| Field | Baseline |
|---|---|
| URL / HTTP | https://valeron.com.au/contact / 200 |
| Title | Talk to Valeron \| Valeron |
| Description | Talk to Valeron about operational software, Shunter, focused products or a workflow unique to your organisation. |
| Canonical | https://valeron.com.au/contact |
| H1 | Start with the operational problem. |
| Robots meta / X-Robots-Tag | Not present / Not present |
| JSON-LD types | Organization |
| OG title | Valeron \| Operational Software Australia |
| OG description | Modern operational software connecting assets, people and work. |
| OG URL | https://valeron.com.au/contact |
| OG image | https://valeron.com.au/opengraph-image |

### /solutions/mining-workforce-management

| Field | Baseline |
|---|---|
| URL / HTTP | https://valeron.com.au/solutions/mining-workforce-management / 200 |
| Title | Mining Workforce Management Software \| Shunter \| Valeron |
| Description | Coordinate mining workforce records, availability, qualifications, mobilisation and assignments with Shunter, Valeron’s operational management platform. |
| Canonical | https://valeron.com.au/solutions/mining-workforce-management |
| H1 | Mining workforce management software |
| Robots meta / X-Robots-Tag | Not present / Not present |
| JSON-LD types | Organization, Service, BreadcrumbList |
| OG title | Mining Workforce Management Software \| Shunter \| Valeron |
| OG description | Coordinate mining workforce records, availability, qualifications, mobilisation and assignments with Shunter, Valeron’s operational management platform. |
| OG URL | https://valeron.com.au/solutions/mining-workforce-management |
| OG image | https://valeron.com.au/opengraph-image |

### /solutions/mining-shutdown-management

| Field | Baseline |
|---|---|
| URL / HTTP | https://valeron.com.au/solutions/mining-shutdown-management / 200 |
| Title | Mining Shutdown Management Software \| Valeron |
| Description | Plan and coordinate mining shutdowns with Shunter by Valeron. Connect work scope, readiness, approvals, workforce and execution reporting. |
| Canonical | https://valeron.com.au/solutions/mining-shutdown-management |
| H1 | Mining shutdown management software |
| Robots meta / X-Robots-Tag | Not present / Not present |
| JSON-LD types | Organization, Service, BreadcrumbList |
| OG title | Mining Shutdown Management Software \| Valeron |
| OG description | Plan and coordinate mining shutdowns with Shunter by Valeron. Connect work scope, readiness, approvals, workforce and execution reporting. |
| OG URL | https://valeron.com.au/solutions/mining-shutdown-management |
| OG image | https://valeron.com.au/opengraph-image |

### /solutions/digital-prestart-fleet-management

| Field | Baseline |
|---|---|
| URL / HTTP | https://valeron.com.au/solutions/digital-prestart-fleet-management / 200 |
| Title | Digital Pre-Start & Fleet Management Software \| Inspectz \| Valeron |
| Description | Digitise equipment pre-starts, defect reporting, compliance records, servicing and fleet visibility with Inspectz by Valeron. |
| Canonical | https://valeron.com.au/solutions/digital-prestart-fleet-management |
| H1 | One platform for pre-starts, defects, compliance and fleet visibility. |
| Robots meta / X-Robots-Tag | Not present / Not present |
| JSON-LD types | Organization, Service, BreadcrumbList |
| OG title | Digital Pre-Start & Fleet Management Software \| Inspectz \| Valeron |
| OG description | Digitise equipment pre-starts, defect reporting, compliance records, servicing and fleet visibility with Inspectz by Valeron. |
| OG URL | https://valeron.com.au/solutions/digital-prestart-fleet-management |
| OG image | https://valeron.com.au/opengraph-image |

### /solutions/contractor-mobilisation

| Field | Baseline |
|---|---|
| URL / HTTP | https://valeron.com.au/solutions/contractor-mobilisation / 200 |
| Title | Contractor Mobilisation and Workforce Request Software \| Requestz \| Valeron |
| Description | Manage workforce requests, vendor nominations, agreed rates, documentation and contractor mobilisation through one structured platform. |
| Canonical | https://valeron.com.au/solutions/contractor-mobilisation |
| H1 | Coordinate workforce requests, vendor nominations and mobilisation in one place. |
| Robots meta / X-Robots-Tag | Not present / Not present |
| JSON-LD types | Organization, Service, BreadcrumbList |
| OG title | Contractor Mobilisation and Workforce Request Software \| Requestz \| Valeron |
| OG description | Manage workforce requests, vendor nominations, agreed rates, documentation and contractor mobilisation through one structured platform. |
| OG URL | https://valeron.com.au/solutions/contractor-mobilisation |
| OG image | https://valeron.com.au/opengraph-image |

### /solutions/mining-timesheet-labour-capture

| Field | Baseline |
|---|---|
| URL / HTTP | https://valeron.com.au/solutions/mining-timesheet-labour-capture / 200 |
| Title | Mining Timesheet and Labour Capture Software \| Timesheetz \| Valeron |
| Description | Capture contractor hours against work orders and generate clean, SAP-ready labour data with Timesheetz by Valeron. |
| Canonical | https://valeron.com.au/solutions/mining-timesheet-labour-capture |
| H1 | Capture labour hours accurately at the source. |
| Robots meta / X-Robots-Tag | Not present / Not present |
| JSON-LD types | Organization, Service, BreadcrumbList |
| OG title | Mining Timesheet and Labour Capture Software \| Timesheetz \| Valeron |
| OG description | Capture contractor hours against work orders and generate clean, SAP-ready labour data with Timesheetz by Valeron. |
| OG URL | https://valeron.com.au/solutions/mining-timesheet-labour-capture |
| OG image | https://valeron.com.au/opengraph-image |

### /solutions/tool-equipment-tracking

| Field | Baseline |
|---|---|
| URL / HTTP | https://valeron.com.au/solutions/tool-equipment-tracking / 200 |
| Title | Tool and Equipment Tracking Software \| Logz \| Valeron |
| Description | Track tools and equipment across employees, vehicles, locations and projects with digital issue, return, inspection and audit records. |
| Canonical | https://valeron.com.au/solutions/tool-equipment-tracking |
| H1 | Know where your tools are, who has them and what condition they’re in. |
| Robots meta / X-Robots-Tag | Not present / Not present |
| JSON-LD types | Organization, Service, BreadcrumbList |
| OG title | Tool and Equipment Tracking Software \| Logz \| Valeron |
| OG description | Track tools and equipment across employees, vehicles, locations and projects with digital issue, return, inspection and audit records. |
| OG URL | https://valeron.com.au/solutions/tool-equipment-tracking |
| OG image | https://valeron.com.au/opengraph-image |

### /solutions/custom-mining-software

| Field | Baseline |
|---|---|
| URL / HTTP | https://valeron.com.au/solutions/custom-mining-software / 200 |
| Title | Custom Mining Work Management Software \| Valeron |
| Description | Custom operational software for mining approvals, maintenance, compliance, workforce management, reporting and complex site workflows. |
| Canonical | https://valeron.com.au/solutions/custom-mining-software |
| H1 | Custom software built around how your operation actually works. |
| Robots meta / X-Robots-Tag | Not present / Not present |
| JSON-LD types | Organization, Service, BreadcrumbList |
| OG title | Custom Mining Work Management Software \| Valeron |
| OG description | Custom operational software for mining approvals, maintenance, compliance, workforce management, reporting and complex site workflows. |
| OG URL | https://valeron.com.au/solutions/custom-mining-software |
| OG image | https://valeron.com.au/opengraph-image |

## Redirects and legacy routes

| Entry | Observed destination / behavior |
|---|---|
| http://valeron.com.au | 308 to HTTPS apex; UTM preserved |
| http://www.valeron.com.au | 308 to HTTPS WWW then 308 apex; UTM preserved |
| https://www.valeron.com.au | 308 to apex; UTM preserved |
| /shutdown-suite | 308 to /solutions/mining-shutdown-management; UTM preserved |
| /examples | 307 to /solutions; UTM dropped |
| /solutions/sap-maintenance-analytics | 404; not in sitemap or current link inventory; do not assume a historically established route without GSC/backlink evidence |
| /privacy and /privacy-policy | 404 probes; no current privacy link found |

Source retains app/shutdown-suite/page.tsx alongside the permanent next.config.ts redirect. Preserve the legacy redirect and consult Search Console/backlinks before adding other legacy product mappings. The known Shutdown Suite URL is protected; this is not an exhaustive inventory of all historic URLs.

## Findings for later approval

- Shunter and About override Open Graph without an og:image in rendered output. Other general pages retain generic OG titles/descriptions despite unique HTML titles. Record social-preview improvement; do not modify metadata in this package without explicit approval.
- No ranking/traffic loss can be inferred from this crawl. Preserve mining workforce, mining shutdown, digital prestart/fleet and custom mining software pages as high-interest routes. Owner-reported search growth needs a dated GSC export.
- Generated metadata image and favicon are discoverable; the existing local HTTP suite verifies the favicon. An all-assets crawler and social-platform rendering check are not covered.
- Schema includes Organization globally, SoftwareApplication for Shunter, WebPage/SoftwareApplication/BreadcrumbList for Metricz, and Service/BreadcrumbList on solution pages. Full schema is in evidence; rich-result eligibility and structured-data quality beyond parseability were not certified.

## Release comparison method

After approval, compare the candidate against each exact value above and the JSON evidence for status, canonical count, headings, robots, Open Graph, JSON-LD and link graph. Run existing HTTP tests against the local production build and repeat the production read-only crawl after authorised deployment. Treat any changed URL/title/description/content/indexing directive as a stop for review. Record allowed changes explicitly rather than regenerating away the old baseline. Export dated GSC page/query and indexing reports before and after release to distinguish technical preservation from measured search outcomes.
