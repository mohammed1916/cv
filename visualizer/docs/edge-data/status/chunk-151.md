# Edge-case data status: chunk-151

Folders: Problem3009 to Problem3028 (20 folders). Schema: docs/edge-data/SCHEMA.md.

Folder | Status | Cases | Notes
--- | --- | --- | ---
Problem3009 | written | 4 | Zigzag heights; adjacent y values must differ (parser rule)
Problem3010 | written | 3 | Fixed first value, two smallest
Problem3011 | written | 3 | Equal set-bit runs
Problem3012 | written | 4 | Smallest value and count
Problem3013 | written | 3 | Includes alternative "two-heaps" case
Problem3014 | written | 3 | Frequency rounds of eight
Problem3015 | written | 4 | Extra street shortcut; ordered pairs
Problem3016 | written | 3 | Frequency rounds; ninth and tenth ranks pay two presses
Problem3017 | written | 3 | Extra cable; cycle case with n up to 12
Problem3018 | written | 4 | Layered reachable states
Problem3019 | written | 3 | Case-insensitive neighbour scan
Problem3020 | written | 4 | Includes alternative "brute-force" case
Problem3021 | written | 3 | Parity counting
Problem3022 | written | 4 | Greedy bits with merge count
Problem3023 | written | 4 | Includes alternative "kmp" case
Problem3024 | written | 4 | Triangle classification
Problem3025 | written | 4 | Empty-rectangle check
Problem3026 | written | 4 | Includes alternative "brute-force" case
Problem3027 | written | 4 | Includes alternative "brute-force" case
Problem3028 | written | 4 | Running position

Skipped: none. Every folder has a solver in algorithm.js.

Validation: all 20 files parse as JSON with node v24.22.1, and each folder field matches its folder name. Tags and approach ids were checked against each case. Expected outputs are not typed in.

Caveats:
- Solver parsers for 3015 and 3019 were read from the raw source and were not executed.
- Problem3015 and 3019 have no algorithm.test.mjs.
- Problem3015 parseInput does not reject x equal to y. No case depends on it.
- Approach ids are "main" for the first approach in index.jsx. Alternatives use short slugs such as "brute-force", "two-heaps" and "kmp".
