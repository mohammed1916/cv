// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: swap cost by sorted pairs. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "pair lookup" },
  { number: 1200, title: "Minimum Absolute Difference", relation: "similar_to", pattern: "sorted neighbours" },
];

const CODE = "from collections import Counter\n\ndef min_cost_to_equalize(nums1, nums2):\n    c1, c2 = Counter(nums1), Counter(nums2)\n    total = 0\n    for v in set(nums1) | set(nums2):\n        a, b = c1[v], c2[v]\n        if (a + b) % 2 == 1:\n            return -1\n        total += max(0, (a - b) // 2)\n    return total\n";

export const template = {
  category: "Greedy",
  pattern: "Swap cost by sorted pairs",
  templateName: "swap-cost-sorted",
  title: "Minimum Cost to Equalize Arrays Using Swaps",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Swap", text: "Two values in the array can be swapped at a cost." },
    { name: "Equal", text: "Every value must become equal." },
    { name: "Impossible", text: "If it cannot equalise, the answer is -1." },
  ],
  patterns: [
    { name: "Sort first", text: "Sorted order shows the cheapest pairs." },
    { name: "Greedy pairs", text: "Pair values with the cheapest swaps." },
  ],
};
