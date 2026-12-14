// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def count_different_gcds(nums):\n    from math import gcd\n    present = set(nums)\n    largest = max(nums)\n    count = 0\n    for g in range(1, largest + 1):\n        running = 0\n        for m in range(g, largest + 1, g):\n            if m in present:\n                running = gcd(running, m)\n        if running == g:\n            count += 1\n    return count\n";

export const template = {
  category: "Math",
  pattern: "Math + Number Theory",
  templateName: "number-of-different-subsequences-gcds",
  title: "Number of Different Subsequences GCDs",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "A value g is a subsequence gcd exactly when the gcd of all array values that are multiples of g equals g." }],
};
