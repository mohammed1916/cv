// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: good subsequence sums by last value. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 300, title: "Longest Increasing Subsequence", relation: "similar_to", pattern: "best value ending at each index" },
  { number: 1143, title: "Longest Common Subsequence", relation: "similar_to", pattern: "dynamic programming over subsequences" },
];

const CODE = "def sum_of_good_subsequences(nums):\n    MOD = 1000000007\n    count = {}\n    sums = {}\n    total = 0\n    for x in nums:\n        ways = 1\n        weight = x\n        for y in (x - 1, x + 1):\n            ways += count.get(y, 0)\n            weight += sums.get(y, 0) + x * count.get(y, 0)\n        count[x] = (count.get(x, 0) + ways) % MOD\n        sums[x] = (sums.get(x, 0) + weight) % MOD\n        total = (total + weight) % MOD\n    return total\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Good subsequence sums by last value",
  templateName: "good-subsequence-sums",
  title: "Sum of Good Subsequences",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Good subsequence", text: "Adjacent values must differ by exactly one." },
    { name: "Sum", text: "Sum all good subsequences." },
    { name: "Modulo", text: "Results are reduced by the modulus." },
  ],
  patterns: [
    { name: "State by last value", text: "Keep the sum and count per ending value." },
    { name: "Extend by one", text: "Each value extends the best sums of values one below or above." },
  ],
};
