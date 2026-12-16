// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1220, title: "Count Vowels Permutation", relation: "similar_to", pattern: "count sequences by their last symbol" },
  { number: 1411, title: "Number of Ways to Paint N x 3 Grid", relation: "general_pattern", pattern: "count by a small state table" },
];

const CODE = "def stable_arrays(zero, one, limit):\n    # dp[z][o][last] counts arrays with z zeros, o ones, ending in last\n    dp = [[[0, 0] for _ in range(one + 1)] for _ in range(zero + 1)]\n    for z in range(zero + 1):\n        for o in range(one + 1):\n            for last in (0, 1):\n                dp[z][o][last] = ways_ending(z, o, last, limit)\n    return (dp[zero][one][0] + dp[zero][one][1]) % MOD\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Count sequences by last run",
  templateName: "run-length-dp",
  title: "Find All Possible Stable Binary Arrays I",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Run limit", text: "No run can be longer than the limit." },
    { name: "Last symbol", text: "The state stores the final symbol." },
    { name: "Counts", text: "Zero and one counts are tracked." },
  ],
  patterns: [
    { name: "Table of states", text: "A three-part state gives each count." },
    { name: "Run cap", text: "The limit caps each run." },
    { name: "Sum at the end", text: "The final total is the sum over the last symbol." },
  ],
};
