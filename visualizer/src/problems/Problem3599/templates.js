// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def min_xor_partition(nums, k):\n    n = len(nums)\n    INF = float('inf')\n    best = [[INF] * (n + 1) for _ in range(k + 1)]\n    best[0][0] = 0\n    for parts in range(1, k + 1):\n        for end in range(1, n + 1):\n            xor = 0\n            for start in range(end - 1, -1, -1):\n                xor ^= nums[start]\n                best[parts][end] = min(best[parts][end], best[parts - 1][start] + xor)\n    return best[k][n]\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Dynamic Programming + Array",
  templateName: "partition-array-to-minimize-xor",
  title: "Partition Array to Minimize XOR",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Split the array into k contiguous pieces, choosing the split that minimises the sum of each piece XOR." }],
};
