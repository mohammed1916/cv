// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def maximum_sum_score(nums):\n    suffix = sum(nums)\n    prefix = 0\n    best = float('-inf')\n    for i in range(len(nums)):\n        prefix += nums[i]\n        score = max(prefix, suffix)\n        best = max(best, score)\n        suffix -= nums[i]\n    return best\n";

export const template = {
  category: "Array",
  pattern: "Prefix against remaining suffix",
  templateName: "maximum-sum-score-of-array",
  title: "Maximum Sum Score of Array",
  similarProblems: [
    { number: 724, title: "Find Pivot Index", relation: "similar_to", pattern: "compare the running prefix with the rest of the array" },
    { number: 1991, title: "Find the Middle Index in Array", relation: "similar_to", pattern: "balance a prefix against the total minus prefix" },
    { number: 238, title: "Product of Array Except Self", relation: "similar_to", pattern: "combine a prefix and a suffix at each position" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Only one side", text: "If only the prefix counts, drop the suffix and keep a running maximum." },
    { name: "Product instead of sum", text: "Replace the sums with products, but watch for zeros making the suffix impossible to subtract." },
  ],
  patterns: [
    { name: "Running total minus prefix", text: "The suffix is the total minus what has already been taken, so no second pass is needed." },
    { name: "Negative values", text: "Scores can be negative, so start the best at negative infinity, not zero." },
  ],
};
