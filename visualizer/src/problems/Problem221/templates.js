// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the grid dynamic programme: each cell takes the smallest of three neighbours' values, plus one.

const SIMILAR = [
  { number: 1277, title: 'Count Square Submatrices with All Ones', relation: 'variation_of', pattern: 'the same neighbour rule, summed over every cell instead of taking the maximum' },
  { number: 1504, title: 'Count Submatrices With All Ones', relation: 'similar_to', pattern: 'grow a rectangle from the cells above, using heights of consecutive ones' },
  { number: 64, title: 'Minimum Path Sum', relation: 'similar_to', pattern: 'each grid cell is decided from its top and left neighbours' },
];

const CODE = `class Solution:
    def maximalSquare(self, matrix: List[List[str]]) -> int:
        rows, cols = len(matrix), len(matrix[0])
        dp = [[0] * (cols + 1) for _ in range(rows + 1)]
        best = 0
        for r in range(1, rows + 1):
            for c in range(1, cols + 1):
                if matrix[r - 1][c - 1] == "1":
                    dp[r][c] = 1 + min(dp[r - 1][c], dp[r][c - 1], dp[r - 1][c - 1])
                    best = max(best, dp[r][c])
        return best * best
`;

export const template = {
  category: 'Dynamic programming',
  pattern: 'Grid DP with the minimum of three neighbours',
  templateName: 'grid-square-dp',
  title: 'Maximal square',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Count instead of largest', text: 'Add the square size of each cell to a total, not only the largest one.' },
    { name: 'Rectangles', text: 'Track width and height separately, using the run of ones above and to the left.' },
    { name: 'Different cell values', text: 'Replace the one-test with a condition on the cell, and keep the neighbour minimum.' },
  ],
  patterns: [
    { name: 'The smallest neighbour limits the square', text: 'A square ending at a cell can be no bigger than the smallest square ending at its top, left, or diagonal neighbour, plus one.' },
    { name: 'Padding removes edge cases', text: 'An extra row and column of zeros lets every cell read its neighbours without bounds checks.' },
  ],
};
