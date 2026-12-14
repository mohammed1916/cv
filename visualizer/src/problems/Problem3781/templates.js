// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def maximum_score_after_binary_swaps(nums, s):\n    n = len(nums)\n    ones = [i for i in range(n) if s[i] == '1']\n    if not ones:\n        return 0\n    NEG = float('-inf')\n    table = [nums[q] if q <= ones[0] else NEG for q in range(n)]\n    for p in ones[1:]:\n        nxt = [NEG] * n\n        prefix_best = NEG\n        for q in range(p + 1):\n            if q > 0:\n                prefix_best = max(prefix_best, table[q - 1])\n            if prefix_best > NEG:\n                nxt[q] = nums[q] + prefix_best\n        table = nxt\n    return int(max(table))\n";

export const template = {
  category: "Greedy",
  pattern: "Greedy + Bit Manipulation",
  templateName: "maximum-score-after-binary-swaps",
  title: "Maximum Score After Binary Swaps",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Ones can only move left in order, so a table of best scores over each reachable target position finds the maximum." }],
};
