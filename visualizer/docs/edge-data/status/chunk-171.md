# Edge-case data status: chunk-171

Folder | written | skipped (reason)

Problem3409 | written | 5 cases
Problem3410 | written | 4 cases
Problem3411 | written | 4 cases
Problem3412 | written | 4 cases
Problem3413 | written | 4 cases
Problem3414 | written | 5 cases
Problem3415 | written | 4 cases (SQL teaching model; not verified against the official statement)
Problem3416 | written | 5 cases
Problem3417 | written | 4 cases
Problem3418 | written | 4 cases
Problem3419 | written | 4 cases (solver's reachability check does not use threshold; see caveats)
Problem3420 | written | 5 cases (approaches: brute, optimized)
Problem3421 | written | 4 cases (SQL teaching model; output aliases and ordering unverified)
Problem3422 | written | 4 cases
Problem3423 | written | 4 cases
Problem3424 | written | 4 cases
Problem3425 | written | 4 cases (edge weight range not confirmed in parser)
Problem3426 | written | 4 cases
Problem3427 | written | 4 cases
Problem3428 | written | 5 cases

Written: 20. Skipped: 0.

## Caveats
- Expected outputs are not typed; cases describe traits only.
- Problem3419: `reachesZero` ignores `threshold`; cases follow the solver as written.
- Problems 3415 and 3421: teaching models, not official statements.
- Problem3425: weight range in parseInput was not fully read.
- Parse constraints were checked by reading parseInput; the JSON files were not run through the solvers (no tests run, per instructions).
