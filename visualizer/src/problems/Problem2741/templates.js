// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 46, title: "Permutations", relation: "similar_to", pattern: "build an order one choice at a time" },
  { number: 847, title: "Shortest Path Visiting All Nodes", relation: "general_pattern", pattern: "a bitmask state of visited items" },
];

const CODE = "def special_permutations(nums):\n    n = len(nums)\n    full = (1 << n) - 1\n    dp = [[0] * n for _ in range(1 << n)]\n    for i in range(n):\n        dp[1 << i][i] = 1\n    for mask in range(1 << n):\n        for last in range(n):\n            if not dp[mask][last]:\n                continue\n            for nxt in range(n):\n                if not mask >> nxt & 1 and divides(nums[last], nums[nxt]):\n                    dp[mask | 1 << nxt][nxt] += dp[mask][last]\n    return sum(dp[full]) % MOD\n";

export const template = {
  category: "Backtracking",
  pattern: "Bitmask DP over a permutation",
  templateName: "permutation-bitmask-dp",
  title: "Special Permutations",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Divisible step", text: "Each step must divide the previous value or be divided by it." },
    { name: "Used items", text: "A mask records which numbers are placed." },
    { name: "Ending", text: "The last item is the state tail." },
  ],
  patterns: [
    { name: "Bitmask of used", text: "A bit marks each used item." },
    { name: "Last item", text: "The last choice decides what may follow." },
    { name: "Sum the full mask", text: "Total orders are read at the full mask." },
  ],
};
