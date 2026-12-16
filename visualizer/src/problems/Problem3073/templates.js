// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = "def maximum_increasing_triplet_value(nums):\n    best = -1\n    for j in range(1, len(nums) - 1):\n        left = None\n        for i in range(j):\n            if nums[i] < nums[j] and (left is None or nums[i] > left):\n                left = nums[i]\n        right = None\n        for k in range(j + 1, len(nums)):\n            if nums[k] > nums[j] and (right is None or nums[k] > right):\n                right = nums[k]\n        if left is not None and right is not None:\n            best = max(best, left - nums[j] + right)\n    return best\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Increasing triple with values",
  templateName: "increasing-triple-values",
  title: "Maximum Increasing Triplet Value",
  similarProblems: [
    { number: 334, title: 'Increasing Triplet Subsequence', relation: 'similar_to', pattern: 'find i, j, k with values rising' },
    { number: 2874, title: 'Maximum Value of an Ordered Triplet II', relation: 'similar_to', pattern: 'best value from the left and right of a middle index' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Score formula', text: 'Change the triplet score; the left and right candidates are still chosen per middle.' },
    { name: 'Strictly or not', text: 'Allow equal values by loosening the comparison.' },
  ],
  patterns: [
    { name: 'Middle index', text: 'Treat each position as the middle of a triple.' },
    { name: 'Best on each side', text: 'Take the best smaller value to the left and the best larger value to the right.' },
  ],
};
