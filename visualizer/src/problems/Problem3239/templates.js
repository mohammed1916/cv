// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def min_flips(grid):\n    rows, cols = len(grid), len(grid[0])\n    row_flips = 0\n    for r in range(rows):\n        for c in range(cols // 2):\n            if grid[r][c] != grid[r][cols - 1 - c]:\n                row_flips += 1\n    col_flips = 0\n    for c in range(cols):\n        for r in range(rows // 2):\n            if grid[r][c] != grid[rows - 1 - r][c]:\n                col_flips += 1\n    return min(row_flips, col_flips)\n";

export const template = {
  category: "Greedy",
  pattern: "Greedy + Math",
  templateName: "minimum-number-of-flips-to-make-binary-grid-palindromic-i",
  title: "Minimum Number of Flips to Make Binary Grid Palindromic I",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Count the mismatched mirror pairs along rows and along columns, then take the cheaper direction." }],
};
