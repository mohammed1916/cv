// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 696, title: "Count Binary Substrings", relation: "general_pattern", pattern: "compare neighbours and count changes" },
  { number: 424, title: "Longest Repeating Character Replacement", relation: "general_pattern", pattern: "scan a window of equal keys" },
];

const CODE = "def count_key_changes(s):\n    changes = 0\n    for i in range(1, len(s)):\n        if s[i].lower() != s[i - 1].lower():\n            changes += 1\n    return changes\n";

export const template = {
  category: "String",
  pattern: "Count changes between neighbours",
  templateName: "adjacent-change-count",
  title: "Number of Changing Keys",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Neighbour pair", text: "Each pair of adjacent letters is checked." },
    { name: "Case", text: "Letters that differ only by case do not count as a change." },
    { name: "Result", text: "The answer is the number of changes." },
  ],
  patterns: [
    { name: "Pairwise scan", text: "Compare each item with the one before." },
    { name: "Normalise first", text: "Lower-case letters before the compare." },
    { name: "Count events", text: "Count each event once." },
  ],
};
