// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 668, title: "Kth Smallest Number in Multiplication Table", relation: "similar_to", pattern: "binary search on the answer with a count" },
  { number: 1201, title: "Ugly Number III", relation: "similar_to", pattern: "count multiples with inclusion and exclusion" },
];

const CODE = "def kth_smallest(coins, k):\n    lo, hi = 1, max(coins) * k\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if count_up_to(mid, coins) >= k:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo\n";

export const template = {
  category: "Binary Search",
  pattern: "Count multiples under a value",
  templateName: "kth-multiple-binary-search",
  title: "Kth Smallest Amount With Single Denomination Combination",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Count", text: "Count the values up to a limit." },
    { name: "Overlap", text: "Shared multiples are counted once." },
    { name: "Smallest", text: "Find the smallest value with enough counts." },
  ],
  patterns: [
    { name: "Binary search on answer", text: "Search for the smallest valid value." },
    { name: "Inclusion exclusion", text: "Subtract the overlaps." },
    { name: "Monotone count", text: "The count only grows with the limit." },
  ],
};
