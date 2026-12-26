## Summary

Manage saved jobs, applications, assessments, interviews, offers and rejections. Dates and notes are encrypted with the job details. Stage and interview flags are stored separately for statistics. Due reminders appear in the tracker only.

## Verification

- TypeScript and unit tests passed on the feature branch.
- Browser regression test in `e2e/applications.spec.ts`. Browser tests use the mock provider.
- Manual check — Add an application, set a past reminder, move it to Interview, check the conversion rate and delete the entry.

## Integrated validation

Using the browser, added a synthetic application, checked an overdue reminder and advanced it to Interview. The tracker updated correctly without an AI request.

The integrated build passed 94 unit tests and a production build. All 16 desktop/mobile scenarios passed across the initial run and targeted reruns with mock AI. Live checks used synthetic data separately.
