// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def good_subsequence_queries(nums, p, queries):\n    from math import gcd\n    n = len(nums)\n    values = list(nums)\n    count = 0\n    for index, value in queries:\n        values[index] = value\n        best = {}\n        for x in values:\n            if x % p != 0:\n                continue\n            updates = {x: 1}\n            for g, s in best.items():\n                h = gcd(g, x)\n                if h not in updates or s + 1 < updates[h]:\n                    updates[h] = s + 1\n            for g, s in updates.items():\n                if g not in best or s < best[g]:\n                    best[g] = s\n        if p in best and best[p] < n:\n            count += 1\n    return count\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Dynamic Programming",
  templateName: "good-subsequence-queries",
  title: "Good Subsequence Queries",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Keep the smallest subset size for each gcd among multiples of p, then check whether gcd p fits in fewer than n elements." }],
};
