// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 14, title: "Longest Common Prefix", relation: "general_pattern", pattern: "scan characters while a run continues" },
  { number: 1432, title: "Max Difference You Can Get From Changing an Integer", relation: "general_pattern", pattern: "compare candidate strings and keep the best" },
];

const CODE = "def largest_triple(num):\n    best = ''\n    for i in range(len(num) - 2):\n        if num[i] == num[i + 1] == num[i + 2]:\n            best = max(best, num[i:i + 3])\n    return best\n";

export const template = {
  category: "String",
  pattern: "Scan runs of equal characters",
  templateName: "scan-equal-runs",
  title: "Largest 3-Same-Digit Number in String",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Run length", text: "The rule needs three equal digits in a row." },
    { name: "Largest", text: "Compare the candidates as strings of the same length." },
    { name: "No match", text: "Return an empty answer when no run exists." },
  ],
  patterns: [
    { name: "Sliding window", text: "A window of three is checked at each position." },
    { name: "Keep the best", text: "Track the largest candidate so far." },
    { name: "Strings compare", text: "Equal length digit strings compare in numeric order." },
  ],
};
