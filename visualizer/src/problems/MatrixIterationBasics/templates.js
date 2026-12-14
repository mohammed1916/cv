// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a nested-loop scan over a matrix, with one condition on (row, col) choosing which cells are visited.

const SIMILAR = [
  { number: 867, title: 'Transpose Matrix', relation: 'similar_to', pattern: 'nested loops over rows and columns, writing each cell to a mirrored position' },
  { number: 48, title: 'Rotate Image', relation: 'similar_to', pattern: 'nested loops over a matrix where the condition decides which cells move together' },
  { number: 1572, title: 'Matrix Diagonal Sum', relation: 'variation_of', pattern: 'the main and anti diagonal are the cells where row and column satisfy one simple condition' },
];

const CODE = `class Solution:
    def visit(self, matrix, pattern):
        rows = len(matrix)
        cols = len(matrix[0]) if rows else 0
        visited = []
        for i in range(rows):
            for j in range(cols):
                if matches(pattern, i, j, rows, cols):
                    visited.append(matrix[i][j])
        return visited
`;

export const template = {
  category: 'Matrix',
  pattern: 'Nested loops with a cell condition',
  templateName: 'matrix-scan-with-condition',
  title: 'Matrix iteration basics',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Different pattern', text: 'Only the condition on (i, j) changes: full, upper, lower, main diagonal or anti diagonal.' },
    { name: 'Rectangular matrix', text: 'Use the row count and the column count separately; a square check is not needed for these patterns.' },
    { name: 'Empty matrix', text: 'With no rows the outer loop never runs and the visited list stays empty.' },
  ],
  patterns: [
    { name: 'Outer rows, inner columns', text: 'Each cell is visited once in row-major order, so the cost is rows times columns.' },
    { name: 'One condition per pattern', text: 'Each shape is a single test on the indices, so the loop body never changes.' },
    { name: 'Test before use', text: 'The condition is checked before a cell is read, so the output holds only the cells that match.' },
  ],
};
