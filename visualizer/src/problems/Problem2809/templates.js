// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: prefix gains with a dynamic program. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1658, title: "Minimum Operations to Reduce X to Zero", relation: "similar_to", pattern: "prefix and suffix choices against a total" },
  { number: 474, title: "Ones and Zeroes", relation: "similar_to", pattern: "0/1 knapsack where each item is chosen at most once" },
];

const CODE = "def minimum_time(nums1, nums2, x):\n    n = len(nums1)\n    order = sorted(range(n), key=lambda i: nums2[i])\n    base = sum(nums1)\n    rate = sum(nums2)\n    best = [0] * (n + 1)\n    for i in order:\n        for t in range(n, 0, -1):\n            best[t] = max(best[t], best[t - 1] + nums1[i] + t * nums2[i])\n    for t in range(n + 1):\n        if base + t * rate - best[t] <= x:\n            return t\n    return -1\n";

export const template = {
  category: "Greedy",
  pattern: "Prefix gains with a dynamic program",
  templateName: "prefix-gains-dp",
  title: "Minimum Time to Make Array Sum At Most x",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Each second", text: "Each second every value grows, then one operation can reset a value." },
    { name: "Target sum", text: "The array sum must be at most x." },
    { name: "Order", text: "Operations can be applied in any order." },
  ],
  patterns: [
    { name: "Sort by gain", text: "Resets are chosen by the largest gain they remove." },
    { name: "Try each time", text: "Test each possible number of seconds." },
  ],
};
