// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def is_x_matrix(grid):\n    n = len(grid)\n    for i in range(n):\n        for j in range(n):\n            on_diagonal = i == j or i + j == n - 1\n            if on_diagonal != (grid[i][j] != 0):\n                return False\n    return True\n";

export const template = {
  category: "Array",
  pattern: "Array",
  templateName: "check-if-matrix-is-x-matrix",
  title: "Check if Matrix Is X-Matrix",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "A square matrix is an X-matrix when its two diagonals are nonzero and every other cell is zero, checked cell by cell." }],
};
