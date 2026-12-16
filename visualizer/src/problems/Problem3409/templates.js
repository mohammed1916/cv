// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: decreasing adjacent difference chains. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 300, title: "Longest Increasing Subsequence", relation: "similar_to", pattern: "best chain ending at each value" },
  { number: 646, title: "Maximum Length of Pair Chain", relation: "similar_to", pattern: "chains ordered by a rule" },
];

const CODE = "def longest_decreasing_difference(nums):\n    n = len(nums)\n    best = min(n, 2)\n    length = [[0] * n for _ in range(n)]\n    for i in range(n):\n        for j in range(i):\n            length[j][i] = 2\n            for k in range(j):\n                if abs(nums[j] - nums[k]) > abs(nums[i] - nums[j]):\n                    length[j][i] = max(length[j][i], length[k][j] + 1)\n            best = max(best, length[j][i])\n    return best\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Decreasing adjacent difference chains",
  templateName: "decreasing-difference-chain",
  title: "Longest Subsequence With Decreasing Adjacent Difference",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Chain", text: "Adjacent values must differ by a decreasing amount." },
    { name: "Length", text: "The answer is the longest valid chain." },
    { name: "Start", text: "A chain can start at any index." },
  ],
  patterns: [
    { name: "Best per value", text: "Keep the best chain length ending with each value." },
    { name: "Scan with a map", text: "Look up earlier chains by value." },
  ],
};
