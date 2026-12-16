// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 628, title: "Maximum Product of Three Numbers", relation: "similar_to", pattern: "compare the best of three values" },
  { number: 121, title: "Best Time to Buy and Sell Stock", relation: "general_pattern", pattern: "track the best prefix value" },
];

const CODE = "def max_triplet(nums):\n    best = 0\n    best_left = nums[0]          # largest value before the middle\n    for j in range(1, len(nums) - 1):\n        best = max(best, (best_left - nums[j]) * nums[j + 1])\n        best_left = max(best_left, nums[j])\n    return best\n";

export const template = {
  category: "Array",
  pattern: "Max of a product over indices",
  templateName: "ordered-triplet-prefix-max",
  title: "Maximum Value of an Ordered Triplet I",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Triplet", text: "Three indices i < j < k form the triplet." },
    { name: "Difference", text: "The value is the first minus the middle, times the last." },
    { name: "Negative", text: "Zero is returned when no value is positive." },
  ],
  patterns: [
    { name: "Prefix maximum", text: "Keep the best value to the left." },
    { name: "Scan middle", text: "The middle index is the pivot." },
    { name: "One pass", text: "Each step is constant work." },
  ],
};
