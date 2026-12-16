// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: alternating xor split count. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1186, title: "Maximum Subarray Sum with One Deletion", relation: "similar_to", pattern: "split decisions with state" },
  { number: 1143, title: "Longest Common Subsequence", relation: "similar_to", pattern: "dynamic programming states" },
];

const CODE = "def number_of_alternating_xor_partitions(nums, target1, target2):\n    MOD = 1000000007\n    n = len(nums)\n    pre = [0]\n    for x in nums:\n        pre.append(pre[-1] ^ x)\n    ways1 = [0] * (n + 1)\n    ways2 = [0] * (n + 1)\n    ways2[0] = 1\n    for i in range(1, n + 1):\n        for j in range(i):\n            v = pre[i] ^ pre[j]\n            if v == target1:\n                ways1[i] = (ways1[i] + ways2[j]) % MOD\n            elif v == target2:\n                ways2[i] = (ways2[i] + ways1[j]) % MOD\n    return (ways1[n] + ways2[n]) % MOD\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Alternating XOR split count",
  templateName: "alternating-xor-partitions",
  title: "Number of Alternating XOR Partitions",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Partition", text: "The array is split into parts." },
    { name: "Alternating", text: "Part XORs alternate in value." },
    { name: "Count", text: "Count valid partitions modulo the limit." },
  ],
  patterns: [
    { name: "Track XOR state", text: "Track prefix XOR and parity." },
    { name: "Count valid cuts", text: "Add counts at each valid end." },
  ],
};
