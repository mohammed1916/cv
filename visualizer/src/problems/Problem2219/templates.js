// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def maximum_sum_score(nums):\n    suffix = sum(nums)\n    prefix = 0\n    best = float('-inf')\n    for i in range(len(nums)):\n        prefix += nums[i]\n        score = max(prefix, suffix)\n        best = max(best, score)\n        suffix -= nums[i]\n    return best\n";

export const template = {
  category: "Array",
  pattern: "Array + Prefix Sum",
  templateName: "maximum-sum-score-of-array",
  title: "Maximum Sum Score of Array",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "At each index compare the running prefix with the remaining suffix; keep the largest score." }],
};
