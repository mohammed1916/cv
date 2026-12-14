// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def min_increments(nums, k):\n    n = len(nums)\n    if n < 3:\n        return 0\n    INF = float('inf')\n    dp = [0] * n\n    for i in range(n):\n        cost = max(0, k - nums[i])\n        best = 0 if i <= 2 else INF\n        for p in range(max(0, i - 3), i):\n            best = min(best, dp[p])\n        dp[i] = cost + best\n    return min(dp[n - 3:])\n";

export const template = {
  category: "Array",
  pattern: "Array + Dynamic Programming",
  templateName: "minimum-increment-operations-to-make-array-beautiful",
  title: "Minimum Increment Operations to Make Array Beautiful",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Every three consecutive positions need one value that reaches k, so a small DP chooses which positions to raise and what each costs." }],
};
