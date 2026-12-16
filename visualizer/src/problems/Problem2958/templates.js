// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 3, title: "Longest Substring Without Repeating Characters", relation: "similar_to", pattern: "a sliding window with counts" },
  { number: 340, title: "Longest Substring with At Most K Distinct Characters", relation: "similar_to", pattern: "shrink when a count is too large" },
];

const CODE = "def max_subarray(nums, k):\n    count = Counter()\n    best = left = 0\n    for right, v in enumerate(nums):\n        count[v] += 1\n        while count[v] > k:\n            count[nums[left]] -= 1\n            left += 1\n        best = max(best, right - left + 1)\n    return best\n";

export const template = {
  category: "Sliding Window",
  pattern: "Window with a frequency cap",
  templateName: "window-frequency-cap",
  title: "Length of Longest Subarray With at Most K Frequency",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Frequency cap", text: "No value may appear more than k times in the window." },
    { name: "Shrink", text: "The left end moves until the value count is fine." },
    { name: "Length", text: "The answer is the longest valid window." },
  ],
  patterns: [
    { name: "Sliding window", text: "Grow on the right, shrink on the left." },
    { name: "Count map", text: "Track counts of each value." },
    { name: "Keep maximum", text: "Record the best length after each step." },
  ],
};
