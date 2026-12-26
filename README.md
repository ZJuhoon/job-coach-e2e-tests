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

---

## 2026-12-25 review update — `pr1-update/`

A newer snapshot of PR #1 after the review round. Branch head **`1f1d493`**
(“Protect job coach chats and keep questions recoverable on retry”) — pushed to
`ZJuhoon/proto-talent` → `feat/job-coach`; PR #1 head updated accordingly.

```
pr1-update/
├── PR-1.md               updated PR description (summary + review updates + verification)
├── job-coach.bundle      git bundle: refs/heads/feat/job-coach at 1f1d493, 167 KB
└── changed-files/        13 changed files as of this round (for reading the diff without git)
```

What this round changed (from `PR-1.md`):

- Redact detected contact information from each question and both sides of the recent chat
  before calling the AI service.
- Explain what the AI service receives in the coach and the updated consent form; require
  current consent for existing diagnoses too.
- Restrict the coach to the diagnosis owner — other users (including admins viewing someone
  else's diagnosis) get HTTP 404.
- Preserve the draft on failure; only add a question and answer to history after a successful
  response, so retrying does not duplicate the question.
- Keep valid replies even when suggested questions are malformed; retain up to three distinct,
  non-empty suggestions of at most 180 characters each.
- Merged main through PR #2 (`1ab903d`), including the interview crash, JSON parsing and nested
  closing-tag fixes.

Verification reported for this round: `npm test` 61 tests in 9 files passed,
`npm run typecheck` passed, `npm run test:e2e` passed all 4 Playwright cases on desktop and
emulated Pixel 7 (local Chromium, SQLite, mock AI provider).

Use the bundle:

```bash
git clone pr1-update/job-coach.bundle job-coach
cd job-coach && git checkout feat/job-coach     # commit 1f1d493
# or, from an existing clone:
git fetch pr1-update/job-coach.bundle feat/job-coach:feat/job-coach-1f1d493
```

> The `.patch` files at the repository root are the **first submission** (`368ea38` +
> `e835e1b`); the bundle in `pr1-update/` is the latest state of the PR.

---

## 2026-12-27 — PR #5 and the five follow-up feature packages

`updates-2026-12-27/` keeps the next round: the PR #5 package plus the five follow-up
zip packages. Each folder holds the git bundle (complete history), `changes.patch`
(the diff against its base), `PR-title.txt`, `PR-description.md` and, for the five
feature packages, the original Chinese `上传步骤.txt`. No ZIP files are committed.

| Folder | Bundle branch | Head | PR | Status at upload time |
|---|---|---|---|---|
| `pr5-coach-context-and-usage/` | `feat/coach-context-and-usage` | `6b25b82` | [#5](https://github.com/liwanghuan/proto-talent/pull/5) | Open — awaiting review; DeepSeek live verification recorded in the description |
| `01-plan-progress/` | `feat/plan-progress` | `2ca6a83` | — | Branch pushed to fork; **waits until #5 is merged** |
| `02-coach-memory/` | `feat/coach-memory` | `d52c8e5` | — | Branch pushed to fork; **waits until #5 is merged** |
| `03-resume-versions/` | `feat/resume-versions` | `52874fe` | [#6](https://github.com/liwanghuan/proto-talent/pull/6) | Open — both checks pass |
| `04-applications/` | `feat/applications` | `81fd073` | [#7](https://github.com/liwanghuan/proto-talent/pull/7) | Open — both checks pass |
| `05-dashboard/` | `feat/dashboard` | `b7acba7` | #8 closed | Withdrawn; to be resubmitted after the other features are merged |

Bases:

- **01, 02** start from `6b25b82` (PR #5 head) — do not open their PRs until #5 is merged.
- **03, 04, 05** start from `4f26588` (main after PR #4 and the CI PR).

Restore a branch from a bundle:

```bash
git clone -b feat/plan-progress \
  updates-2026-12-27/01-plan-progress/plan-progress.bundle work-plan-progress
```

The `pr5-coach-context-and-usage/` package was rebuilt from the GitHub branch after
PR #5 was opened (the bundle and `changes.patch` are generated from the fork; title
and description come from the PR page, including the updated DeepSeek live-model
verification sentence).

Open PRs for this round: #5, #6, #7. PR #8 (dashboard) was closed and its fork branch
deleted at the user's request; the bundle here keeps a copy for resubmission.
