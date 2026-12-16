// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: best ending value per letter. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 300, title: "Longest Increasing Subsequence", relation: "similar_to", pattern: "best length ending at each value" },
  { number: 2407, title: "Longest Increasing Subsequence II", relation: "similar_to", pattern: "range maximum over recent values" },
  { number: 1143, title: "Longest Common Subsequence", relation: "similar_to", pattern: "dynamic programming over two sequences" },
];

const CODE = "def longest_ideal_subsequence(s, k):\n    best = [0] * 26\n    for ch in s:\n        index = ord(ch) - ord('a')\n        lowest = max(0, index - k)\n        highest = min(25, index + k)\n        best[index] = max(best[index], 1 + max(best[lowest:highest + 1]))\n    return max(best)\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Best ending value per letter",
  templateName: "best-ending-per-letter",
  title: "Longest Ideal Subsequence",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Ideal step", text: "Consecutive letters differ by at most k in alphabet position." },
    { name: "Ideal subsequence", text: "A subsequence where each neighbour is within k." },
    { name: "Same letter", text: "A repeated letter is allowed because the difference is zero." },
  ],
  patterns: [
    { name: "Best per letter", text: "Keep the best length ending at each letter." },
    { name: "Window over letters", text: "Look only at letters within k of the current one." },
  ],
};
