# Valeron website refresh — VAL-WEB-001

Audit date: 14 December 2026, Australia/Perth. Status: **controlled implementation prepared; production approval pending**.

## Authority and boundaries

The initial audit was read-only. The subsequent Controlled Implementation Approval authorises targeted security, privacy, enquiry integrity, commercial tracking, attribution, verification and documentation. Production deployment, live account changes and future packages remain outside that authority. This is the sole active release package. Do not begin another release while it remains open.

Scope is this marketing repository only. Preserve existing architecture, public routes, titles, descriptions, content, indexing directives and product boundaries. Do not modify Shunter, Metricz, other applications or databases. No new GA property, environment architecture, homepage redesign, commercial copy change or unrelated dependency upgrade is authorised.

Future positioning is “Enterprise capability. Without enterprise complexity.” and “Built by industry. Designed for industry.” Shunter is the flagship; Metricz and other products remain independently positioned. These are future requirements, not changes made in this package.

## Deliverables and sequence

1. A: establish repository, production commit, hosting, environments and rollback baseline.
2. B: inspect source, rendered tags and intercepted network requests; reconcile ownership of measurement IDs.
3. C: implement the approved contract retaining automatic page views and enhanced form interactions.
4. D: record redirect/navigation attribution and naming convention.
5. E: freeze technical SEO baseline; retain all existing URLs and metadata.
6. F: record build, tests, browser, accessibility, performance and dependency findings.
7. G/H: maintain registers and evidence, then present the approval gate.

Start with [AUDIT-REPORT.md](AUDIT-REPORT.md). Detailed baseline: [WEBSITE-BASELINE.md](WEBSITE-BASELINE.md), [SEO-BASELINE.md](SEO-BASELINE.md). Tracking contract: [ANALYTICS-CONFIGURATION.md](ANALYTICS-CONFIGURATION.md), [ANALYTICS-EVENT-REGISTER.md](ANALYTICS-EVENT-REGISTER.md). Attribution: [CAMPAIGN-LINKS.md](CAMPAIGN-LINKS.md). Decisions and controls: [IMPROVEMENT-REGISTER.md](IMPROVEMENT-REGISTER.md), [RELEASE-REGISTER.md](RELEASE-REGISTER.md).

## Acceptance after approval

Verify one intentional GA architecture against the confirmed historical property; one page view per eligible navigation; successful accepted enquiries only; no duplicate leads; no form contents or identifying URL values; correct campaign attribution; production-only collection; unchanged SEO and user functionality. Require lint, typecheck, existing tests, production build, focused browser evidence, approved preview, deployment approval and post-release verification. Close only when outstanding acceptance items are met or explicitly accepted by the owner.

Security triage and targeted remediation are completed in the candidate; production still awaits deployment approval. See [implementation results](IMPLEMENTATION-REPORT.md). The package remains open; VAL-WEB-002 has not started.
