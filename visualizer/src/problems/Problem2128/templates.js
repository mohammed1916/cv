// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: row pattern equality. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1072, title: "Flip Columns For Maximum Number of Equal Rows", relation: "variation_of", pattern: "rows that match after a flip share a pattern" },
  { number: 1861, title: "Rotating the Box", relation: "similar_to", pattern: "transform each row by a rule and compare" },
  { number: 661, title: "Image Smoothing", relation: "similar_to", pattern: "grid pass with a per-cell rule" },
];

const CODE = "def can_remove_all(grid):\n    def normalize(row):\n        return tuple(bit ^ row[0] for bit in row)\n    pattern = normalize(grid[0])\n    for row in grid:\n        if normalize(row) != pattern:\n            return False\n    return True\n";

export const template = {
  category: "Matrix",
  pattern: "Row pattern equality",
  templateName: "row-pattern-equality",
  title: "Remove All Ones With Row and Column Flips",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Row flip", text: "A row flip inverts every bit in that row." },
    { name: "Column flip", text: "A column flip inverts a column in every row." },
    { name: "Clear grid", text: "Every row must end as all zeros." },
  ],
  patterns: [
    { name: "Normalise by first bit", text: "Compare each row after XOR-ing with its first bit." },
    { name: "One shape", text: "If all normalised rows match, the grid can be cleared." },
  ],
};
