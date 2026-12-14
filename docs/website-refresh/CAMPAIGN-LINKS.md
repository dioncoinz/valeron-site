# Marketing attribution and campaign links

14 December 2026. Implemented naming convention preserved from the owner's brief.

| Parameter | Approved vocabulary / rule |
|---|---|
| `utm_source` | `linkedin` |
| `utm_medium` | `dm`, `organic_social`, `profile` |
| `utm_campaign` | `shunter_assets`, `shunter_workforce`, `shunter_operations`, `shunter_platform`, `metricz`, `valeron_brand` |
| `utm_content` | Registered nonpersonal creative/placement identifier, e.g. `workforce_overview_v1`; lowercase underscores; never recipient identifiers |

An example: `https://valeron.com.au/solutions/mining-workforce-management?utm_source=linkedin&utm_medium=organic_social&utm_campaign=shunter_workforce&utm_content=workforce_overview_v1`.

## Current observed behavior

HTTP-to-HTTPS and WWW-to-apex 308 redirects preserve all four parameters in the frozen production audit. The candidate retains the existing shutdown 308 behavior. The examples redirect previously lost campaign values; it now preserves registered values through the same 307 destination /solutions and drops unregistered data. [Candidate redirect evidence](implementation-evidence/seo-comparison.json).

Ordinary Next internal links use clean destination paths; they do not append landing UTMs. Focused browser evidence confirms the initial intended page view includes campaign values, and the next client page view has the destination and previous-page referrer. Removing campaign text from the address bar on internal navigation does not by itself establish attribution loss. GA session reporting remains unverified because collection was intercepted and no account access was available. Avoid tagging internal links with new UTMs; retain acquisition context through the same GA session. Confirm this in account reporting before acceptance.

No existing external product application links were discovered; cross-domain attribution is therefore not configured or required by this audit. Do not introduce cross-domain tracking into Shunter/Metricz as part of this package.

The requested medium values are retained. Validate how they appear in default channel groups; custom `dm`/`profile` labels may require reporting by session source/medium or a custom channel group, rather than assuming every LinkedIn visit groups as Organic Social. [Google channel grouping rules](https://support.google.com/analytics/answer/9756891) are the reference; no grouping settings were changed.

## Repeatable generation

Use a URL builder rather than string concatenation. This example can run locally in a browser console or Node; it only prints a link and makes no network request:

```js
const link = new URL('https://valeron.com.au/book-demo');
link.searchParams.set('interest', 'mining-workforce-management');
for (const [key, value] of Object.entries({
  utm_source: 'linkedin',
  utm_medium: 'dm',
  utm_campaign: 'shunter_workforce',
  utm_content: 'workforce_overview_v1',
})) link.searchParams.set(key, value);
console.log(link.href);
```

Record each approved creative value and destination in the marketing link register before use. Check the spelling, path, campaign vocabulary and absence of personal/sensitive data. A character-pattern check alone cannot ensure privacy; content values must be reviewed and registered. Do not include names, emails, phone numbers, customer/company names or personalised identifiers in any UTM.

## Repeatable verification procedure

1. In an isolated browser, open the generated URL and inspect the entire redirect chain. Assert all four values and any allowlisted demo `interest` survive to the landing page.
2. With analytics transport intercepted, confirm the single intended initial page view has only safe registered parameters. Click through to a product and demo form; verify route behavior, product context and no duplicate page views.
3. In an owner-approved analytics test session, inspect DebugView/Realtime in the confirmed stream, then processed Traffic acquisition using session source/medium and campaign. Confirm the same session across internal navigation; cookie/consent loss can affect it.
4. Test `dm`, `organic_social`, `profile`, and a sample of each campaign. Include HTTP, WWW, shutdown legacy and examples legacy entry points. Test unrelated query removal from analytics without changing canonicals or public page content.
5. Save date, exact nonpersonal test link, destination, screenshot/report evidence and result in the release register. Distinguish intercepted transport tests from actual ingestion.

The historical dashboard's lack of explicitly identified LinkedIn traffic is not proof that none arrived; untagged direct messages can be categorised elsewhere. Do not relabel historical direct sessions without evidence.

## Candidate campaign registry

The source allowlist in lib/analytics-policy.ts enforces the table above. Registered utm_content values: workforce_overview_v1, assets_overview_v1, operations_overview_v1, platform_overview_v1, metricz_overview_v1, brand_overview_v1, profile_header, baseline_audit. Unknown or duplicate keys/values are removed before tracking; utm_term and arbitrary campaign text are not accepted. Add reviewed nonpersonal creatives to source before publication. The clean canonical does not include campaign parameters.

[Browser evidence](implementation-evidence/browser-results.json) retains all four approved landing values, with one page view and correct internal navigation. [Redirect evidence](implementation-evidence/seo-comparison.json) verifies examples/shutdown behavior. Actual processed session attribution remains an owner-approved account check, not claimed complete.
