// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: pattern match with prefix function. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 3034, title: "Number of Subarrays That Match a Pattern I", relation: "variation_of", pattern: "compare neighbour differences to the pattern" },
  { number: 28, title: "Find the Index of the First Occurrence in a String", relation: "similar_to", pattern: "prefix table for matching" },
  { number: 1392, title: "Longest Happy Prefix", relation: "similar_to", pattern: "prefix function borders" },
];

const CODE = "def count_matching_subarrays(nums, pattern):\n    signs = []\n    for i in range(len(nums) - 1):\n        signs.append((nums[i + 1] > nums[i]) - (nums[i + 1] < nums[i]))\n    m = len(pattern)\n    fail = [0] * m\n    k = 0\n    for i in range(1, m):\n        while k > 0 and pattern[i] != pattern[k]:\n            k = fail[k - 1]\n        if pattern[i] == pattern[k]:\n            k += 1\n        fail[i] = k\n    matches = 0\n    k = 0\n    for x in signs:\n        while k > 0 and x != pattern[k]:\n            k = fail[k - 1]\n        if x == pattern[k]:\n            k += 1\n        if k == m:\n            matches += 1\n            k = fail[k - 1]\n    return matches\n";

export const template = {
  category: "String",
  pattern: "Pattern match with prefix function",
  templateName: "pattern-prefix-function",
  title: "Number of Subarrays That Match a Pattern II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Pattern symbol", text: "Each symbol says up, equal or down between neighbours." },
    { name: "Subarray", text: "A subarray matches when every neighbour step fits the pattern." },
    { name: "Large input", text: "Matches are counted over the whole array in linear time." },
  ],
  patterns: [
    { name: "Build differences", text: "Turn values into up, equal and down signs." },
    { name: "Prefix table", text: "A prefix table finds every match without re-checking." },
  ],
};
