// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: window with distinct count. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 3, title: "Longest Substring Without Repeating Characters", relation: "similar_to", pattern: "window with distinct counts" },
  { number: 239, title: "Sliding Window Maximum", relation: "similar_to", pattern: "window with a counter per value" },
];

const CODE = "def max_sum_almost_unique(nums, m, k):\n    best = 0\n    tally = {}\n    window = 0\n    for right, value in enumerate(nums):\n        tally[value] = tally.get(value, 0) + 1\n        window += value\n        if right >= k:\n            old = nums[right - k]\n            window -= old\n            tally[old] -= 1\n            if tally[old] == 0:\n                del tally[old]\n        if right >= k - 1 and len(tally) >= m:\n            best = max(best, window)\n    return best\n";

export const template = {
  category: "Sliding Window",
  pattern: "Window with distinct count",
  templateName: "window-distinct-sum",
  title: "Maximum Sum of Almost Unique Subarray",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Almost unique", text: "A window must contain at least m distinct values." },
    { name: "Sum", text: "The answer is the largest sum among valid windows." },
    { name: "Length k", text: "All windows have length k." },
  ],
  patterns: [
    { name: "Count per window", text: "Track counts of values inside the window." },
    { name: "Update on slide", text: "Add the entering value and remove the leaving one." },
  ],
};
