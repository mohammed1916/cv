// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def maximum_beauty(nums, k):\n    values = sorted(nums)\n    best = 0\n    left = 0\n    for right in range(len(values)):\n        while values[right] - values[left] > 2 * k:\n            left += 1\n        best = max(best, right - left + 1)\n    return best\n";

export const template = {
  category: "Array",
  pattern: "Array + Greedy",
  templateName: "maximum-beauty-of-an-array-after-applying-operation",
  title: "Maximum Beauty of an Array After Applying Operation",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Sort the values and slide a window whose spread is at most 2k, since each value can move by k in either direction." }],
};
