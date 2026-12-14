# Caption-only refinement — 14 December 2026

Ready for production approval. No production deployment performed.

The owner requested removal of “AI-generated industrial scene.” beneath the homepage hero. Candidate **299090c6d2cda06b3fe572c5f310e3e3da55ec74** removes that one figcaption line. There is no replacement caption, badge or disclosure. The hero image, alt text, responsive image configuration, reserved width, CSS, analytics, SEO and all other public content are unchanged. Internal image provenance and the generation prompt are retained, with a dated note recording this instruction.

Protected preview: https://valeron-site-luz01831m-dions-projects-820a4cef.vercel.app. Deployment **dpl_HmJLpoPFgGMowjj1hjXFmhdY3gjS**, READY **15:08:53.575 AWST**, same application SHA. Existing authorised OIDC access was used; deployment protection was not changed. This candidate supersedes 62970ff for production review. Subsequent documentation-only commits do not change the verified application candidate.

## Verification

- Vercel build READY and targeted page lint exit 0.
- Eight fresh browser loads: three desktop 1440×1000, three mobile 390×844, one 320×740 and one 768×1024. Mobile used 4× CPU slowdown, 100 ms latency and 1.6 Mbps download; browser cache disabled.
- CLS 0 in every load; no horizontal overflow, broken hero image or page errors. Primary hero CTAs remain within every tested viewport.
- Desktop and mobile screenshots visually reviewed. The caption's former space collapses naturally; existing section spacing and image proportions remain intact. Desktop hero becomes 33px shorter and its vertically centred copy moves 16.5px upward; this is the expected static layout adjustment, not a loading shift.
- Rendered main text matches the previous candidate exactly after removing the requested sentence and normalising whitespace. Heading structure, link inventory, title, description, canonical, Open Graph and structured data match.
- Git application diff is exactly one deleted line in app/page.tsx. Hero image, CSS, analytics code, dependencies and other pages are byte-unchanged. No Google loader appears on the preview.
- Production remains **cec51d9a2a37f734c20624b65d87dbc7648492a9 / dpl_5Vd13DyjDt5QSWeWewoXRu7JjCmi**.

Evidence: [results](evidence/caption-refinement/results.json), [desktop](evidence/caption-refinement/hero-1440.png), [mobile](evidence/caption-refinement/hero-390.png), [narrow mobile](evidence/caption-refinement/hero-320.png), [tablet](evidence/caption-refinement/hero-768.png). The original full validation evidence is retained; no unrelated tests or application changes were introduced for this one-line refinement. The previous evidence manifests describe the previous candidate; this refinement has its own manifest.

The [release procedure](RELEASE-PROCEDURE.md) now identifies the refined candidate. Production approval remains outstanding under the owner's original package instructions; VAL-WEB-003 has not commenced.
