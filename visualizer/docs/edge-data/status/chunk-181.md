# Edge-case data status: chunk-181

Folder | Status | Notes
--- | --- | ---
Problem3609 | written | 4 cases (backward walk from the target)
Problem3610 | written | 4 cases (fewest-prime table)
Problem3611 | written | 4 cases (SQL draft, pandas solver)
Problem3612 | written | 4 cases (sequential string simulation)
Problem3613 | written | 4 cases (union-find over sorted edges)
Problem3614 | written | 3 cases (backward trace for k-th character)
Problem3615 | written | 3 cases (bitmask DP)
Problem3616 | written | 4 cases (running best rank)
Problem3617 | written | 4 cases (SQL draft, window-style streak)
Problem3618 | written | 4 cases (index primality split)
Problem3619 | written | 3 cases (flood fill with island totals)
Problem3620 | written | 4 cases (binary search with topological DP)
Problem3621 | written | 4 cases (popcount binomial count)
Problem3622 | written | 3 cases (single-pass digits)
Problem3623 | written | 3 cases (height groups)
Problem3624 | written | 4 cases (Fenwick trees per depth)
Problem3625 | written | 3 cases (direction and midpoint tables)
Problem3626 | written | 3 cases (SQL draft, per-store average split)
Problem3627 | written | 4 cases (sort and greedy pairing)
Problem3628 | written | 4 cases (LCT subsequence gain)

Written: 20. Skipped: 0.

## Quality caveats

- Problems 3611, 3617 and 3626 are SQL problems whose solvers are pandas drafts marked as knowledge-derived in the source; their rules are the author's reading and need checking against the solver.
- Problem3619: the parseInput error text says 0 is land, while meta.js says islands are non-zero cells. The cases avoid zero cells; the conflict should be resolved in the solver or its text.
- Inputs were checked as JSON only. Solver behaviour on these inputs was not run, per the no-tests rule.
- Single-approach solvers all use the approach id `main`.
