## Summary

Follow-up to #1, based on main after #4.

- Keep the entire conversation visible until reload. Send only the latest ten previous messages with each new question.
- Report coach calls and cost separately in the admin dashboard and CSV. Student totals include coaching. The diagnosis, plan and interview flow excludes it.
- Add a configurable per-student allowance across diagnoses, defaulting to 20 questions per day with a midnight UTC+8 reset. Show remaining questions and return HTTP 429 before inference when exhausted.
- Include weekly availability, job requirements, skill evidence, resume rewrite suggestions, detailed plan tasks and the latest completed interview feedback. Refresh consent to cover the additional feedback.

## Usage semantics

One accepted question consumes one slot, including when inference fails. Internal model retries consume no extra slots. Actual model calls are tracked separately. The concurrency guarantee relies on SQLite write serialization. Revisit this before migrating to PostgreSQL.

## Verification

- Local typecheck and build passed. All 94 unit tests and 6 desktop/mobile browser tests passed with mock AI, with browser retries disabled on the final run. The browser suite includes a seven-round transcript check and a failed follow-up followed by a retry.
- SQLite concurrency test with ten simultaneous submissions and a three-question allowance.
- Live model verification passed with **DeepSeek**: `node --env-file=.env --import tsx scripts/checkCoachHistory.ts` ran three synthetic Chinese turns — the second reply recalled the first-round Maple codename, the third retained both Maple and Cache, and the exit code was 0.
