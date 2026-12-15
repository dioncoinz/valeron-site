# Before-and-after homepage screenshots

**Production verification, 15 December 2026:** [desktop hero](release-evidence/verified-hero-1440.png), [tablet hero](release-evidence/verified-hero-768.png), [mobile hero](release-evidence/verified-hero-390.png), [narrow mobile](release-evidence/verified-hero-320.png), [desktop full page](release-evidence/production-full-1440.png), [mobile full page](release-evidence/production-full-390.png). Approved imagery retained; caption absent, no overflow/CLS. [Release record](PRODUCTION-RELEASE.md).

## Historical implementation record

Earlier status statements below are retained for audit history and superseded by the current release record above.

Latest caption-only refinement, candidate 299090c: [desktop hero](evidence/caption-refinement/hero-1440.png), [mobile hero](evidence/caption-refinement/hero-390.png), [320px](evidence/caption-refinement/hero-320.png), [tablet](evidence/caption-refinement/hero-768.png). The earlier full-page comparisons below retain the former caption as historical evidence; no other content or styling changed.

Before: live production at cec51d9a2a37f734c20624b65d87dbc7648492a9.
After: protected Vercel preview at 62970ffa14a62e819f09a97add8964d70e058467. This supersedes the initial candidate after a bounded image-width fix eliminated an observed loading shift.

Desktop viewport 1440×1000; mobile 390×844; full-page captures include all content. Founder “before” shows the previous industry-credibility section, which had no founder portrait.

| View | Desktop before | Desktop after | Mobile before | Mobile after |
|---|---|---|---|---|
| Full homepage | [Before](evidence/before-full-1440.png) | [After](evidence/after-full-1440.png) | [Before](evidence/before-full-390.png) | [After](evidence/after-full-390.png) |
| Hero | [Before](evidence/before-hero-1440.png) | [After](evidence/after-hero-1440.png) | [Before](evidence/before-hero-390.png) | [After](evidence/after-hero-390.png) |
| Shunter flagship | [Before](evidence/before-shunter-1440.png) | [After](evidence/after-shunter-1440.png) | [Before](evidence/before-shunter-390.png) | [After](evidence/after-shunter-390.png) |
| Founder / credibility | [Before](evidence/before-founder-1440.png) | [After](evidence/after-founder-1440.png) | [Before](evidence/before-founder-390.png) | [After](evidence/after-founder-390.png) |
| Final conversion | [Before](evidence/before-conversion-1440.png) | [After](evidence/after-conversion-1440.png) | [Before](evidence/before-conversion-390.png) | [After](evidence/after-conversion-390.png) |

The local-* images are earlier implementation checks before the owner requested generated imagery. verified-* are final responsive/accessibility checks. Use after-* for the production approval review.
