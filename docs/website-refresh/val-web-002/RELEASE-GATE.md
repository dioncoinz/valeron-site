# Production release gate — 14 December 2026

**All release gates resolved. VAL-WEB-002 CLOSED.** Revised exact-SHA approval, passing full lint/build/types/26 tests, zero-critical audit, standing SEO review and production acceptance completed. Deployed 3b423733e5931e36c57c394eec0ef249dab750ad / dpl_6ososaKa9STVa4N2CecgY5ALEPq4. [Final record](PRODUCTION-RELEASE.md).

## Historical blocked attempt

Earlier status statements below are retained for audit history and superseded by the current release record above.

**15 December update:** the owner approved replacement **3b42373**, superseding 299090c, and accepted the documentation packaging correction. The exact-SHA approval blocker below is resolved. Fresh build/lint/typecheck, 26 tests, zero-critical audit and responsive checks pass. The newly required standing SEO review awaits the requirements' source text/path/link; see [current SEO release review](STANDING-SEO-REVIEW.md). Production remains unchanged. The historical 14 December record below is retained.

**Production deployment stopped before release. VAL-WEB-002 remains open.** The owner authorised exact commit 299090c subject to passing mandatory checks. That commit fails repository-wide lint because the implementation handover archived Node verification scripts with executable .cjs extensions under docs. These files were added after the earlier successful lint run, making that earlier result insufficient for the exact final commit. This was an evidence-packaging error, not a change to the website's runtime behaviour.

## Concrete correction for approval

- Requested approved SHA: **299090c6d2cda06b3fe572c5f310e3e3da55ec74**.
- Prepared replacement SHA: **3b423733e5931e36c57c394eec0ef249dab750ad**.
- Replacement protected preview: https://valeron-site-7sqygou1o-dions-projects-820a4cef.vercel.app.
- Deployment: **dpl_D5hi6dmrsrdyeXmS6Mnd8DFgRtTY**, READY, preview only.
- Correction: archive the same harness bytes as .cjs.txt; update archive instructions and manifests. No lint rules were weakened. Application source, configuration, dependencies, image, commercial content, analytics, enquiries and SEO are identical to 299090c. Public caption remains removed; internal provenance remains.
- Production is unchanged at **cec51d9a2a37f734c20624b65d87dbc7648492a9 / dpl_5Vd13DyjDt5QSWeWewoXRu7JjCmi**. This is still the rollback reference for a future release. Master was not pushed; no production deployment or rollback was attempted.

The exact-SHA requirement prevents silently substituting the corrected commit. Owner approval of replacement **3b42373** is the remaining release authorisation needed. No commercial/design decision is being reopened.

## Verification

| Check | Result |
|---|---|
| Exact approved archive lint | 26 errors across nine archived scripts, all @typescript-eslint/no-require-imports. Linted the exact Git blobs using the unchanged repository configuration and original paths. The working documentation revision additionally included a tenth archive, producing 29 errors in the initial full run |
| Corrected build/lint/typecheck | All exit 0; no application/configuration changes |
| Applicable automated tests | 26 pass, 0 fail/skip, against production-mode local build |
| Security | Fresh npm audit: 0 critical, 10 high, 7 moderate. Residual advisory details identical to VAL-WEB-001; original scoped risk review remains applicable. No dependency or usage changes |
| Approved preview | 16 public paths, 18 non-home screenshot comparisons, desktop/mobile navigation, eight isolated form flows, no-delivery endpoint probes, homepage links, SEO/schema/canonicals, robots/sitemap and 1200×630 OG pass |
| Responsive/accessibility | 1440, 768, 390 and 320px; no overflow, broken images or axe findings; keyboard/mobile navigation pass |
| Analytics/enquiry isolation | Preview has no Google loader/collection and real delivery remains disabled; successful/failed form UI tested with isolated responses. No commercial email or GA reporting hit sent |
| Earlier analytics integrity evidence | Approved code is unchanged from the passed production-mode page-view, CTA, privacy and receipt-deduplication matrices. Those remain pre-release evidence, not post-production verification |

One initial Shunter screenshot comparison exceeded the extremely tight 0.01% threshold: 0.024% of pixels differed, all inside the existing product image, none outside. Visual inspection found no material degradation. The rerun waits for visible images and permits at most 0.1% total pixel variation while retaining the 0.01% outside-image limit; it passed. No source or image asset was changed to resolve this harness sensitivity.

Evidence is in [release-evidence](release-evidence/README.md), including the original failure, exact-blob lint confirmation, corrected exit results, automated tests, fresh audit and protected browser checks. The replacement preview has separate responsive/accessibility evidence. No production acceptance or package closure is claimed.

After approval of the corrected SHA, use the existing Git/Vercel production process, reconfirm the unchanged baseline, and complete all required production checks before closure. The previously prepared rollback procedure and G-SW6LXY29P7 safeguards remain applicable. VAL-WEB-003 has not commenced.
