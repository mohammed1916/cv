// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: sorted window with two sums. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 239, title: "Sliding Window Maximum", relation: "similar_to", pattern: "monotonic structure over a window" },
  { number: 480, title: "Sliding Window Median", relation: "similar_to", pattern: "ordered window with two heaps" },
];

const CODE = "def min_cost_divide(nums, k, dist):\n    n = len(nums)\n    best = float('inf')\n    for s in range(1, n):\n        window = sorted(nums[s + 1:min(s + dist, n - 1) + 1])\n        if len(window) >= k - 2:\n            best = min(best, nums[s] + sum(window[:k - 2]))\n    return nums[0] + best\n";

export const template = {
  category: "Sliding Window",
  pattern: "Sorted window with two sums",
  templateName: "sorted-window-two-sums",
  title: "Divide an Array Into Subarrays With Minimum Cost II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Subarrays", text: "The array is split into subarrays of fixed count." },
    { name: "Cost", text: "Each subarray costs its first element plus the boundary values." },
    { name: "Range", text: "Boundary values must lie in a range." },
  ],
  patterns: [
    { name: "Sorted window", text: "Keep a sorted window of candidates." },
    { name: "Two structures", text: "Track a chosen and an unchosen set." },
  ],
};
