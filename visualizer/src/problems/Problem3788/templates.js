// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: best split by prefix and suffix. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 2256, title: "Minimum Average Difference", relation: "similar_to", pattern: "prefix and suffix at each split" },
  { number: 2270, title: "Number of Ways to Split Array", relation: "similar_to", pattern: "running prefix against total" },
];

const CODE = "def maximum_score_of_a_split(nums):\n    n = len(nums)\n    suffix_min = [0] * n\n    suffix_min[n - 1] = nums[n - 1]\n    for i in range(n - 2, -1, -1):\n        suffix_min[i] = min(nums[i], suffix_min[i + 1])\n    best = None\n    prefix = 0\n    for k in range(n - 1):\n        prefix += nums[k]\n        score = prefix - suffix_min[k + 1]\n        if best is None or score > best:\n            best = score\n    return best\n\nif __name__ == \"__main__\":\n    print(maximum_score_of_a_split([10, -1, 3, -4, -5]))\n";

export const template = {
  category: "Prefix Sums",
  pattern: "Best split by prefix and suffix",
  templateName: "best-split-prefix-suffix",
  title: "Maximum Score of a Split",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Split", text: "The array is cut at one index." },
    { name: "Score", text: "Score is the left value minus the right value." },
    { name: "Maximum", text: "The answer is the best score." },
  ],
  patterns: [
    { name: "Prefix and suffix", text: "Precompute both sides." },
    { name: "Scan splits", text: "Check each split in one pass." },
  ],
};
