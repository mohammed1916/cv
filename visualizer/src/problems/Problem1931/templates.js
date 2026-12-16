// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1411, title: "Number of Ways to Paint N x 3 Grid", relation: "similar_to", pattern: "paint row by row with compatible patterns" },
  { number: 1220, title: "Count Vowels Permutation", relation: "general_pattern", pattern: "count sequences by last state" },
];

const CODE = "def paint(m, n):\n    patterns = valid_column_patterns(m)     # no two neighbours share a colour\n    ways = {p: 1 for p in patterns}\n    for _ in range(n - 1):\n        nxt = {}\n        for p in patterns:\n            nxt[p] = sum(ways[q] for q in patterns if compatible(p, q))\n        ways = nxt\n    return sum(ways.values()) % MOD\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Column pattern transitions",
  templateName: "column-pattern-dp",
  title: "Painting a Grid With Three Different Colors",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Grid height", text: "The column height sets how many patterns exist." },
    { name: "Adjacent rule", text: "Only neighbouring cells in the same row are checked." },
    { name: "Width", text: "The number of steps is width minus one." },
  ],
  patterns: [
    { name: "Pattern as state", text: "A whole column is one state." },
    { name: "Compatibility table", text: "Precompute which column pairs fit." },
    { name: "Sum at the end", text: "Total ways is the sum over final states." },
  ],
};
