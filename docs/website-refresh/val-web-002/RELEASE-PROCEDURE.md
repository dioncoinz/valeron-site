# Proposed production release and rollback

Permanent acceptance criterion: review every new or modified page against [SEO-STANDARD.md](../SEO-STANDARD.md), record evidence in [STANDING-SEO-REVIEW.md](STANDING-SEO-REVIEW.md), and report any material SEO deficiency before deployment. This requirement carries forward to all future packages.

15 December: approval of exact replacement **3b423733e5931e36c57c394eec0ef249dab750ad** has been received. The prior replacement-SHA gate below is resolved. Complete the owner's newly requested standing SEO review (requirements source requested) before deployment, then use this exact SHA and the unchanged rollback reference. See [current review](STANDING-SEO-REVIEW.md).

Release attempt stopped before deployment: approved 299090c fails archived-script lint. Replacement **3b423733e5931e36c57c394eec0ef249dab750ad** has identical application files and corrected documentation; its approval is pending. Do not deploy either commit until the replacement-SHA gate in [RELEASE-GATE.md](RELEASE-GATE.md) is resolved. After approval use the replacement exact SHA in the procedure below; rollback reference is unchanged.

Status: proposal only. The owner's VAL-WEB-002 implementation brief explicitly says “Stop at the production approval gate.” No production deployment has been performed for this package.

## Exact candidate for review

- Application commit: 299090c6d2cda06b3fe572c5f310e3e3da55ec74 (owner-requested caption refinement; supersedes 62970ff).
- Branch: work/val-web-002-homepage.
- Protected preview: dpl_HmJLpoPFgGMowjj1hjXFmhdY3gjS.
- URL: https://valeron-site-luz01831m-dions-projects-820a4cef.vercel.app.
- Production baseline / rollback target: dpl_5Vd13DyjDt5QSWeWewoXRu7JjCmi, commit cec51d9a2a37f734c20624b65d87dbc7648492a9.
- Baseline deployment URL: https://valeron-site-40u9pkq4h-dions-projects-820a4cef.vercel.app.

Documentation-only follow-up commits are separate from the exact application candidate above. Do not substitute a moving branch alias or latest deployment for the reviewed identity.

## After explicit owner production approval

1. Reconfirm approval covers the final candidate, generated image and retained metadata. If alternative metadata is requested, implement and reverify a new candidate first.
2. Fetch repository state; confirm master has not moved unexpectedly, working tree is clean, source hashes match the candidate, the protected preview is READY, and existing production is still the baseline. Confirm the rollback deployment remains retained and eligible. Review dependency advisories and rerun mandatory checks if elapsed time or new information warrants it.
3. Use the existing Git integration: fast-forward master to the exact approved application SHA without force-pushing; push master. Do not promote the preview build because its environment intentionally disables analytics and enquiry delivery. Confirm the resulting production build uses production configuration and the same application SHA. Do not change project environments, protection, live GA settings, URLs or indexing.
4. Record production deployment ID, SHA, previous deployment, timestamp and approval reference. Verify availability, desktop/mobile navigation, established product/solution paths, generated hero and OG images, metadata/canonicals, sitemap, robots and redirect attribution.
5. Verify G-SW6LXY29P7 only, one automatic page view per navigation, safe campaigns and no personal data. Intercept test collection to avoid reporting contamination. Recheck CTA placements and accepted-enquiry deduplication. Use isolated form responses and no-delivery API checks first; any genuinely delivered production enquiry must use a controlled synthetic identity and documented owner arrangement. Do not claim inbox receipt or live GA reporting without evidence.
6. If mandatory verification fails or a material regression occurs, restore the retained baseline using the existing Vercel rollback process. Record failed/restored IDs and times, then repeat essential checks. Do not use the older VAL-WEB-001 pre-remediation release. No database migration or other application change is involved.
7. Close VAL-WEB-002 only after successful production verification. Keep GA account checks and dependency maintenance assigned in the improvement register. VAL-WEB-003 needs separate authority.

If rollback eligibility or the expected baseline has changed, investigate before release. No rollback drill was performed during this package.
