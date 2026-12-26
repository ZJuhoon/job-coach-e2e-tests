## Summary

Memory defaults to off. Saving retains up to 200 messages and editable preferences per diagnosis. The AI receives preferences and up to ten recent messages. Users can clear memory. Consent changes to 2026-12-v4 and the prompt to job-coach@3.

## Verification

- TypeScript and unit tests passed on the feature branch.
- Browser regression test in `e2e/coach-memory.spec.ts`. Browser tests use the mock provider.
- Manual check — Opt in, save preferences, ask a question and reload. Clear memory, reload and verify the transcript is gone.

## Integrated validation

In three live DeepSeek turns with page reloads, the coach recalled the randomized project identifier and the preference identifier. Clearing memory removed the saved row and disabled restoration.

The integrated build passed 94 unit tests and a production build. All 16 desktop/mobile scenarios passed across the initial run and targeted reruns with mock AI. Live checks used synthetic data separately.
