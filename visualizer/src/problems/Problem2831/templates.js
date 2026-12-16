// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: longest equal window. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 424, title: "Longest Repeating Character Replacement", relation: "similar_to", pattern: "window with the most common value" },
  { number: 1004, title: "Max Consecutive Ones III", relation: "similar_to", pattern: "window with a fixed number of changes" },
];

const CODE = "def longest_equal_subarray(nums, k):\n    positions = {}\n    for index, value in enumerate(nums):\n        positions.setdefault(value, []).append(index)\n    best = 0\n    for places in positions.values():\n        left = 0\n        for right in range(len(places)):\n            while (places[right] - places[left] + 1) - (right - left + 1) > k:\n                left += 1\n            best = max(best, right - left + 1)\n    return best\n";

export const template = {
  category: "Sliding Window",
  pattern: "Longest equal window",
  templateName: "longest-equal-window",
  title: "Find the Longest Equal Subarray",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Equal values", text: "A subarray is equal when every value matches." },
    { name: "Removal", text: "Up to k values may be removed." },
    { name: "Positions", text: "Positions are grouped by value." },
  ],
  patterns: [
    { name: "Group positions by value", text: "Each value keeps its own sorted positions." },
    { name: "Window on positions", text: "Find the widest window with enough matches." },
  ],
};
