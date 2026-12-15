# Edge-case data status: chunk-187

Folder | Status | Notes
--- | --- | ---
Problem3729 | written (5 cases) | main approach: run grouping with partial ends
Problem3730 | written (5 cases) | main approach: zigzag between highest and lowest unvisited
Problem3731 | written (5 cases) | main approach: scan between smallest and largest
Problem3732 | written (6 cases) | main plus 4 alternatives (abs-pair, sort-by-abs, one-pass-extremes, brute-triples)
Problem3733 | written (5 cases) | main approach: feasibility scan over total time
Problem3734 | written (5 cases) | main approach: half-palindrome candidate then next arrangement
Problem3735 | written (5 cases) | main approach: all prefix and suffix reversals
Problem3736 | written (5 cases) | main approach: raise every value to the maximum
Problem3737 | written (5 cases) | main approach: prefix balance with earlier smaller prefixes
Problem3738 | written (5 cases) | main approach: left and right run lengths joined at one position
Problem3739 | written (5 cases) | main approach: same solver as Problem3737 (prefix balance)
Problem3740 | written (5 cases) | main approach: group indices, consecutive triples
Problem3741 | written (5 cases) | main approach: same solver as Problem3740; inputs use the larger length
Problem3742 | written (5 cases) | main approach: DP over cell and cost used
Problem3743 | written (5 cases) | main approach: each cut start, then interval partition DP
Problem3744 | written (5 cases) | main approach: subtract whole blocks, zero-based k
Problem3745 | written (5 cases) | main approach: best two other values per subtracted index
Problem3746 | written (5 cases) | main approach: running a-minus-b balance
Problem3747 | written (5 cases) | main approach: digit counting of zero-free numbers
Problem3748 | written (5 cases) | main approach: run lengths inside each query window

Skipped: none (0 of 20).

Checks: all 20 JSON files parse. Every inputExample passes its folder's parseInput. Expected outputs are not typed in.

Caveats:
- Problem3739 and Problem3741 have solver code identical to Problem3737 and Problem3740. Their cases follow the same algorithm, with inputs chosen for the harder version's bounds.
- Problem3732 is the only folder with alternatives; its strategy cases name the real alternative ids.
