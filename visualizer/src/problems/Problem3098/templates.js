// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = "def sum_of_subsequence_powers(nums, k):\n    MOD = 10**9 + 7\n    a = sorted(nums)\n    n = len(a)\n    diffs = {0}\n    for i in range(n):\n        for j in range(i + 1, n):\n            diffs.add(a[j] - a[i])\n    thresholds = sorted(diffs)\n    total = 0\n    for j in range(1, len(thresholds)):\n        t = thresholds[j]\n        weight = t - thresholds[j - 1]\n        ways = [1] * n\n        for size in range(2, k + 1):\n            cur = [0] * n\n            for i in range(n):\n                cur[i] = sum(ways[p] for p in range(i) if a[i] - a[p] >= t)\n            ways = cur\n        total += weight * sum(ways)\n    return total % MOD\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Sum of powers over subsequences",
  templateName: "subsequence-power-sum",
  title: "Find the Sum of Subsequence Powers",
  similarProblems: [
    { number: 1552, title: 'Magnetic Force Between Two Balls', relation: 'similar_to', pattern: 'the smallest gap among chosen positions' },
    { number: 1498, title: 'Number of Subsequences That Satisfy the Given Sum Condition', relation: 'similar_to', pattern: 'sort, then count subsequences' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Largest gap', text: 'Using the largest gap instead of the smallest flips the threshold direction.' },
    { name: 'Length k', text: 'Change k, the required subsequence length.' },
  ],
  patterns: [
    { name: 'Sort values', text: 'After sorting, the smallest gap is between neighbours.' },
    { name: 'Count above a threshold', text: 'For each threshold, count subsequences of length k with all gaps at least that big.' },
  ],
};
