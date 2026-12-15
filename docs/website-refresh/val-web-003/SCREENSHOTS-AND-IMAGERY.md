# VAL-WEB-003 — screenshots and imagery requirements

Captured 15 December 2026 from the existing production website. These are **audit screenshots of the current page**, not a proposed design or proof of Shunter product release status. No product application or customer database was accessed. The browser blocked third-party collection and made no enquiry submissions.

## Current-page screenshots

| Viewport | Hero | Full page |
|---|---|---|
| Desktop 1440×1000 | [Desktop hero](evidence/shunter-hero-1440.png) | [Desktop page](evidence/shunter-full-1440.png) |
| Tablet 768×1024 | [Tablet hero](evidence/shunter-hero-768.png) | [Tablet page](evidence/shunter-full-768.png) |
| Mobile 390×844 | [Mobile hero](evidence/shunter-hero-390.png) | [Mobile page](evidence/shunter-full-390.png) |
| Narrow mobile 320×740 | [Narrow hero](evidence/shunter-hero-320.png) | [Narrow page](evidence/shunter-full-320.png) |

Section evidence: [desktop modules](evidence/shunter-modules-1440.png), [mobile modules](evidence/shunter-modules-390.png), [desktop gallery](evidence/shunter-gallery-1440.png), [mobile gallery](evidence/shunter-gallery-390.png), [desktop assurance](evidence/shunter-assurance-1440.png), [mobile assurance](evidence/shunter-assurance-390.png), [desktop conversion](evidence/shunter-conversion-1440.png), [mobile conversion](evidence/shunter-conversion-390.png). Related solution samples: [Workforce mobile](evidence/mining-workforce-management-mobile.png), [shutdown mobile](evidence/mining-shutdown-management-mobile.png).

The sticky site header can appear within a tall element/full-page screenshot when the browser scrolls the section into view. This is a capture artefact of stitching/element clipping, not evidence that a header is embedded in the gallery. Hero viewport captures provide the clean initial-view reference. Original dimensions are retained; a document viewer may scale tall screenshots and make text appear smaller than at the actual viewport.

Visual review: desktop hero remains balanced; tablet stacks the hero cleanly; 390px CTAs are visible before the image. The 320px secondary CTA extends below the initial viewport, requiring scrolling. No horizontal overflow was recorded. Desktop screenshot detail is too dense for useful reading at roughly 348px display width on mobile. The large gallery and stacked feature pills contribute to a 12,416px page at 390px width. Improve information hierarchy and image usefulness rather than merely shrinking text.

## Existing website-owned product image inventory

Full SHA-256 hashes, exact byte sizes and dimensions are in [audit.json](evidence/audit.json). Sizes below are decimal kB, rounded. File names are historical asset names; they do not alter the approved commercial module names.

| File under public/images/shunter | Dimensions / size | Proposed association | Evidence and disposition |
|---|---|---|---|
| dashboard.webp | 1885×904 / 171 kB | Shared Dashboard | Current hero. Origin/current-release match not established in local provenance. Verify or replace with approved current capture; not a separate commercial module |
| assets.webp | 1911×903 / 138 kB | Assets & Maintenance | Existing asset overview; confirm genuine capture provenance, current release and useful detail |
| maintenance.webp | 1912×909 / 154 kB | Assets & Maintenance | Existing maintenance overview; avoid treating maintenance as separate licensed module |
| inspections.webp | 1896×904 / 249 kB | Assets & Maintenance | Existing inspection view; verify actual workflow/data and current readiness |
| mobile-operator-v2.webp | 568×901 / 115 kB | Assets & Maintenance / operator experience | Existing mobile equipment view. No offline/native-app claim follows from this image. Verify source and entitlement boundaries |
| mobile.webp | 568×901 / 115 kB | Historical duplicate | Identical SHA-256 to mobile-operator-v2.webp; not a new screen or additional capability. No deletion in this planning task |
| workforce.webp | 1893×895 / 218 kB | Workforce | Existing general gallery image; current-release provenance unverified |
| workforce-request.webp | 1440×900 / 50 kB | Workforce | Genuine historical persisted synthetic-data test capture documented in landing-page-evidence.md. Not a fresh production screenshot |
| workforce-assignments.webp | 768×650 / 28 kB | Workforce | Genuine historical assignment-detail crop, y=1214 from original tablet capture; documented crop and synthetic data |
| scheduling.webp | 1894×909 / 206 kB | Operations, subject to technical verification | Do not infer advanced Projects scheduling from its title or visual appearance |
| inventory.webp | 1894×900 / 239 kB | Inventory & Logistics | Existing dashboard; no proof of complete stock, logistics or BOM workflows |
| documents.webp | 1908×910 / 176 kB | Documents | Existing document overview; verify lifecycle and standalone commercial readiness; supporting document access is not proof of all module features |

The two Workforce captures are the only Shunter images with explicit genuine-capture provenance found in [the local evidence record](../../landing-page-evidence.md). This is not an assertion that other images are fabricated; it is a documentation gap. A screenshot proves only what is visible in a particular captured state, not backend persistence, commercial availability or current production readiness.

## New capture requirements, by approved module

| Module | Minimum useful evidence image | Purpose / publication gate |
|---|---|---|
| Projects | No released-product illustration commissioned until readiness confirmed; later a verified project workflow and outcome | Avoid implying advanced planning/reporting is available. Development material must remain explicitly identified and separately approved |
| Assets & Maintenance | Equipment record/history; one verified maintenance or defect follow-up; mobile prestart/inspection if released | Demonstrate a concrete first-module task. Prefer two or three useful views over a large generic gallery |
| Workforce | Current request-to-assignment/readiness workflow, ideally updating the two historical captures | Show requirements, review and readiness without implying automated messaging, payroll or optimised rosters |
| Inventory & Logistics | Verified stock/location/transaction view and relevant operational task | Include BOM only after mapping/functionality verification. No fabricated logistics, purchasing or MRP screens |
| Documents | Verified document lifecycle/access task, not just a navigation overview | Show revision/approval/publishing only if released and approved; distinguish independent module functions from shared access |
| Operations | Verified booking/allocation/work follow-up task | Establish boundary from Projects; no critical path, optimisation or autonomous scheduling implication |

For each approved capture record: product release version and commit; route/workflow; capture date; source environment; operator/verifier; synthetic-data status; applicable module/access configuration; exact original file; dimensions; crop coordinates/compression; SHA-256; owner publication approval; and limitations. Keep source records internal as appropriate. Do not copy private release manifests, personal/customer data, credentials or commercial pilot names into public evidence.

Use an authorised demonstration environment with synthetic records. Do not alter Shunter in this website package to manufacture screenshots. No AI-generated product UI, invented charts, customer outcomes or fake screens are proposed. Existing industrial imagery is not required to solve this product-page evidence gap; a broader visual redesign is out of scope.

## Presentation requirements for implementation approval

- Put each image beside the verified problem/benefit it supports. A shared Dashboard may illustrate orientation but cannot stand in for six module proofs.
- Preserve aspect ratios and intrinsic dimensions. Use responsive WebP/AVIF only after confirming UI text remains legible; avoid excessive compression.
- Match image `sizes` to actual layout. The current DPR1 desktop gallery asks for 1200px variants for roughly 578px-wide cards; tablet gallery cards are about 330px wide but use a full-viewport size hint.
- Offer an accessible full-size link or keyboard-operable detail view. Use deliberate crops for mobile, retain an honest full-context reference and never alter values/statuses to improve marketing.
- Write alt text describing the actual task shown, such as “Shunter Workforce request with candidate matching and readiness status” only when that content is present. Avoid repeating the whole feature list in every image.
- Use accurate provenance captions where needed for synthetic/test captures; do not imply customer results. The prior homepage industrial-image caption decision does not remove product evidence requirements.
- Recheck text contrast: current gallery captions are about 3.68:1 on the dark background. Keep key task information available as readable page text, not exclusively embedded in screenshots.

No website image was changed, generated or replaced during this planning review.
