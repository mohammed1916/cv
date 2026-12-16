// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: dominant indices with prefix. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "lookup of values" },
  { number: 442, title: "Find All Duplicates in an Array", relation: "similar_to", pattern: "counts per index" },
];

const CODE = "def count_dominant(nums):\n    n = len(nums)\n    suffix = 0\n    count = 0\n    for i in range(n - 1, -1, -1):\n        if i < n - 1:\n            after = n - 1 - i\n            if nums[i] * after > suffix:\n                count += 1\n        suffix += nums[i]\n    return count\n";

export const template = {
  category: "Array",
  pattern: "Dominant indices with prefix",
  templateName: "dominant-indices-prefix",
  title: "Count Dominant Indices",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Dominant", text: "An index is dominant when its value beats the rest." },
    { name: "Index", text: "Only indices in range are checked." },
    { name: "Count", text: "Count dominant indices." },
  ],
  patterns: [
    { name: "Prefix maxima", text: "Track the maximum from the left." },
    { name: "Suffix check", text: "Compare against the right side." },
  ],
};
