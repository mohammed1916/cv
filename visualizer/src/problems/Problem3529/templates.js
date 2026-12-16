// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 686, title: "Repeated String Match", relation: "general_pattern", pattern: "match a substring inside a repeated text" },
  { number: 438, title: "Find All Anagrams in a String", relation: "general_pattern", pattern: "keep counts of a window" },
];

const CODE = "def count_cells(s, horizontal, vertical):\n    hits = 0\n    for i in range(len(s)):\n        for j in range(i, len(s)):\n            if s[i:j + 1] in horizontal and s[i:j + 1] in vertical:\n                hits += 1\n    return hits\n";

export const template = {
  category: "String",
  pattern: "Count overlaps of two substring families",
  templateName: "overlap-substring-count",
  title: "Count Cells in Overlapping Horizontal and Vertical Substrings",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Two families", text: "Cells count when both substrings match." },
    { name: "Overlap", text: "The same cell can match both lists." },
    { name: "Count", text: "The answer is the number of such cells." },
  ],
  patterns: [
    { name: "Substring test", text: "Check each substring against a set." },
    { name: "Pairwise scan", text: "Try each start and end." },
    { name: "Set membership", text: "Sets make the check fast." },
  ],
};
