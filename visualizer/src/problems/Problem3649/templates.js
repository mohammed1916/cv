// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: count pairs by value key. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "lookup of a complement" },
  { number: 532, title: "K-diff Pairs in an Array", relation: "similar_to", pattern: "counts of pairs" },
];

const CODE = "def count_perfect_pairs(nums):\n    count = 0\n    for i in range(len(nums)):\n        for j in range(i + 1, len(nums)):\n            a, b = nums[i], nums[j]\n            if min(abs(a - b), abs(a + b)) <= min(abs(a), abs(b)) and \\\\\n               max(abs(a - b), abs(a + b)) >= max(abs(a), abs(b)):\n                count += 1\n    return count\n";

export const template = {
  category: "Hash Table",
  pattern: "Count pairs by value key",
  templateName: "pair-value-key",
  title: "Number of Perfect Pairs",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Perfect pair", text: "A pair is perfect under a rule on the two values." },
    { name: "Count", text: "Count unordered pairs." },
    { name: "Duplicates", text: "Repeated values count as separate positions." },
  ],
  patterns: [
    { name: "Count map", text: "Store counts per value." },
    { name: "Pair counts", text: "Combine counts for each matching key." },
  ],
};
