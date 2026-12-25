## Summary

This PR adds a job-search coach to the diagnosis page and disables DeepSeek thinking mode for structured JSON tasks. Students can ask questions and follow up in English or Chinese using their resume, target job, diagnosis and learning plan as context.

## Review updates

- Redact detected contact information from each question and both sides of the recent chat before calling the AI service.
- Explain what the AI service receives in the coach and the updated consent form. Require current consent for existing diagnoses too.
- Restrict the coach to the diagnosis owner. Other users, including admins viewing someone else’s diagnosis, receive HTTP 404.
- Preserve the draft on failure. Only add a question and answer to history after a successful response, so retrying does not duplicate the question.
- Keep valid replies even when the suggested questions are malformed. Retain up to three distinct, non-empty suggestions of at most 180 characters each.

Merged main through PR #2 (`1ab903d`), including the interview crash, JSON parsing and nested closing-tag fixes.

## Verification

- `npm test` passed 61 tests in 9 files.
- `npm run typecheck` passed.
- `npm run test:e2e` passed all 4 Playwright cases on desktop and emulated Pixel 7. Both profiles completed the interview and report flow, and the Chinese coaching flow with a simulated HTTP 503, draft recovery and a successful retry with the original chat history.

Browser tests used local Chromium, SQLite and the mock AI provider. DeepSeek request configuration was checked with a mocked provider, without a live API call.
