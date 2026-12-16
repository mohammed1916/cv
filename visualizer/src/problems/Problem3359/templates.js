// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def count_sorted_submatrices(grid, k):\n    rows = len(grid)\n    cols = len(grid[0])\n    total = 0\n    for left in range(cols):\n        width = [0] * rows\n        for r in range(rows):\n            if grid[r][left] > k:\n                continue\n            w = 1\n            while left + w < cols and grid[r][left + w] <= k and grid[r][left + w] <= grid[r][left + w - 1]:\n                w += 1\n            width[r] = w\n        for top in range(rows):\n            smallest = float('inf')\n            for bottom in range(top, rows):\n                smallest = min(smallest, width[bottom])\n                if smallest == 0:\n                    break\n                total += smallest\n    return total\n";

export const template = {
  category: "Array",
  pattern: "Array + Matrix",
  templateName: "find-sorted-submatrices-with-maximum-element-at-most-k",
  title: "Find Sorted Submatrices With Maximum Element at Most K",
  similarProblems: [
    { number: 1504, title: 'Count Submatrices With All Ones', relation: 'similar_to', pattern: 'count blocks from per-row run widths' },
    { number: 85, title: 'Maximal Rectangle', relation: 'similar_to', pattern: 'extend rows downward while keeping the smallest width' },
    { number: 84, title: 'Largest Rectangle in Histogram', relation: 'similar_to', pattern: 'minimum width over a range of rows' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Order direction', text: 'Rows that must be non-decreasing instead of non-increasing flip one comparison in the width scan.' },
    { name: 'Different cap', text: 'Changing the maximum allowed value only changes which cells start a run.' },
    { name: 'Sorted by columns', text: 'To need columns sorted, transpose the grid and reuse the same count.' },
  ],
  patterns: [{ name: 'Core idea', text: "Fix a left column, measure how far each row stays sorted and at most k, then count the blocks those widths allow." }],
};
