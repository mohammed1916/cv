import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: "Array",
  pattern: "Scan each middle index",
  templateName: "maximum-profitable-triplets-with-increasing-prices-i",
  title: "Maximum Profitable Triplets With Increasing Prices I",
  similarProblems: [
    { number: 334, title: "Increasing Triplet Subsequence", relation: "similar_to", pattern: "three increasing positions" },
    { number: 300, title: "Longest Increasing Subsequence", relation: "similar_to", pattern: "increasing sequence with best total" },
  ],
  code: python,
  commonChanges: [
    { name: "Larger arrays", text: "Use a Fenwick tree for the best left profit to avoid scanning each side." },
    { name: "Sequence length k", text: "For longer chains, run a DP with one array per chain length." },
  ],
  patterns: [
    { name: "Scan each middle index", text: "For each middle index, find the best profit on the left with a smaller price and the best on the right with a larger price." },
    { name: "Middle index", text: "Fix the middle index, take the best profit to its left with a smaller price and to its right with a larger price." },
    { name: "No triplet", text: "If either side has no valid partner, skip that middle; return -1 if none works." },
  ],
};
