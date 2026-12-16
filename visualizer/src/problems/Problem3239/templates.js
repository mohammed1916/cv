// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 125, title: "Valid Palindrome", relation: "similar_to", pattern: "compare a sequence with its reverse" },
  { number: 3240, title: "Minimum Number of Flips to Make Binary Grid Palindromic II", relation: "similar_to", pattern: "same idea with extra rules" },
];

const CODE = "def min_flips(grid):\n    rows, cols = len(grid), len(grid[0])\n    row_flips = 0\n    for r in range(rows):\n        for c in range(cols // 2):\n            if grid[r][c] != grid[r][cols - 1 - c]:\n                row_flips += 1\n    col_flips = 0\n    for c in range(cols):\n        for r in range(rows // 2):\n            if grid[r][c] != grid[rows - 1 - r][c]:\n                col_flips += 1\n    return min(row_flips, col_flips)\n";

export const template = {
  category: "Greedy",
  pattern: "Greedy + Math",
  templateName: "minimum-number-of-flips-to-make-binary-grid-palindromic-i",
  title: "Minimum Number of Flips to Make Binary Grid Palindromic I",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Rows or columns", text: "Choose the smaller of the row cost and the column cost, since only one must be palindromic." },
    { name: "Pair rule", text: "Count a flip once for each mismatched mirror pair." },
    { name: "Both", text: "If both rows and columns must be palindromic, group four mirrored cells together." },
  ],
  patterns: [
    { name: "Mirror pairs", text: "Compare each cell with its mirror in the same row." },
    { name: "Take the cheaper", text: "Compute the row cost and the column cost and take the smaller." },
  ],
};
