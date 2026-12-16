// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: alternating run within a threshold. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 978, title: "Longest Turbulent Subarray", relation: "similar_to", pattern: "runs that alternate in sign" },
  { number: 53, title: "Maximum Subarray", relation: "similar_to", pattern: "running state while scanning" },
];

const CODE = "def longest_even_odd(nums, threshold):\n    best = 0\n    for i in range(len(nums)):\n        if nums[i] % 2 != 0 or nums[i] > threshold:\n            continue\n        length = 1\n        j = i + 1\n        while j < len(nums) and nums[j] <= threshold and nums[j] % 2 != nums[j - 1] % 2:\n            length += 1\n            j += 1\n        best = max(best, length)\n    return best\n";

export const template = {
  category: "Sliding Window",
  pattern: "Alternating run within a threshold",
  templateName: "alternating-run-threshold",
  title: "Longest Even Odd Subarray With Threshold",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Start even", text: "A subarray must start on an even value under the threshold." },
    { name: "Alternating", text: "Parity must alternate along the subarray." },
    { name: "Threshold", text: "Every value must stay within the threshold." },
  ],
  patterns: [
    { name: "Restart on failure", text: "A run that breaks starts again from the current value." },
    { name: "Track the best length", text: "Keep the longest valid run seen." },
  ],
};
