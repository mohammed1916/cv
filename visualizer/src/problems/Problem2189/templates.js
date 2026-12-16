// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 343, title: "Integer Break", relation: "general_pattern", pattern: "split a number into parts and combine their values" },
  { number: 322, title: "Coin Change", relation: "general_pattern", pattern: "count ways to reach a total from item costs" },
];

const CODE = "def house_of_cards(n):\n    # row t costs 3t - 1 cards; each row size is used at most once\n    dp = [0] * (n + 1)\n    dp[0] = 1\n    for t in range(1, n + 1):\n        cost = 3 * t - 1\n        for total in range(n, cost - 1, -1):\n            dp[total] = (dp[total] + dp[total - cost]) % MOD\n    return dp[n]\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Distinct part sizes that sum to n",
  templateName: "distinct-parts-sum",
  title: "Number of Ways to Build House of Cards",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Row cost", text: "A row of t triangles costs 3t - 1 cards." },
    { name: "Each size once", text: "A row size can appear only one time in a house." },
    { name: "Total", text: "The house uses exactly n cards." },
  ],
  patterns: [
    { name: "Subset DP", text: "Each item is used at most once, so the total scans downward." },
    { name: "Cost as weight", text: "The card count is the weight." },
    { name: "Count ways", text: "Each total stores how many sets reach it." },
  ],
};
