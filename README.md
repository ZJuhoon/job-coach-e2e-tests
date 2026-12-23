# ProtoTalent — Job Coach E2E tests

A standalone copy of the Playwright end-to-end test patch for the **Job Search Coach**
feature of ProtoTalent (a student job-readiness app).

- Upstream repository: <https://github.com/liwanghuan/proto-talent>
- Feature PR: <https://github.com/liwanghuan/proto-talent/pull/1> — *feat: add job search coach to the diagnosis page*
- Branch where the patch is applied: `ZJuhoon/proto-talent` → `feat/job-coach` → commit `e835e1b`

## Files

| File | Description |
|---|---|
| `job-coach-e2e.patch` | unified diff for `e2e/full-flow.spec.ts` (+56 / −6), applies with `git apply` |
| `e2e/full-flow.spec.ts` | the resulting test file after applying the patch |

## What the tests cover

- **Shared setup** — `openSampleDiagnosis(page, projectName)`: magic-link login, consent checkbox
  (retried through `expect(...).toPass()` because React can attach its handler after the native
  checkbox changes), sample resume fixture + role, run diagnosis, wait for “Priority gaps”.
- **Unique e-mail** — `e2e-${projectName}-${randomUUID()}@example.com` per run.
- **New test: “student asks the job-search coach a question and follows up in Chinese”**
  - the *Job-search coach* heading is visible;
  - asks a Chinese question through the “Your question” box and “Ask coach” button;
  - asserts the `POST /api/.../coach` response is 200 and the reply contains Chinese characters;
  - sends a follow-up and checks the request body carries the previous exchange in `history`;
  - checks the chat log renders question → reply → follow-up → reply, in order.

## Apply

From a checkout of `proto-talent` on `feat/job-coach`:

```bash
git apply job-coach-e2e.patch
# or simply replace e2e/full-flow.spec.ts with the copy in this repository
npm run test:e2e
```

Running the e2e suite needs the app's dev/DB environment and Playwright browsers. The patch was
checked with `git apply --check` and applied cleanly on the branch; **the e2e test itself was not
executed** when this was prepared.

## Provenance

The patch was written for PR #1 and pushed to `feat/job-coach` as commit `e835e1b`. This
repository is a standalone copy so the test can be read and reused on its own. Test code is
distributed for use with the upstream ProtoTalent project.
