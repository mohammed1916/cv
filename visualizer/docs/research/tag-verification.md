# Tag mismatch verification: correctness and alternates

Scope: the 25 problems flagged in [template-scene-feasibility.md](template-scene-feasibility.md) as having a pattern label that didn't match their code. Each solution was checked against a brute-force reference written from its statement (local statement archive where available, otherwise training knowledge). The rule applied: correct and tag mismatch, add an alternate; incorrect, remove.

## Result: no solution was wrong

Every solution that could be checked agrees with brute force on every input the visualizer accepts. Several first-run "mismatches" were the visualizer's own input caps rejecting inputs (for example k > n in 2818, or k = 1 in 3426); those were excluded, and the accepted inputs all agree.

| Problem | Check | Tag | Decision |
|---|---|---|---|
| 233 Number of Digit One | 304 inputs agree | Digit DP | Alternate added (digit DP, ones sum) |
| 788 Rotated Digits | 1000 inputs agree | Digit DP | Alternate added (digit DP, changed flag) |
| 2376 Count Special Integers | 403 inputs agree | Digit DP | Alternate added (digit DP, digit bitmask) |
| 2801 Count Stepping Numbers in Range | 6 ranges agree | Digit DP | Alternate added (digit DP, last digit) |
| 2827 Beautiful Integers in Range | 4 cases agree | Digit DP | Alternate added (digit DP, balance and remainder) |
| 2999 Powerful Integers | 4 cases agree | Digit DP | Alternate added (digit DP on prefix) |
| 3519 Non-Decreasing Digits (base b) | 4 cases agree | Digit DP | Alternate added (digit DP, last digit) |
| 215 Kth Largest | 150 agree | Quickselect | Alternate added (quickselect; default is a heap) |
| 462 Min Moves to Equal | 200 agree | Quickselect | Alternate added (quickselect median; default sorts) |
| 973 K Closest Points | 300 agree | Quickselect | Alternate added (quickselect on squared distance) |
| 877 Stone Game | 120 agree | Parity argument | Alternate added (parity of index classes) |
| 810 Chalkboard XOR | 200 agree | Parity argument | Kept (XOR parity is the tag's method) |
| 754 Reach a Number | 80 agree | Parity argument | Kept (parity of the sum) |
| 828 Unique Characters of Substrings | 150 agree | Contribution counting | Kept (per-character contribution is the method) |
| 2818 Maximize Score | 46 accepted inputs agree | Contribution counting | Kept. Label is correct: monotonic stacks count the subarrays in which each element is the chosen pick, then elements are taken largest first, weighted by that count. (An earlier verdict called the label wrong; that was mistaken.) |
| 3426 Manhattan Distances of Arrangements | 24 accepted inputs agree | Contribution counting | Kept (pairwise contribution) |
| 2777 Date Range Generator | 200 agree | Date arithmetic | Kept |
| 197 Rising Temperature | 200 agree | Date arithmetic | Kept (day-over-day comparison); the problem is SQL in LeetCode, so an SQL alternate is still open |
| 3719 / 3721 Longest Balanced Subarray I / II | 200 each agree | near-identical | Kept: small and large versions of the same statement |
| 1076, 1607, 2084, 1083, 2990, 3051 (SQL) | queries read against their statements; 1607 uses MySQL `year()` | near-identical SQL | Kept |
| 2669 Count Artist Occurrences | query shape matches the statement's ordering | SQL | Kept, not executed |
| 3716 Find Churn Risk Customers | no statement or query on file | Date arithmetic | **Unverified**. Needs the statement before any decision. |

## What was added

- `src/problems/families/digitDp/digitDp.js`: shared digit DP (`countUpTo` with a state machine, leading zeros handled, BigInt counts).
- `src/problems/families/quickselect/quickselect.js`: shared quickselect with a key function, plus its Python.
- One `alternate.js` per problem (11 files): `alternate` (method, summary, Python) and `solveAlternate(parsedInput)`.
- `src/problems/families/alternates.test.mjs`: 11 tests, each alternate agreeing with its verified default on generated inputs. All pass.

## Not done yet

- The alternates are not shown in the UI. They are data and code only until the visualizer has a place to show a second method.
- 2818's label was checked again and is correct; no change is needed.
- 3716 and the SQL problems were not executed against their statements; 2669 and 3716 are the least certain.
- Brute-force references were written from memory of the statements and checked only on small inputs.
