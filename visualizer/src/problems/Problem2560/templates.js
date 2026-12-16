// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 198, title: "House Robber", relation: "similar_to", pattern: "skip neighbours with a DP" },
  { number: 213, title: "House Robber II", relation: "similar_to", pattern: "a circle version of the same rule" },
];

const CODE = "def min_capability(nums, k):\n    lo, hi = min(nums), max(nums)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if can_rob_k(nums, mid) >= k:    # enough houses under the cap\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Binary search on a capability cap",
  templateName: "binary-search-cap-dp",
  title: "House Robber IV",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Cap", text: "A house can be robbed only if its value is at most the cap." },
    { name: "Neighbours", text: "Adjacent houses cannot both be robbed." },
    { name: "Count", text: "The target is at least k houses." },
  ],
  patterns: [
    { name: "Binary search on answer", text: "Search the smallest workable cap." },
    { name: "Greedy check", text: "Rob a house whenever it fits and skip its neighbour." },
    { name: "Monotone", text: "A larger cap never hurts." },
  ],
};
