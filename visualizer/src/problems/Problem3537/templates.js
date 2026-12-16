// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 54, title: "Spiral Matrix", relation: "general_pattern", pattern: "walk the grid in a fixed order" },
  { number: 59, title: "Spiral Matrix II", relation: "general_pattern", pattern: "fill cells in order" },
];

const CODE = "def fill_special(rows, cols):\n    grid = [[0] * cols for _ in range(rows)]\n    for r in range(rows):\n        for c in range(cols):\n            grid[r][c] = special_value(r, c)\n    return grid\n";

export const template = {
  category: "Grid",
  pattern: "Fill a grid in a fixed pattern",
  templateName: "grid-fill-pattern",
  title: "Fill a Special Grid",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Pattern", text: "Cells follow a fixed rule." },
    { name: "Fill", text: "Each cell gets its value." },
    { name: "Output", text: "The grid is returned." },
  ],
  patterns: [
    { name: "Row by row", text: "Fill in a fixed order." },
    { name: "Rule per cell", text: "Each cell uses a formula." },
    { name: "Boundary", text: "Check the grid edges." },
  ],
};
