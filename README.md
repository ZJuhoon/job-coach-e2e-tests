# ProtoTalent — Job Coach patches (feature + E2E tests)

Standalone copies of the two patches made for the **Job Search Coach** feature of ProtoTalent
(a student job-readiness app), so they can be read, reviewed and reused on their own.

- Upstream repository: <https://github.com/liwanghuan/proto-talent>
- Feature PR: <https://github.com/liwanghuan/proto-talent/pull/1> — *feat: add job search coach to the diagnosis page*
- Applied branch: `ZJuhoon/proto-talent` → `feat/job-coach`

## Files

| File | Based on | What it contains |
|---|---|---|
| `job-coach-feature.patch` | base `d2b26e7` (upstream `main`) → `368ea38` | the **Job Search Coach feature**: 6 new files + 3 modified + README (10 files, +428 / −9) |
| `job-coach-e2e.patch` | on top of `368ea38` → `e835e1b` | the **Playwright E2E test patch** for `e2e/full-flow.spec.ts` (+56 / −6) |
| `job-coach-complete.patch` | base `d2b26e7` → `e835e1b` | both commits combined, for a single `git apply` |
| `e2e/full-flow.spec.ts` | after the e2e patch | the resulting test file (same as on `feat/job-coach`) |

## The feature (`job-coach-feature.patch`)

Adds a **Job Search Coach** to the diagnosis page. New files:

```
app/api/diagnosis/[id]/coach/route.ts     API route
components/JobCoach.tsx                   chat panel component
lib/coach/jobCoach.ts                     context assembly
lib/llm/prompts/jobCoach.ts               prompt
lib/llm/schemas/jobCoach.ts               zod response schema
tests/jobCoach.test.ts                    unit tests
```

Modified: `app/diagnosis/[id]/page.tsx` (embeds the panel), `lib/llm/providers.ts`
(DeepSeek non-thinking mode for these bounded JSON tasks; provider key passed to the
OpenAI-compatible adapter), `tests/providers.test.ts`, `README.md`.

## The E2E tests (`job-coach-e2e.patch`)

- **Shared setup** — `openSampleDiagnosis(page, projectName)`: magic-link login, consent checkbox
  retried through `expect(...).toPass()` (React can attach its handler after the native checkbox
  changes), sample resume fixture + role, run diagnosis, wait for “Priority gaps”.
- **Unique e-mail** — `e2e-${projectName}-${randomUUID()}@example.com` per run.
- **New test: “student asks the job-search coach a question and follows up in Chinese”**
  - the *Job-search coach* heading is visible;
  - asks a Chinese question via “Your question” / “Ask coach”;
  - asserts the `POST /api/.../coach` response is 200 and the reply contains Chinese characters;
  - sends a follow-up and checks the request body keeps the previous exchange in `history`;
  - checks the chat log renders question → reply → follow-up → reply in order.

## Apply

From a checkout of `proto-talent` at upstream `main` (`d2b26e7`):

```bash
# option A — both patches in order
git apply job-coach-feature.patch
git apply job-coach-e2e.patch

# option B — one combined patch
git apply job-coach-complete.patch
```

Or simply use the `feat/job-coach` branch: <https://github.com/ZJuhoon/proto-talent/tree/feat/job-coach>

```bash
npm install
npm test            # unit tests: 8 files, 53 tests (run while preparing the PR)
npm run test:e2e    # Playwright — needs the app dev/DB environment and browsers
```

The patches were checked with `git apply --check` on `d2b26e7`; applying both reproduces the
`e835e1b` tree exactly. **The Playwright E2E run itself was not executed** while preparing this
repository.

## Provenance

Both commits were written for PR #1: `368ea38` (feature) and `e835e1b` (E2E tests).
This repository is a standalone copy of those diffs for review; the code belongs with the
upstream ProtoTalent project.
