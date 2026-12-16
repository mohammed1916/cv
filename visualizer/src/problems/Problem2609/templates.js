// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 696, title: "Count Binary Substrings", relation: "similar_to", pattern: "count equal runs of zeros and ones" },
  { number: 1839, title: "Longest Substring Of All Vowels in Order", relation: "general_pattern", pattern: "track runs while scanning" },
];

const CODE = "def longest_balanced(s):\n    best = 0\n    for i in range(len(s)):\n        zeros = ones = 0\n        for j in range(i, len(s)):\n            if s[j] == '0':\n                zeros += 1\n            else:\n                ones += 1\n            if zeros == ones:\n                best = max(best, j - i + 1)\n    return best\n";

export const template = {
  category: "Counting",
  pattern: "Balanced runs by count of zeros and ones",
  templateName: "balanced-run-count",
  title: "Find the Longest Balanced Substring of a Binary String",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Equal counts", text: "A balanced substring has the same zeros and ones." },
    { name: "Substring", text: "Every start and end is tried." },
    { name: "Longest", text: "The answer is the longest balanced length." },
  ],
  patterns: [
    { name: "Prefix balance", text: "Track the difference between counts." },
    { name: "Enumerate", text: "Small inputs can try every substring." },
    { name: "Keep maximum", text: "Record the largest length seen." },
  ],
};
