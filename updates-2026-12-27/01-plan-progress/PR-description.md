## Summary

Students can mark a task done or undo it. Weekly counts and an overall percentage survive reloads. The coach receives self-reported completion alongside task descriptions. This does not verify experience or automatically rewrite the plan.

## Verification

- TypeScript and unit tests passed on the feature branch.
- Browser regression test in `e2e/plan-progress.spec.ts`. Browser tests use the mock provider.
- Manual check — Generate a plan, mark a task done, reload and undo it. Confirm that the task count and the coach context reflect changes.

## Integrated validation

DeepSeek generated a two-week plan with six tasks. After marking one task complete and refreshing, the coach identified the exact completed task and recommended the next open one.

The integrated build passed 94 unit tests and a production build. All 16 desktop/mobile scenarios passed across the initial run and targeted reruns with mock AI. Live checks used synthetic data separately.
