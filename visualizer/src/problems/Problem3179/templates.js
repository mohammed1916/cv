// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def nth_value_after_k_seconds(n, k):\n    MOD = 1000000007\n    a = [1] * n\n    for _ in range(k):\n        for i in range(1, n):\n            a[i] = (a[i] + a[i - 1]) % MOD\n    return a[n - 1]\n";

export const template = {
  category: "General",
  pattern: "General",
  templateName: "find-the-n-th-value-after-k-seconds",
  title: "Find the N-th Value After K Seconds",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Each second every position becomes the running total of the values before it, so the answer is a prefix sum updated in place." }],
};
