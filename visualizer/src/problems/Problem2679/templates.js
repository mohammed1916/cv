// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def matrix_sum(nums):\n    rows = [sorted(row, reverse=True) for row in nums]\n    score = 0\n    for col in range(len(rows[0])):\n        best = 0\n        for row in rows:\n            best = max(best, row[col])\n        score += best\n    return score\n";

export const template = {
  category: "Array",
  pattern: "Array + Sorting",
  templateName: "sum-in-a-matrix",
  title: "Sum in a Matrix",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Each round removes the largest value from every row and scores the largest of those removed values; sort the rows so each round reads one column." }],
};
