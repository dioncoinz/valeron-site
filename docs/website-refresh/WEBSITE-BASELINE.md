# Production website and environment baseline

## Current verified baseline — 15 December 2026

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
| Next package | VAL-WEB-003 implemented and verified in protected preview at `1799db8`; commercial acceptance and production approval pending. Production identity above remains unchanged |

Next.js 16.5.1, React/React DOM 19.2.3, Node 24, sharp 0.35.6, cross-spawn 7.1.2. Existing production environment and GA4 G-SW6LXY29P7 retained. Vercel project prj_iKbC36tjDxEtihXMqGvUnYEeBkOJ / team_7hT5ujcaNeaF9sdcjQj2IqXb; deployment protection remains all_except_custom_domains. The current application source includes the accepted homepage and caption removal; closure/SEO documentation is separately versioned.

[Full verification and limitations](val-web-002/PRODUCTION-RELEASE.md), [standing SEO requirements](SEO-STANDARD.md), [rollback evidence](val-web-002/release-evidence/production-and-rollback.json). Baseline evidence is a point-in-time observation, not ongoing monitoring.

## Historical frozen pre-implementation baseline

The following October-source/14 December audit record is retained unchanged for comparison; it is not the current deployment, dependency set or rollback target.

## Repository and architecture


| Item | Verified baseline |
|---|---|
| Local repository | `C:\Dev\valeron-site` |
| Remote | `https://github.com/dioncoinz/valeron-site.git` |
| Branch | `master`, tracking `origin/master` |
| Local / remote / deployed commit | `ff66c7eaa9741d7119a380b143904f40b1ede801` |
| Commit | 6 October 2026, “Align About portrait with founder name” |
| Starting tracked working tree | Clean; no pre-existing tracked or untracked nonignored changes |
| Pre-existing ignored state | `.env.local`, `.next`, `node_modules`, `.validation`, generated TypeScript files; not pristine install evidence |
| Framework | Next.js 16.1.6 App Router, React / React DOM 19.2.3, TypeScript, Tailwind 3.4 |
| Site architecture | Static pages and generated solution routes; shared layout/navbar/footer; one Node contact API using Resend 6.9.1 |
| Data storage | No application database in website source; enquiry delivery is email |
| Local runtime | Node 24.13.0; Windows PowerShell; use `npm.cmd` / `npx.cmd` when `.ps1` execution is blocked |
| Project instructions | No applicable AGENTS.md found at project/ancestor locations or beneath `.agents` |

Existing README and `docs/landing-page-evidence.md` are retained. Their October validation is historical; December evidence is recorded separately here. Only documentation and ignored audit utilities were written for this audit. No commit, push, application edit, dependency installation or deployment was performed.

## Hosting and environments

Authenticated Vercel metadata verifies project `valeron-site`, ID `prj_iKbC36tjDxEtihXMqGvUnYEeBkOJ`, team `dions-projects-820a4cef` / `team_7hT5ujcaNeaF9sdcjQj2IqXb`, Next.js framework, Node `24.x`. Current production deployment `dpl_4uQVxjG2ry6iVeeLpTrZg7Tn6UWL` is READY, source `git`, branch `master`, matching the baseline commit. Function region is `iad1`; HTTP edge response observed `syd1`. Region observation is not a data residency guarantee.

Production deployment URL: `https://valeron-site-g5v2bdbsr-dions-projects-820a4cef.vercel.app`.

Aliases returned: `valeron.com.au`, `www.valeron.com.au`, `valeron-site-xi.vercel.app`, `valeron-site-dions-projects-820a4cef.vercel.app`, `valeron-site-git-master-dions-projects-820a4cef.vercel.app`. Custom domains are verified; WWW redirects to apex with 308. Deployment protection is SSO `all_except_custom_domains`; password and trusted-IP protection are not enabled. The project response's `live:false` is retained in raw metadata and is not interpreted as site availability; the public site returned 200.

Existing preview evidence: READY deployment `dpl_5UwrPQSdbVYqCD3eDaiTbYAKayNK`, URL `valeron-site-3lxlf0l87-dions-projects-820a4cef.vercel.app`, branch `agent/add-seo-solution-pages`, commit `5f0c36cf69152e80c7e7725657d197751193d349`. It is historical, not a preview of this package. No new preview was created. Git integration is evidenced by deployment metadata/history; full dashboard branch/build override settings and branch protections were not exposed by the inspected response. Verify them before pushing implementation work. No tracked `vercel.json`, `.github` workflow or local `.vercel/project.json` was found.

Local development uses `npm.cmd run dev`. Baseline verification used `npm.cmd run build` then `npm.cmd start -- --hostname 127.0.0.1 --port 3100`. The temporary loopback server was stopped after tests. Existing preview arrangements are sufficient; no new environment architecture is proposed.

## Environment variable inventory — values deliberately excluded

| Name | Local | Vercel targets | Purpose |
|---|---|---|---|
| `RESEND_API_KEY` | Present | production, preview, development | Server email provider credential |
| `CONTACT_TO_EMAIL` | Present | production, preview, development | Enquiry recipient |
| `CONTACT_FROM_EMAIL` | Present | production, preview, development | Sender identity |
| Analytics variables | None in source/local inventory | None returned | ID is hardcoded in shared component |

Vercel returns these as encrypted. `RESEND_API_KEY` carries the platform annotation `readable-secret`; this describes secret handling capability, not proof of public exposure. No decrypted values were requested or printed. One entry covers all three environments, so preview/development can use the production enquiry delivery configuration. All validation intercepted/mocked submission delivery. Separate nonproduction delivery controls are proposed for owner review.

## Verification results

| Check | Result | Evidence / limitation |
|---|---|---|
| ESLint | PASS | `npm.cmd run lint`, no findings |
| TypeScript | PASS | `npx.cmd tsc --noEmit`, no diagnostics |
| Contact regression tests | PASS | 13 passed; Resend mocked; initial default test run skipped the HTTP parent test as designed |
| Local production HTTP suite | PASS | 5 passed, 0 skipped using `SEO_BASE_URL=http://127.0.0.1:3100`; totals include parent test |
| Production build | PASS | 25 generated entries; all static/SSG pages and contact route built; exit 0 |
| Build notice | Nonblocking | Browserslist data reported 11 months old; unchanged |
| Public sitemap crawl | PASS | All 16 public entries returned 200, one H1 and one canonical each |
| Internal link destinations | PASS in sampled inventory | 28 distinct relative link URLs checked; none returned >=400; fragment completeness not exhaustively audited |
| Browser runtime | PASS in observed sessions | No page exceptions, failed requests or HTTP errors during page crawl; intentionally requested 404 probes are separate |
| Presentation | PARTIAL | 1440px desktop on all 16 pages; 390px on 10 priority pages; no horizontal overflow; 20 viewport screenshots retained. Hero captures, not full-page visual certification |
| Accessibility | FAIL on contrast | axe WCAG A/AA checks on 10 pages found color-contrast violations on all 10; white on orange CTA ratio 3.58:1 vs 4.5:1 required by rule. Other incomplete checks require manual review |
| Keyboard navigation | PARTIAL | Mobile details menu opens with Enter and reaches Metricz; stays open after navigation; screen-reader and comprehensive focus order checks outstanding |
| Forms | PARTIAL / conversion defects verified | Mock success produces one safe custom event; mock failure/network error produces none; honeypot success contract produces false lead; synchronous double submit produces two POSTs and two events |
| Real email delivery | NOT VERIFIED | No live enquiry or delivery performed; provider acceptance is not inbox receipt |
| Performance | PARTIAL | Single unthrottled desktop load per page: observed TTFB ~87–416ms, LCP ~448–1164ms, CLS 0 before later interaction. Not mobile field CWV, INP, Lighthouse score or percentile measurement |
| Privacy | FAIL against proposed no-PII acceptance | No notice/consent UI found; `/privacy` and `/privacy-policy` return 404; synthetic name/phone survive in intended GA URL payload |
| Dependency health | FAIL advisory baseline | npm audit: 24 affected packages, 2 critical, 14 high, 7 moderate, 1 low; exploitation not established |

Forms flow: UI → `/api/contact` → input validation and honeypot → Resend acceptance → `{ok:true}` → UI confirmation and `generate_lead`. Existing unit tests validate the API with an in-memory provider; browser tests validate the UI with mocked responses. They do not establish real provider delivery. The first broken success boundary is the honeypot's indistinguishable response. No live submission was used to investigate it.

## Security triage and containment

`next@16.1.6` and dev-only `cross-spawn@7.0.6` are flagged critical; `sharp@0.34.5` is installed. The owner was notified during the audit. No compromise, credentials in public bundles or customer data leak was established. A package count includes inherited findings and is not a count of exploitable production vulnerabilities.

- Next Windows-hosted RCE is relevant to local Windows runtime; testing used loopback only and the temporary server is now stopped. Production is Vercel, so do not equate it to a Windows host. [Maintainer advisory](https://github.com/vercel/next.js/security/advisories/GHSA-p293-qw3h-jr36).
- Image optimizer advisories concern AVIF/SVG processing and native dependencies. Source uses Next Image, has SVG assets but no AVIF assets, upload feature, remote image patterns or `dangerouslyAllowSVG` setting. These observations do not prove provider-managed image processing immunity. Obtain Vercel mitigation evidence and review the lockfile before an approved targeted fix. [SVG maintainer advisory](https://github.com/vercel/next.js/security/advisories/GHSA-2464-fhr4-w9xw), [AVIF maintainer advisory](https://github.com/vercel/next.js/security/advisories/GHSA-2xp9-vwfh-vxw4).
- `cross-spawn` is in ESLint's development dependency tree; the Windows issue depends on unsafe spawning with attacker-controlled input. This audit used fixed commands and did not exercise hostile arguments. [Maintainer advisory](https://github.com/moxystudio/node-cross-spawn/security/advisories/GHSA-ghv9-86vm-4v8m).
- No `use cache`, Server Action, rewrite, middleware or custom server usage was found in application/config search; some Next advisories have feature-dependent reachability. Other advisory applicability remains to be triaged.

No production containment setting was changed under read-only authority. Do not expose the old local server to a public interface. Proposed next action is prompt owner-approved dependency/security triage and narrowly scoped remediation, not `npm audit fix --force`. The audit service suggests Next 16.5.1 for the current dependency set; validate supported patched versions and compatibility at implementation time rather than treating that suggestion as an approved upgrade.

The contact endpoint has no source-level rate limit, idempotency key or explicit payload length bounds; Vercel firewall controls were not inspected. Provider error text is returned to the client. Record defensive changes for review; do not claim active abuse or secret disclosure.

No CSP response header or meta policy was found in the 16 pages; source defines none. HSTS is present. GA script and intended collection requests were observed, so CSP did not block them in this audit. A future CSP must be tested against Next scripts, analytics, image and form flows.

## Evidence

- [Deployment metadata, redacted](evidence/deployment-baseline.json)
- [Production crawl, headers, links, metadata, axe and timings](evidence/production-audit.json)
- [Focused analytics transport observation](evidence/analytics-browser-audit.json)
- [Local mocked form scenarios](evidence/form-browser-audit.json)
- [Dependency advisory snapshot](evidence/npm-audit.json)
- [Verification record and screenshot inventory](evidence/README.md)

No GA4, GTM or Search Console account connector was available. Realtime ingestion, property membership, historical attribution, configured privacy settings, channel reporting, consent jurisdiction, GSC ranking/index status and actual inbox delivery remain unverified. See owner actions in the audit report.
