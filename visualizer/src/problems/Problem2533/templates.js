// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 2466, title: "Count Ways To Build Good Strings", relation: "similar_to", pattern: "count strings by length with block steps" },
  { number: 70, title: "Climbing Stairs", relation: "general_pattern", pattern: "count ways by adding steps" },
];

const CODE = "def good_strings(lo, hi, zero, one):\n    dp = [0] * (hi + 1)\n    dp[0] = 1\n    for length in range(1, hi + 1):\n        if length >= zero:\n            dp[length] += dp[length - zero]\n        if length >= one:\n            dp[length] += dp[length - one]\n    return sum(dp[lo:hi + 1]) % MOD\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Counting strings by block lengths",
  templateName: "block-count-dp",
  title: "Number of Good Binary Strings",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Block sizes", text: "Each step adds a block of zeros or ones." },
    { name: "Length range", text: "Only lengths from min to max are counted." },
    { name: "Modulus", text: "Counts are reduced mod 1e9+7." },
  ],
  patterns: [
    { name: "Last step DP", text: "The count at a length adds the counts from shorter lengths." },
    { name: "Two block sizes", text: "Each block size is one transition." },
    { name: "Range sum", text: "Sum the valid lengths at the end." },
  ],
};
