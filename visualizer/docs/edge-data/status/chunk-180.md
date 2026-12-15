# Edge-case data status: chunk-180

Folder | Status
--- | ---
Problem3589 | written (4 cases)
Problem3590 | written (4 cases)
Problem3591 | written (4 cases)
Problem3592 | written (4 cases)
Problem3593 | written (4 cases)
Problem3594 | written (4 cases)
Problem3595 | written (4 cases)
Problem3596 | written (4 cases)
Problem3597 | written (5 cases)
Problem3598 | written (4 cases)
Problem3599 | written (4 cases)
Problem3600 | written (4 cases)
Problem3601 | written (4 cases)
Problem3602 | written (4 cases)
Problem3603 | written (4 cases)
Problem3604 | written (4 cases)
Problem3605 | written (5 cases)
Problem3606 | written (5 cases)
Problem3607 | written (4 cases)
Problem3608 | written (4 cases)

Written: 20. Skipped: 0.

Validation: every file parses, case tags are in `tags`, strategy cases name a real approach id, requirements cases have `approach: null`, and every `inputExample` passes its folder's own `parseInput`. Expected outputs were not typed in. Build, tests, dev server and browser were not run.

Caveats for the solver owners:
- Problem3596: reading `algorithm.js`, the parity model only allows right/down from even states and left/up from odd states. Moves from the first cell therefore reach only a few cells, so bottom-right is reachable in the 1x2 and 2x1 cases but likely not in larger grids. The 2x2 and 3x3 cases are written to expose that. Verify against the statement before trusting the solver.
- Problem3594: the solver caps people at 6 while the task allows 12. The -1 branch looked unreachable from the code, so no case targets it.
- Problem3601: the solver is a SQL plus pandas illustration, not a sorted-table algorithm. Its SQL is a draft, marked as such in the source comment.
