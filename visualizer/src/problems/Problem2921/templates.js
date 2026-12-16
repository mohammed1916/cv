// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 307, title: "Range Sum Query - Mutable", relation: "similar_to", pattern: "a Fenwick tree for prefix queries" },
  { number: 300, title: "Longest Increasing Subsequence", relation: "general_pattern", pattern: "best value ending before each position" },
];

const CODE = "def max_profit(prices, profits):\n    n = len(prices)\n    left = [0] * n           # best left value below each price\n    for j in range(n):\n        left[j] = query_prefix_max(prices[j] - 1)\n        update(prices[j], profits[j])\n    return best_triplet(left)\n";

export const template = {
  category: "Fenwick Tree",
  pattern: "Prefix maxima with a Fenwick tree",
  templateName: "fenwick-prefix-max",
  title: "Maximum Profitable Triplets With Increasing Prices II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Triplet", text: "Three indices with increasing prices." },
    { name: "Prefix", text: "Each side is a prefix or suffix maximum." },
    { name: "Order", text: "Indices must be increasing." },
  ],
  patterns: [
    { name: "Fenwick prefix", text: "Prefix maxima answer in log time." },
    { name: "Compress values", text: "Only price values are stored." },
    { name: "Two sides", text: "Left and right maxima combine." },
  ],
};
