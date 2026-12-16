// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: subsequence mode counts. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "pair lookups" },
  { number: 2025, title: "Maximum Number of Ways to Partition an Array", relation: "similar_to", pattern: "counts of pairs in order" },
];

const CODE = "def count_unique_middle_mode(nums):\n    MOD = 1000000007\n    n = len(nums)\n    total = 0\n    for m in range(2, n - 2):\n        for i in range(m):\n            for j in range(i + 1, m):\n                for k in range(m + 1, n):\n                    for q in range(k + 1, n):\n                        seq = [nums[i], nums[j], nums[m], nums[k], nums[q]]\n                        freq = {}\n                        for v in seq:\n                            freq[v] = freq.get(v, 0) + 1\n                        mid = nums[m]\n                        if all(v == mid or c < freq[mid] for v, c in freq.items()):\n                            total = (total + 1) % MOD\n    return total\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Subsequence mode counts",
  templateName: "subsequence-mode-counts",
  title: "Subsequences with a Unique Middle Mode I",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Unique middle mode", text: "A subsequence has one middle value that is most frequent." },
    { name: "Length", text: "Only subsequences of a fixed length count." },
    { name: "Count", text: "Return the count modulo the limit." },
  ],
  patterns: [
    { name: "Count by middle", text: "Fix the middle value and count matches on each side." },
    { name: "Frequency side", text: "Track counts of values on each side." },
  ],
};
