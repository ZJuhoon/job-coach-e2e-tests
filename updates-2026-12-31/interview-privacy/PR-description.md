## Changes
- Show students a preview when the existing contact filter detects email addresses, phone numbers or supported profile links. Send the filtered answer from the browser and preserve drafts on network errors.
- Apply the same filter on the server before persistence, follow-up, grading and summary generation. Filter earlier answers when reused.
- No new dependencies or database migrations. Existing records are not bulk rewritten. Detection is heuristic and does not guarantee anonymity.

## Verification
- TypeScript and production build passed. 92 unit and offline tests passed.
- Four desktop and mobile Playwright cases passed with the mock provider. The interview test checks both the preview and outgoing POST payload. Local runner used a custom Chromium path and extended timeouts.
- Service regression tests check new and older answers, scoring justifications, follow-up and persistence.
