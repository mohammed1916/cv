// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 62, title: "Unique Paths", relation: "general_pattern", pattern: "count routes over a grid with a DP table" },
  { number: 980, title: "Unique Paths III", relation: "general_pattern", pattern: "walk a grid and track a state along the path" },
];

const CODE = "def equal_path(grid):\n    m, n = len(grid), len(grid[0])\n    reach = [[set() for _ in range(n)] for _ in range(m)]\n    reach[0][0].add(balance(grid[0][0]))\n    for i in range(m):\n        for j in range(n):\n            for b in reach[i][j]:\n                for ni, nj in ((i + 1, j), (i, j + 1)):\n                    if ni < m and nj < n:\n                        reach[ni][nj].add(b + sign(grid[ni][nj]))\n    return 0 in reach[m - 1][n - 1]\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Grid DP with a balance state",
  templateName: "grid-balance-dp",
  title: "Check if There is a Path With Equal Number of 0's And 1's",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Balance", text: "Each 0 adds one and each 1 subtracts one." },
    { name: "Reachable balances", text: "A cell keeps every balance reachable there." },
    { name: "Target", text: "The path ends at balance zero." },
  ],
  patterns: [
    { name: "Set of states", text: "A cell stores all possible running totals." },
    { name: "Two moves", text: "Only right and down are allowed." },
    { name: "Check at the end", text: "Read the final set once." },
  ],
};
