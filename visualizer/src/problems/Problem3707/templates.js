// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: equal score with prefix sums. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 560, title: "Subarray Sum Equals K", relation: "similar_to", pattern: "prefix sums in a map" },
  { number: 1248, title: "Count Number of Nice Subarrays", relation: "similar_to", pattern: "prefix counts with a key" },
];

const CODE = "def equal_score_split(s):\n    values = [ord(c) - 96 for c in s]\n    total = sum(values)\n    left = 0\n    for cut in range(len(s) - 1):\n        left += values[cut]\n        if 2 * left == total:\n            return True\n    return False\n";

export const template = {
  category: "Hash Table",
  pattern: "Equal score with prefix sums",
  templateName: "equal-score-prefix",
  title: "Equal Score Substrings",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Score", text: "Each substring has a score from its letters." },
    { name: "Equal", text: "Two substrings are equal when their scores match." },
    { name: "Count", text: "Count the equal pairs." },
  ],
  patterns: [
    { name: "Prefix scores", text: "Compute scores with prefix sums." },
    { name: "Hash count", text: "Count equal prefix scores." },
  ],
};
