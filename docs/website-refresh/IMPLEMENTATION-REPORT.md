# VAL-WEB-001 controlled implementation review

**Final status: VAL-WEB-001 CLOSED, 14 December 2026.** Production commit cec51d9a2a37f734c20624b65d87dbc7648492a9, deployment dpl_5Vd13DyjDt5QSWeWewoXRu7JjCmi, READY at 13:56:13.956 AWST. Protected preview and mandatory production verification passed. See [final release record](PRODUCTION-RELEASE.md), [release register](RELEASE-REGISTER.md) and [GA4 owner actions](GA4-OWNER-HANDOVER.md).

Both critical dependency findings are resolved in production. The minor OG rendering exception was accepted after remote comparison; 17 noncritical security findings remain a reviewed maintenance backlog. One controlled production enquiry was accepted and its exact-key replay deduplicated; GA collection was intercepted. Account reporting and inbox receipt remain unverified.

## Historical implementation review — superseded release gate

The following records the earlier local implementation stage. Its uncommitted, approval-pending and no-production-test statements were accurate then; the final release record above supersedes them.

14 December 2026 / Australia/Perth. **Stopped at the production approval gate.** Candidate is on work/val-web-001-controlled, uncommitted and unpushed. No production deployment, live GA/GTM setting, environment setting, other application, infrastructure or historical-data change occurred. VAL-WEB-002 has not started.

## Stage results

| Stage | Result | Evidence / qualification |
|---|---|---|
| 1. Security triage | PASS | Both critical package findings removed: Next 16.1.6 to 16.5.1, cross-spawn 7.0.6 to 7.1.2; aligned Next lint tooling and transitive sharp 0.35.6. Before 24 findings, after 17 (0 critical, 10 high, 7 moderate). [Security summary](SECURITY-REMEDIATION.md) records advisory applicability and residual risk |
| 2. Analytics privacy | PASS for tested transmission paths | Initial URL/referrer, campaign values, history/hash navigation, unknown paths and form fields tested with synthetic prohibited values; none in intercepted collection. Historical investigation/deletion options documented, not executed |
| 3. Enquiry integrity | PASS for defined attempt contract | Synchronous client lock plus provider idempotency; acceptance requires provider receipt. 14 desktop/mobile scenarios plus concurrency, lost-response replay and route tests pass. Failed/bot outcomes emit no lead |
| 4. Commercial tracking | PASS for existing triggers | generate_lead, demo/product CTA and enhanced form_start verified. Automatic page views retained. Outbound-product hook dormant because no approved link exists; download/calculator remain future specifications |
| 5. Marketing attribution | PASS transport; account reporting unverified | Registered LinkedIn UTMs survive initial page view and examples/shutdown redirects; clean canonicals and one navigation view preserved. Processed session reporting requires account access |
| 6. Regression verification | PARTIAL - generated OG exception | Production/preview build, lint, types and 24 tests pass; desktop/mobile flows and dev/preview isolation pass. All 16 pages preserve title/description/canonical/H1/robots/schema/links; 20 website screenshots unchanged. Homepage generated OG URL fingerprint/rendering differs; see below |
| 7. Release preparation | PASS at local review gate | Audit/improvement/event/release registers, security summary, evidence, manifest, manual account actions and deployment/rollback procedures prepared. Remote preview and production acceptance are not claimed |

**Production readiness is held for owner review, including the generated OG exception and remote deployment verification.** No unresolved critical candidate findings, material leak in tested analytics paths or unreliable lead emission was found. Production remains the old, vulnerable baseline until approved rollout; candidate results do not imply live remediation.

## Implemented behavior

G-SW6LXY29P7 remains the sole destination. The direct tag still owns automatic initial/history views, and enhanced measurement still owns form_start/form_submit. No manual page-view or custom form-start owner was added. Production environment plus exact canonical origin gates collection. URL/referrer and fixed event allowlists protect current transmission paths; registered campaign values and supported anchors survive. This removes unsupported address-bar query/fragment data before the automatic tag sees it.

API honeypot outcomes explicitly reject commercial acceptance. The client reuses an opaque attempt key for unchanged retries; the server passes it to Resend's supported idempotency mechanism across instances. Confirmed provider IDs qualify as acceptance; safe errors and no lead follow refusal/uncertainty. Receipt-based browser dedupe adds no private fields to events. Nonproduction server delivery is disabled even when existing email credentials are present. No synthetic enquiry reached the real provider.

See [accepted contract and limits](ANALYTICS-CONFIGURATION.md): keys valid 23 hours; mounted-form retry scope; fresh keys/reloads are new attempts; no universal exactly-once GA ingestion guarantee; no semantic spam dedupe or rate limiter. Real inbox delivery and GA account ingestion are deliberately untested.

## Verification evidence

- [tests.txt](implementation-evidence/tests.txt): 24 passing tests, zero skipped with SEO_BASE_URL pointing to loopback. Includes eight simultaneous requests across separate handler instances, provider failure/lost-response retry, invalid/honeypot/expired/nonproduction outcomes, receipt event dedupe and HTTP checks.
- [Production build](implementation-evidence/build-production.txt), [preview build](implementation-evidence/build-preview.txt), [lint](implementation-evidence/lint.txt), [typecheck](implementation-evidence/typecheck.txt): pass. Initial restricted font download failed; production builds succeeded with network available. Dev isolation used fallback fonts when its restricted font request failed; visual comparisons use the successful production build. Existing browser-data staleness warning remains, with no unrelated update.
- [Browser matrix](implementation-evidence/browser-results.json): success, delivery failure, network failure, honeypot, eight rapid simultaneous dispatches, malformed response and failure-then-retry at 1440 and 390 pixels. Success/double/retry each one lead, other outcomes zero; double-dispatch one POST; retry stable key. One enhanced form_start per form document, no overflow or uncaught page errors. Expected mocked 503/network console failures are recorded, not hidden.
- [Extra browser checks](implementation-evidence/extra-browser.json): contact, Metricz and shutdown success each one correctly classified lead and form_start; unknown private path produces no collection; returning from an unknown history path remains suppressed to protect automatic referrers; private campaign/referrer values absent. Workforce context is covered by the main matrix.
- [Navigation/CTA evidence](implementation-evidence/browser-results.json): one initial, client, Back and Forward page view; unknown query/hash cleanup causes no duplicate; product and demo CTA each one event. Known campaign values survive and canonical remains clean. Keyboard form submission is covered in extra checks.
- [Preview isolation](implementation-evidence/isolation-preview.json), [development isolation](implementation-evidence/isolation-development.json): both tested under a mapped production origin, no tag, gtag or collection. Local-origin production build also suppresses the tag. Server guard tested with preview/development/missing environment and a mocked provider.
- [SEO/screenshot comparison](implementation-evidence/seo-comparison.json): 16 routes, robots/sitemap byte-identical, 20 viewport screenshots at 1440x1000 and 390x844 have zero differing pixels above channel threshold 16; no overflow. Homepage and submitted mobile form screenshots visually inspected. Source SEO/content/style files are unchanged.

The browser harness maps canonical URLs to the loopback candidate. It loads the existing Google configuration but answers every analytics collection request with local 204 and intercepts every enquiry POST. It never fetches production page HTML or sends test analytics to GA. The separate OG comparison makes read-only public image requests. Harness copies and raw evidence are retained under implementation-evidence; evidence/ remains the frozen audit baseline.

## Generated Open Graph exception

The candidate following the Next security update changes the homepage image query fingerprint from 19908df5a82f6f6c to 5347864517078e08 and metadata property order. The image path, title/description/alt, dimensions and content remain the same, but text metrics shift slightly in the locally generated PNG. This Windows candidate versus Vercel production comparison does not isolate renderer-version effects from platform/font effects; a remote candidate preview must clarify that difference. [Pixel comparison](implementation-evidence/og-asset-comparison.json): 4.5407% differ above channel threshold 16. View [production image](implementation-evidence/og-production.png) and [candidate image](implementation-evidence/og-candidate.png).

This is not a byte-identical SEO baseline pass and is not silently waived under the no-SEO-change constraint. No authored metadata or image source was edited to hide the difference. Explicitly accept this security-update artifact at the gate or separately approve an image-preservation change. No homepage redesign or commercial copy change was made.

## Changed files and review scope

| Files | Purpose |
|---|---|
| package.json, package-lock.json | Targeted security versions and required toolchain/transitive resolutions |
| components/GoogleAnalytics.tsx, components/AnalyticsRuntime.tsx | Environment-gated direct runtime |
| lib/analytics-browser.ts, lib/analytics-policy.ts | URL/referrer safety, existing tag initialization, automatic ownership, CTA dispatch and registered vocabularies |
| lib/analytics.ts | Safe accepted-lead event and receipt dedupe |
| lib/enquiry-contract.ts | Shared attempt-key format/lifetime validation |
| components/ContactForm.tsx, components/DemoContactForm.tsx | Synchronous submission state, retry key, accepted response handling, safe form metadata |
| app/api/contact/route.ts | Validation, explicit acceptance, provider idempotency, safe failures and nonproduction isolation |
| app/examples/page.tsx | Preserve registered campaign values through existing redirect; now dynamic to read query |
| tests/contact-route.test.mjs, tests/analytics-integrity.test.mjs | Updated contract and meaningful privacy/concurrency/retry regression tests |
| docs/website-refresh/ | Audit and release review, source/evidence manifests, frozen baseline plus candidate evidence |

Ignored .validation utilities and local build outputs are not production source. No .env values were copied into evidence. No other application files were modified; existing installed Playwright was used read-only. All authored public page content, CSS, SEO metadata, route hierarchy and product positioning remain unchanged.

## Outstanding gate items

Review generated OG exception and remaining noncritical dependency risks; verify the exact candidate in an existing protected Vercel Preview before production approval. Actual GA property/settings, processed attribution, historical privacy investigation, consent/privacy policy and inbox smoke test remain owner actions. The unknown historical reporting date range is explicitly non-blocking. Existing contrast/mobile-menu/social-metadata backlog remains untouched.

[Release procedure and rollback](RELEASE-REGISTER.md) records the exact baseline deployment and warns that rollback reintroduces the original security/privacy defects. Manual GA actions are in [configuration](ANALYTICS-CONFIGURATION.md); no page-view settings cutover is required. This package remains open at the production gate.
