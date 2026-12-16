// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1011, title: "Capacity To Ship Packages Within D Days", relation: "similar_to", pattern: "binary search on an answer with a check" },
  { number: 1760, title: "Minimum Limit of Balls in a Bag", relation: "similar_to", pattern: "binary search with a split count" },
];

const CODE = "def max_min_score(gain, budget):\n    lo, hi = 0, max(gain) * budget\n    while lo < hi:\n        mid = (lo + hi + 1) // 2\n        if feasible(gain, budget, mid):\n            lo = mid\n        else:\n            hi = mid - 1\n    return lo\n";

export const template = {
  category: "Binary Search",
  pattern: "Binary search on the minimum score",
  templateName: "binary-search-minimum-score",
  title: "Maximize the Minimum Game Score",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Target", text: "The goal is to raise the smallest score." },
    { name: "Check", text: "A candidate score must be reachable." },
    { name: "Bounds", text: "The search space is the score range." },
  ],
  patterns: [
    { name: "Binary search on answer", text: "Search the best value." },
    { name: "Feasibility", text: "Check each candidate." },
    { name: "Monotone", text: "A higher goal is harder." },
  ],
};
