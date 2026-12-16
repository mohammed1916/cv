// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def min_xor_partition(nums, k):\n    n = len(nums)\n    INF = float('inf')\n    best = [[INF] * (n + 1) for _ in range(k + 1)]\n    best[0][0] = 0\n    for parts in range(1, k + 1):\n        for end in range(1, n + 1):\n            xor = 0\n            for start in range(end - 1, -1, -1):\n                xor ^= nums[start]\n                best[parts][end] = min(best[parts][end], best[parts - 1][start] + xor)\n    return best[k][n]\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Dynamic Programming + Array",
  templateName: "partition-array-to-minimize-xor",
  title: "Partition Array to Minimize XOR",
  similarProblems: [
    { number: 410, title: 'Split Array Largest Sum', relation: 'similar_to', pattern: 'partition into k pieces' },
    { number: 1335, title: 'Minimum Difficulty of a Job Schedule', relation: 'similar_to', pattern: 'DP over cuts' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Different score', text: 'Replace the XOR with a sum or max.' },
    { name: 'One piece', text: 'With k = 1 the answer is the XOR of everything.' },
    { name: 'Pieces equal to n', text: 'With k = n, each piece is one value.' },
  ],
  patterns: [{ name: 'Core idea', text: "Split the array into k contiguous pieces, choosing the split that minimises the sum of each piece XOR." }],
};
