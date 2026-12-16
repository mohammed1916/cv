// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = "def min_increments(nums, k):\n    n = len(nums)\n    if n < 3:\n        return 0\n    INF = float('inf')\n    dp = [0] * n\n    for i in range(n):\n        cost = max(0, k - nums[i])\n        best = 0 if i <= 2 else INF\n        for p in range(max(0, i - 3), i):\n            best = min(best, dp[p])\n        dp[i] = cost + best\n    return min(dp[n - 3:])\n";

export const template = {
  category: "Array",
  pattern: "Array + Dynamic Programming",
  templateName: "minimum-increment-operations-to-make-array-beautiful",
  title: "Minimum Increment Operations to Make Array Beautiful",
  similarProblems: [
    { number: 198, title: "House Robber", relation: "similar_to", pattern: "DP over positions with a spacing constraint" },
    { number: 1696, title: "Jump Game VI", relation: "similar_to", pattern: "DP looking back a small window" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Longer window", text: "For every m consecutive positions, keep a DP over the last m - 1 choices." },
    { name: "Costed choice", text: "Change the cost of raising a value, since the DP already compares costs." },
  ],
  patterns: [
    { name: "Core idea", text: "Every three consecutive positions need one value that reaches k, so a small DP chooses which positions to raise and what each costs." },
    { name: "Window of three", text: "Every three consecutive values need one at least k, so the DP remembers the last two choices." },
    { name: "Zero cost", text: "A value already at least k costs nothing and resets the window." },
  ],
};
