# VAL-WEB-001 final release record

14 December 2026 / Australia/Perth. Owner conditionally authorised production release after final checks and protected preview verification, including acceptance of a minor cosmetic OG exception. Live GA4 settings and broader content/design changes remain prohibited.

## Pre-release checks

- Production and remote master remain ff66c7eaa9741d7119a380b143904f40b1ede801; production deployment dpl_4uQVxjG2ry6iVeeLpTrZg7Tn6UWL. This is the rollback reference.
- Candidate application files match the implementation SHA256 manifest. Commit identity will be recorded after freezing this candidate.
- Fresh dependency audit: 0 critical, 10 high, 7 moderate. Next 16.5.1, sharp 0.35.6, cross-spawn 7.1.2 remain patched. The 17 residual findings were reviewed against current source usage: no unacceptable production exposure identified for this release. This is a scoped reachability assessment, not a claim that those versions are fixed or risk-free. Keep the security backlog and reassess if input paths change.
- Resend outbound HTTP send does not call its receiving MIME parser, SMTP transport, webhook verifier or vulnerable UUID buffer operations. Development/build parser findings do not receive visitor input. Existing fixed recipients, plain-text message and field limits remain. See SECURITY-REMEDIATION.md and release-evidence/security-audit.json.
- OG visual comparison: same branding/copy, readable text, same 1200x630 PNG dimensions and no clipping. Local font metrics vary slightly; acceptable as a minor cosmetic exception under the owner's explicit authority, contingent on remote image functionality verification. No redesign or authored metadata change.
- Protected preview and final test results pending. Production release is not yet executed; no mandatory check is waived.
