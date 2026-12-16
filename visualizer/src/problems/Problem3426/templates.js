// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 62, title: "Unique Paths", relation: "general_pattern", pattern: "grid counting with combinations" },
  { number: 1641, title: "Count Sorted Vowel Strings", relation: "general_pattern", pattern: "a closed form for arrangements" },
];

const CODE = "def manhattan_sum(rows, cols, pieces):\n    total = 0\n    for a, b in pairs_of_cells(rows, cols):\n        total += abs(a.r - b.r) + abs(a.c - b.c)\n    return total * arrangements(pieces)\n";

export const template = {
  category: "Combinatorics",
  pattern: "Sum over pairs of pieces",
  templateName: "pair-distance-sum",
  title: "Manhattan Distances of All Arrangements of Pieces",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Pairs", text: "Each pair of cells contributes a distance." },
    { name: "Distance", text: "Manhattan distance adds row and column gaps." },
    { name: "Arrangements", text: "Each placement repeats the same total." },
  ],
  patterns: [
    { name: "Separate axes", text: "Rows and columns add separately." },
    { name: "Symmetric sum", text: "Count each pair once." },
    { name: "Combinatorial factor", text: "Multiply by the number of placements." },
  ],
};
