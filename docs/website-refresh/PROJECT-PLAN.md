# Valeron website refresh

## Standing release requirement

The [Standing SEO Requirements](SEO-STANDARD.md) apply to every release and every new or modified page. Include keyword intent, on-page and technical optimisation, content credibility and measurable performance in each package. The release acceptance gate requires a recorded review against this standard and disclosure of outstanding material deficiencies before deployment. Account-only Search Console and GA4 evidence must be distinguished from verified website behaviour.

15 December current status: exact candidate **3b42373** is approved; documentation lint blocker resolved. Fresh release checks pass. Standing SEO requirements have been requested to complete the owner's new pre-deployment condition. Production deployment and package closure await that review. [Current gate](val-web-002/STANDING-SEO-REVIEW.md).

Latest status: VAL-WEB-002 production release stopped at the mandatory lint gate. Documentation-only replacement **3b42373** is prepared; approval of its exact SHA is pending. Production remains unchanged and the package remains open. [Release gate](val-web-002/RELEASE-GATE.md). VAL-WEB-003 is not authorised or commenced.

## Current package: VAL-WEB-002

Latest refinement: candidate **299090c**, protected preview **dpl_HmJLpoPFgGMowjj1hjXFmhdY3gjS**, removes the hero caption only. See [refinement record](val-web-002/CAPTION-REFINEMENT.md); it supersedes the original candidate identities below. Production remains unchanged.

14 December 2026: the owner authorised the commercial homepage implementation and subsequently requested generated industrial imagery. Implementation is complete; release review is against application commit 62970ffa14a62e819f09a97add8964d70e058467 and protected preview dpl_4Ti4EuZkQNAZEL94Doj7P8msRQXY. See [VAL-WEB-002 report](val-web-002/IMPLEMENTATION-REPORT.md), [approved brief](val-web-002/APPROVED-BRIEF.md), [screenshots](val-web-002/SCREENSHOTS.md) and [proposed release procedure](val-web-002/RELEASE-PROCEDURE.md).

The package stops at the explicit production approval gate. Production remains VAL-WEB-001; VAL-WEB-003 has not commenced. The historical VAL-WEB-001 scope and closure record below remain unchanged and do not limit the subsequently authorised homepage work.

## VAL-WEB-001 historical plan and closure

Closure date: 14 December 2026, Australia/Perth. Status: **VAL-WEB-001 CLOSED; mandatory release criteria satisfied**.

## Authority and boundaries

The initial audit was read-only. Controlled Implementation Approval then authorised targeted security, privacy, enquiry integrity, tracking and attribution work. The later Production Release and Package Closure instruction conditionally authorised deployment after mandatory checks; those checks passed and production was released. Live GA settings and future commercial changes remain outside the executed scope.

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

## Final acceptance

Verify one intentional GA architecture against the confirmed historical property; one page view per eligible navigation; successful accepted enquiries only; no duplicate leads; no form contents or identifying URL values; correct campaign attribution; production-only collection; unchanged SEO and user functionality. Require lint, typecheck, existing tests, production build, focused browser evidence, approved preview, deployment approval and post-release verification. Close only when outstanding acceptance items are met or explicitly accepted by the owner.

**Final status: VAL-WEB-001 CLOSED, 14 December 2026.** Production commit cec51d9a2a37f734c20624b65d87dbc7648492a9, deployment dpl_5Vd13DyjDt5QSWeWewoXRu7JjCmi, READY at 13:56:13.956 AWST. Protected preview and mandatory production verification passed. See [final release record](PRODUCTION-RELEASE.md), [release register](RELEASE-REGISTER.md) and [GA4 owner actions](GA4-OWNER-HANDOVER.md).

The package is closed. VAL-WEB-002 is ready for separately authorised planning/scope approval only. Carry residual dependency maintenance and GA4/account/privacy actions forward; establish copy/design acceptance criteria before commercial changes. No homepage changes have commenced.
