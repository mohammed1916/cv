// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def matrix_sum(nums):\n    rows = [sorted(row, reverse=True) for row in nums]\n    score = 0\n    for col in range(len(rows[0])):\n        best = 0\n        for row in rows:\n            best = max(best, row[col])\n        score += best\n    return score\n";

export const template = {
  category: "Array",
  pattern: "Array + Sorting",
  templateName: "sum-in-a-matrix",
  title: "Sum in a Matrix",
  similarProblems: [
    // Only loosely related matches exist for the sort-each-row-then-read-columns step.
    { number: 1329, title: 'Sort the Matrix Diagonally', relation: 'similar_to', pattern: 'sort lines of a matrix so later reads follow the order' },
    { number: 1337, title: 'The K Weakest Rows in a Matrix', relation: 'similar_to', pattern: 'summarise each row, then compare the rows' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Score rule', text: 'Score the smallest removed value, or the sum, by changing the max in the column loop.' },
    { name: 'Removal rule', text: 'Remove the smallest per row by sorting ascending instead of descending.' },
  ],
  patterns: [
    { name: 'Core idea', text: "Each round removes the largest value from every row and scores the largest of those removed values; sort the rows so each round reads one column." },
    { name: 'Column per round', text: 'After sorting each row, round k removes exactly column k from every row.' },
    { name: 'Equal row length', text: 'All rows have the same length, so the loop over columns is safe for every row.' },
  ],
};
