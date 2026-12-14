// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def minimize_maximum(nums):\n    def fits(limit):\n        total = 0\n        for i, value in enumerate(nums):\n            total += value\n            if total > limit * (i + 1):\n                return False\n        return True\n\n    low, high = 0, max(nums)\n    while low < high:\n        mid = (low + high) // 2\n        if fits(mid):\n            high = mid\n        else:\n            low = mid + 1\n    return low\n";

export const template = {
  category: "Array",
  pattern: "Array + Greedy",
  templateName: "minimize-maximum-of-array",
  title: "Minimize Maximum of Array",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Binary search the largest allowed value and check that every prefix sum fits within it times its length." }],
};
