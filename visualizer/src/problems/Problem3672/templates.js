// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: weighted mode in each window. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 480, title: "Sliding Window Median", relation: "similar_to", pattern: "ordered window with counts" },
  { number: 239, title: "Sliding Window Maximum", relation: "similar_to", pattern: "window extremes" },
];

const CODE = "def sum_weighted_modes(nums, k):\n    total = 0\n    for start in range(len(nums) - k + 1):\n        counts = {}\n";

export const template = {
  category: "Sliding Window",
  pattern: "Weighted mode in each window",
  templateName: "weighted-mode-window",
  title: "Sum of Weighted Modes in Subarrays",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Mode", text: "The mode is the value with the largest weight." },
    { name: "Weight", text: "Each value's weight is its count times its value." },
    { name: "Ties", text: "Ties go to the smaller value." },
  ],
  patterns: [
    { name: "Window counts", text: "Keep counts for the current window." },
    { name: "Track the best mode", text: "Update the best when counts change." },
  ],
};
