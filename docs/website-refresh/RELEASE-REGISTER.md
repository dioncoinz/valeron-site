# Release register

## VAL-WEB-001 — closed

| Field | Record |
|---|---|
| Status | CLOSED, 14 December 2026 at 14:02 AWST; mandatory release criteria passed |
| Authority | Owner's conditional Production Release and Package Closure approval; conditions satisfied before deployment |
| Production commit | cec51d9a2a37f734c20624b65d87dbc7648492a9 |
| Production deployment | dpl_5Vd13DyjDt5QSWeWewoXRu7JjCmi; READY 13:56:13.956 AWST / 05:56:13.956 UTC |
| Production URL | https://valeron.com.au |
| Verified protected preview | dpl_2sEpTAov3USrGVU9ozprGZeZkMf2; same SHA |
| Release process | Existing Git integration; exact candidate fast-forwarded to master without force |
| Previous production | dpl_4uQVxjG2ry6iVeeLpTrZg7Tn6UWL |
| Previous SHA | ff66c7eaa9741d7119a380b143904f40b1ede801; unchanged immediately before release |
| Hosting | Vercel valeron-site / dions-projects-820a4cef; Node 24 |
| Verification | Build/lint/types and 24 tests pass; protected preview and production browser/HTTP/SEO/enquiry/analytics checks pass |
| Security | Both critical findings resolved in deployed release; 0 critical, 10 high, 7 moderate; scoped residual review found no unacceptable production risk |
| Accepted exception | Minor generated OG fingerprint/font-metric difference; branding/readability/dimensions/function preserved; accepted preview equals production |
| Analytics | G-SW6LXY29P7 only; automatic views retained; no live GA/GTM setting changes; test collection intercepted |
| Controlled enquiry | One labelled real provider acceptance; identical receipt on replay; inbox receipt not independently verified |
| Owner follow-up | Account/stream confirmation, Realtime, generate_lead key event, attribution, GSC link and bounded historical privacy review |
| Next package | VAL-WEB-002 not commenced; ready for separately authorised planning |

[Final release record](PRODUCTION-RELEASE.md) is authoritative. [Implementation report](IMPLEMENTATION-REPORT.md) retains the pre-release technical record. [Owner actions](GA4-OWNER-HANDOVER.md) distinguish website transmission verification from unverified account reporting. Closure documentation is versioned separately; the deployed application remains the exact SHA above.

## Rollback pathway — preserved, not executed

Target **dpl_4uQVxjG2ry6iVeeLpTrZg7Tn6UWL**, commit **ff66c7eaa9741d7119a380b143904f40b1ede801**, URL https://valeron-site-g5v2bdbsr-dions-projects-820a4cef.vercel.app. Its identity and READY state were checked before release. Reconfirm retention/eligibility and current production when executing; do not choose an unverified latest deployment.

Triggers: mandatory verification failure, unavailable pages, broken enquiries, duplicate delivery/leads, identifying analytics payloads, wrong destination/environment collection or material SEO/asset regression. Under the owner's release/rollback authority, select this exact deployment in the existing Vercel project and use Instant Rollback. Record failed/restored IDs and times; verify homepage, products/solutions, desktop/mobile navigation, enquiry, analytics and SEO again. [Vercel rollback guidance](https://vercel.com/docs/instant-rollback).

No database migration, infrastructure or live account/environment change needs reversing. The baseline reintroduces original critical packages and privacy/enquiry defects: emergency rollback is temporary; prefer a reviewed fix-forward where feasible. If the retained deployment is unavailable, use a revert/fix-forward through the existing Git process without force-pushing shared history. No rollback drill or rollback was performed.
