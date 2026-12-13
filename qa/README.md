# QA Documentation

This folder contains the initial QA discovery and planning artifacts for Scheduling App.

## Documents

| Document | Purpose |
|---|---|
| [Test strategy](test-strategy.md) | Scope, approach, priorities, risks, entry/exit criteria |
| [User journeys](user-journeys.md) | End-to-end user goals and workflows |
| [Test scenarios](test-scenarios.md) | Feature-level scenarios to validate |
| [Happy paths](happy-paths.md) | Primary successful workflows |
| [Edge cases](edge-cases.md) | Boundary, failure, and unusual conditions |
| [Test data](test-data.md) | Reusable data and setup suggestions |
| [Test environment](test-environment.md) | Browsers, devices, setup, and evidence |

## Recommended next artifacts

After the scenarios and journeys are reviewed, create:
1. Detailed manual test cases with IDs, preconditions, steps, and expected results.
2. Test plans by feature or testing type.
3. A requirements-to-test traceability matrix.
4. An execution report with actual results, defects, and retest status.

## ID conventions

- `JNY-###` — user journey
- `SCN-###` — test scenario
- `HP-###` — happy-path flow
- `EDGE-###` — edge case
- `TC-###` — detailed test case (to be created later)
- `TP-###` — test plan (to be created later)
- `BUG-###` — defect reference

## Status terminology

- **Planned:** documented, not yet executed
- **Pass:** actual result matches expected result
- **Fail:** actual result differs from expected result
- **Blocked:** execution cannot proceed
- **Not run:** no execution attempt recorded

Do not mark a test as Pass based only on code review.
