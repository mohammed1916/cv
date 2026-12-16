// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Every submatrix that contains the top-left cell is a prefix rectangle, so one prefix-sum table answers each corner.

const SIMILAR = [
  { number: 304, title: "Range Sum Query 2D - Immutable", relation: "variation_of", pattern: "two-dimensional prefix sums" },
  { number: 1314, title: "Matrix Block Sum", relation: "similar_to", pattern: "block sums from a prefix table" },
  { number: 1074, title: "Number of Submatrices That Sum to Target", relation: "general_pattern", pattern: "count submatrices with prefix sums" },
];

const CODE = `def count_submatrices(grid, k):
    rows, cols = len(grid), len(grid[0])
    pre = [[0] * (cols + 1) for _ in range(rows + 1)]
    for i in range(rows):
        for j in range(cols):
            pre[i + 1][j + 1] = grid[i][j] + pre[i][j + 1] + pre[i + 1][j] - pre[i][j]
    count = 0
    for i in range(1, rows + 1):
        for j in range(1, cols + 1):
            if pre[i][j] <= k:
                count += 1
    return count
`;

export const template = {
  category: "Prefix Sum",
  pattern: "Prefix sums over a grid corner",
  templateName: "grid-prefix-corner-count",
  title: "Count submatrices with top-left element and sum below k",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Corner", text: "Change the corner when the submatrix must contain another cell." },
    { name: "Threshold", text: "Change the comparison for a different bound." },
    { name: "Modulus", text: "Reduce sums when they can get large." },
  ],
  patterns: [
    { name: "Corner prefix", text: "A prefix table gives the sum of any rectangle from the top-left." },
    { name: "Each corner once", text: "Each bottom-right corner counts one submatrix." },
    { name: "Monotone sums", text: "Values are non-negative, so sums only grow as the rectangle grows." },
  ],
};
