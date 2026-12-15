# Analytics configuration and enquiry contract

14 December 2026. Deployed and verified in production; GA account settings unchanged. See [release record](PRODUCTION-RELEASE.md) and [six owner actions](GA4-OWNER-HANDOVER.md). The owner's approval supersedes the audit's proposed manual page-view architecture.

## Existing event ownership retained

**G-SW6LXY29P7** remains the sole destination. No G-NK69X651Y6, GTM container, new property or history migration. The direct tag owns automatic initial/history page views; no manual emitter or send_page_view:false. Existing enhanced measurement owns form_start/form_submit; no custom duplicate. form_submit is an interaction, never provider acceptance. The shared component requires VERCEL_ENV=production and the browser requires exact https://valeron.com.au origin. Preview/development, missing environment, localhost and deployment aliases fail closed.

## Privacy boundary

lib/analytics-policy.ts defines the 16 public paths, three interests, registered LinkedIn values, supported anchors and product enums. Before tag loading, unsupported query values/fragments are removed from the current address with history replacement preserving Next state. Guarded history push/replace and Back/Forward/hash handling preserve this boundary during navigation. Registered marketing data, anchors, public paths and canonicals remain. Unknown paths do not initialise the tag. If client history later encounters an unknown path, measurement stays suspended for that document, including return to a public path, so automatic referrers cannot expose the unknown URL. A fresh known-page load resumes normal tracking. This deliberately undercounts that exceptional navigation sequence. A page_location override alone failed the isolated history probe, so address cleanup is necessary while retaining automatic measurement.

Initial referrers retain approved same-site paths or recognised search/LinkedIn origins only. Automatic navigation referrers come from already-sanitised previous locations and can retain approved UTMs. Unrecognised referral domains lose referral detail; review the allowlist before adding sources. Custom fields are fixed/enumerated, with no DOM text, form values, errors or full URLs. Forms expose stable IDs/names and fixed /api/contact action so enhanced form metadata has no private destination.

All browser collection was intercepted. This verifies tested payloads, not GA ingestion, every browser extension or future changes to Google's script. New links/files/forms/embedded features require a new automatic-event privacy check. No consent policy was introduced or changed; existing cookie behavior and missing privacy notice remain owner review items. This package does not certify legal compliance.

## Accepted enquiry and retry contract

1. A synchronous client lock blocks simultaneous submission. Each payload snapshot receives a timestamp plus random UUID key. Unchanged retries reuse it; changed fields create a new attempt.
2. The server validates type, length and key age (23 hours, five-minute future allowance). Honeypot returns {ok:true,accepted:false}, without delivery. Invalid/expired/nonproduction requests never return acceptance.
3. Existing Resend HTTP send receives idempotencyKey=valeron-enquiry/<attempt>. This works across server instances; it is not an in-memory server lock. [Resend documents 24-hour key retention and repeat responses](https://resend.com/docs/dashboard/emails/idempotency-keys). The shorter accepted key age prevents normal retries after retention expires. Same key with changed payload conflicts at the provider.
4. Only a provider ID returns {ok:true,accepted:true,receipt:<opaque ID>}. This means provider acceptance, not inbox delivery. Refusal, ambiguous network failure or missing receipt returns safe 503 feedback; retry keeps the key.
5. Only that accepted response triggers generate_lead. Receipt markers are saved before enqueueing, using in-document memory, seven-day localStorage markers and Web Locks. Restricted storage falls back to in-document dedupe. Receipts never enter analytics payloads.

Attempt state lives in the mounted form. Reload/navigation away or a changed payload starts a new enquiry; independent keys are not semantic deduplication of a person's message. No personal form data is persisted. Malicious callers can create fresh keys; rate limiting remains backlog. External analytics cannot guarantee exactly-once ingestion: blocking, denied storage, crashes, offline loss or GA processing can suppress delivery. Mark-before-enqueue favours avoiding duplicates over retrying an uncertain analytics send. Tested successful/retry flows emit exactly once; bot/failure flows emit zero.

## Historical privacy and manual account actions

The original intercepted production probe demonstrated synthetic name/phone in page-location payloads. This establishes an exposure path, not actual historic personal data. Account access/report dates remain unavailable. An authorised administrator should, after approval, investigate a bounded date range for unsafe parameter names in location/referrer/campaign dimensions, inspect derived events and downstream exports, and retain redacted counts/dates only. Do not copy suspected identifying rows into this repository. Restrict access and stop unsafe campaign-link generation while investigating.

If real prohibited data is confirmed, prepare a separately approved scoped deletion request for affected dates/parameters/events, assess reporting loss and downstream copies, and review [Google's deletion process](https://support.google.com/analytics/answer/9940393). No historical deletion or live settings changes occurred. The deployed release contains the tested website path; it does not clean history or other sources.

Manual owner checks, not performed:

- Record property/stream and linked destinations; retain G-SW6LXY29P7. Export enhanced measurement, derived events, filters/redaction and key events. Keep automatic page views/form interactions; do not follow the superseded manual-pageview/custom-form proposal.
- Review generate_lead key-event status and duplicate account-created events. Proposed counting: once per event for accepted enquiries. Changes require approval.
- Optional event dimensions: form_name, solution_interest, product, cta_id, placement, page_path. Never receipts or identity fields.
- Confirm timezone/currency/retention and privacy policy. No live setting change is required merely to deploy this code.
- Following this completed rollout, verify actual ingestion and processed session attribution, and obtain dated GSC exports. Local and production interception cannot prove account reports.

Historical supplied figures: 53 active/new users, 47-second average engagement, 271 events, 60 sessions (40 direct, 13 Google organic), seven Book a Demo users. Reporting range is **unconfirmed and non-blocking**. Missing LinkedIn/key-event display does not establish zero activity.
## VAL-WEB-002 production status — 15 December 2026

The commercial homepage candidate retains the production-only architecture and G-SW6LXY29P7. Only five fixed homepage CTA placement values are added; see [event register](ANALYTICS-EVENT-REGISTER.md). Local production-mode regression uses intercepted collection and isolated enquiry responses; authenticated preview confirms the tag and real delivery remain disabled. No live GA setting was changed, and account reporting checks remain with the owner. Approved exact 3b423733e5931e36c57c394eec0ef249dab750ad is now production; [production verification](val-web-002/PRODUCTION-RELEASE.md) confirms the preserved architecture, page-view integrity, privacy and enquiries. The underlying VAL-WEB-001 contract remains unchanged.
