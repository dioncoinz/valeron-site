# Audit evidence — 14 December 2026

Timezone: Australia/Perth. Production and source commit: ff66c7eaa9741d7119a380b143904f40b1ede801. Evidence is synthetic or public site data; secret values are excluded. No Google collection hit or live enquiry was sent by the audit scripts.

## Files and provenance

- production-audit.json: rendered DOM metadata, headers, schema, link inventory, redirect tests, axe results, viewport and timing observations. Short dwell times mean its transport count is not a page-view accuracy test. Hydration-script copies were removed from the scripts field after capture; direct analytics script/URL retained. Canonical `.href` values are browser-normalised; the exact root attribute is separately recorded in homepage-canonical.txt and the SEO baseline.
- analytics-browser-audit.json: focused fresh-context 8-second observations; every collection request locally fulfilled with 204 before network. Includes synthetic query privacy probe. Use this for page-view conclusions.
- form-browser-audit.json: local production build with all contact responses mocked and external requests blocked. Honeypot response matches the audited server contract; no real email delivery. Double mode dispatches two synchronous submit events deliberately to test re-entry.
- deployment-baseline.json: read-only Vercel project, deployment, domains, history and environment metadata; encrypted values withheld. Tool responses retained for provenance.
- npm-audit.json: npm registry advisory result for existing lockfile; exit 1 signifies findings. Converted from PowerShell output encoding to UTF-8 without changing parsed content. Includes both dev and production dependency findings.
- sitemap.xml and robots.txt: current public response bodies.
- audit.cjs.txt, analytics.cjs.txt, forms.cjs.txt: exact audit harness source, saved as text to avoid adding runtime/lint inputs. Copy into an ignored audit directory to rerun. Harness used installed Playwright from C:/Dev/shunter/node_modules/@playwright/test as a read-only tooling dependency, Chrome from Program Files and this repository's axe-core. No Shunter application code/server/database was accessed or changed. Adjust tooling paths to local equivalents before reuse.

## Command verification record

| Command | Result |
|---|---|
| git status --short --branch | master...origin/master; clean before documentation |
| git log -1 | ff66c7e, 2026-10-06, Align About portrait with founder name |
| git ls-remote origin refs/heads/master | ff66c7eaa9741d7119a380b143904f40b1ede801 |
| npm.cmd run lint | No diagnostics |
| npx.cmd tsc --noEmit | No diagnostics |
| npm.cmd test | 13 pass, 0 fail, 1 skipped HTTP parent test |
| npm run build | Exit 0; 25/25 generated entries; Next 16.1.6; old Browserslist notice |
| SEO_BASE_URL=http://127.0.0.1:3100 node --test tests/seo-http.test.mjs | 5 pass, 0 fail, 0 skipped (includes parent test) |
| node .validation/val-web-001/forms.cjs | Seven scenarios recorded; defect reproductions are expected observations, not acceptance passes |
| npm.cmd audit --json | 24 affected packages: 2 critical, 14 high, 7 moderate, 1 low |

Initial unqualified npm/npx PowerShell shim invocations were blocked by execution policy; explicit .cmd verification completed. Initial sandbox public HTTP requests could not connect; read-only escalated requests succeeded. First local browser harness attempt had an ambiguous aria-live locator (Next announcer plus form feedback); it was narrowed to form feedback and rerun. These were audit-tool issues, not website failures. No packages were installed, no existing tests edited.

## Screenshots

Viewport captures are 1440×1000 desktop and 390×844 mobile at page top. They are not full-page screenshots. No overflow was detected at sampled widths. The homepage desktop, Metricz mobile and demo mobile images were directly visually inspected; the remaining captures provide baseline reference, with automated DOM/layout checks.

- [about-1440.png](about-1440.png)
- [about-390.png](about-390.png)
- [book-demo-1440.png](book-demo-1440.png)
- [book-demo-390.png](book-demo-390.png)
- [contact-1440.png](contact-1440.png)
- [contact-390.png](contact-390.png)
- [home-1440.png](home-1440.png)
- [home-390.png](home-390.png)
- [metricz-1440.png](metricz-1440.png)
- [metricz-390.png](metricz-390.png)
- [shunter-1440.png](shunter-1440.png)
- [shunter-390.png](shunter-390.png)
- [solutions-custom-mining-software-1440.png](solutions-custom-mining-software-1440.png)
- [solutions-custom-mining-software-390.png](solutions-custom-mining-software-390.png)
- [solutions-digital-prestart-fleet-management-1440.png](solutions-digital-prestart-fleet-management-1440.png)
- [solutions-digital-prestart-fleet-management-390.png](solutions-digital-prestart-fleet-management-390.png)
- [solutions-mining-shutdown-management-1440.png](solutions-mining-shutdown-management-1440.png)
- [solutions-mining-shutdown-management-390.png](solutions-mining-shutdown-management-390.png)
- [solutions-mining-workforce-management-1440.png](solutions-mining-workforce-management-1440.png)
- [solutions-mining-workforce-management-390.png](solutions-mining-workforce-management-390.png)

## Limits

No actual GA ingestion, GA admin, GTM container admin, GSC query/indexing data, live email delivery, mobile device/field performance, comprehensive screen-reader evaluation or production security exploit test. No customer records were used. Security findings establish affected versions, not compromise.
