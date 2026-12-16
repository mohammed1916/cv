// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def is_x_matrix(grid):\n    n = len(grid)\n    for i in range(n):\n        for j in range(n):\n            on_diagonal = i == j or i + j == n - 1\n            if on_diagonal != (grid[i][j] != 0):\n                return False\n    return True\n";

export const template = {
  category: "Array",
  pattern: "Array",
  templateName: "check-if-matrix-is-x-matrix",
  title: "Check if Matrix Is X-Matrix",
  similarProblems: [
    { number: 1572, title: "Matrix Diagonal Sum", relation: "similar_to", pattern: "walk both diagonals with the row and column index" },
    { number: 766, title: "Toeplitz Matrix", relation: "similar_to", pattern: "check each cell against a rule on its position" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Rectangular input", text: "A rectangular grid has no single diagonal pair, so first confirm it is square." },
    { name: "Different pattern", text: "Replace the cell rule with i plus j equal to n minus one for the anti-diagonal only." },
  ],
  patterns: [
    { name: "Diagonal test", text: "A cell is on a diagonal when its row equals its column or the two add to n minus one." },
    { name: "Compare to zero", text: "Diagonal cells must be nonzero and all others must be zero." },
  ],
};
