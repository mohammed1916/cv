# Chunk 107 edge-case status

Folder | Written | Skipped
--- | --- | ---
Problem2129 | written (3 cases) |
Problem2130 | written (3 cases) |
Problem2131 | written (3 cases) |
Problem2132 | written (3 cases) |
Problem2133 | written (3 cases) |
Problem2134 | written (3 cases) |
Problem2135 | written (3 cases) |
Problem2136 | written (3 cases) |
Problem2137 | written (3 cases) |
Problem2138 | written (3 cases) |
Problem2139 | written (3 cases) |
Problem2140 | written (3 cases) |
Problem2141 | written (3 cases) |
Problem2142 | written (3 cases) |
Problem2143 | written (3 cases) |
Problem2144 | written (3 cases) |
Problem2145 | written (3 cases) |
Problem2146 | written (3 cases) |
Problem2147 | written (3 cases) |
Problem2148 | written (3 cases) |

Totals: 20 written, 0 skipped.

Caveats:
- Problem2137 has no folder-level algorithm.js; its approach name comes from the shared batch definition in src/problems/families/collectionStories/definitionGroups/stampAndScheduleBatch.js (binary search on the level).
- Problem2142 is SQL; its approach is the correlated-subquery join from the folder's algorithm.js. Inputs use the Buses and Passengers object shape from parseInput.
- Problem2129 and Problem2147 take raw text rather than JSON, so their inputExample values are plain text.
- Expected outputs are not typed; descriptions name only the property being checked.
- Input shapes for 2137 ({"buckets","loss"}) and 2142 are inferred from the parser and shared batch code; not run.
- Problem2149 in src/problems is an unrelated pre-existing file, not touched.
