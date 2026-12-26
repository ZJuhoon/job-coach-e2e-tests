## Summary

Display readiness for the same job description, coverage of up to eight skills, and mock interview scores for the same role. Task completion and application metrics use existing student events when the related features are installed.

## Verification

- TypeScript and unit tests passed on the feature branch.
- Browser regression test in `e2e/dashboard.spec.ts`. Browser tests use the mock provider.
- Manual check — Complete a diagnosis, open Home and check the score link. After tracking tasks and applications, revisit Home to check the totals.

## Integrated validation

Verified that Home displayed both DeepSeek-generated scores, one of six tasks completed, and one application in the combined build. Those last two metrics depend on the related feature branches.

The integrated build passed 94 unit tests and a production build. All 16 desktop/mobile scenarios passed across the initial run and targeted reruns with mock AI. Live checks used synthetic data separately.
