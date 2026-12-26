## Summary

Use existing diagnosis snapshots to compare skill coverage and readiness. Warn when jobs differ. Review suggestions and edit a local, contact-redacted draft before downloading TXT. Edits do not overwrite stored data.

## Verification

- TypeScript and unit tests passed on the feature branch.
- Browser regression test in `e2e/resume-versions.spec.ts`. Browser tests use the mock provider.
- Manual check — Run two diagnoses, select baseline and comparison, then edit, reset and download a copy.

## Integrated validation

DeepSeek scored two different synthetic resumes at 24 and 83 for the same backend job. The comparison showed both scores. The downloaded TXT matched the editable draft. These scores are not a before-and-after improvement claim.

The integrated build passed 94 unit tests and a production build. All 16 desktop/mobile scenarios passed across the initial run and targeted reruns with mock AI. Live checks used synthetic data separately.
