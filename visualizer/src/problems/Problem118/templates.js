// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the row recurrence: each row is built from the row above it, with the edges fixed at 1.

const SIMILAR = [
  { number: 119, title: "Pascal's Triangle II", relation: 'variation_of', pattern: 'build only the wanted row, updating one array from right to left' },
  { number: 62, title: 'Unique Paths', relation: 'similar_to', pattern: 'each cell is the sum of the cells above it and to its left' },
  { number: 70, title: 'Climbing Stairs', relation: 'similar_to', pattern: 'a value is the sum of the two values before it in a fixed recurrence' },
];

const CODE = `class Solution:
    def generate(self, numRows: int) -> List[List[int]]:
        rows = []
        for r in range(numRows):
            row = [1] * (r + 1)
            for c in range(1, r):
                row[c] = rows[r - 1][c - 1] + rows[r - 1][c]
            rows.append(row)
        return rows
`;

export const template = {
  category: 'Array',
  pattern: 'Row-by-row recurrence from the previous row',
  templateName: 'previous-row-recurrence',
  title: "Pascal's triangle",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Only one row', text: 'Keep a single row and update it from right to left so that each entry still reads the old value to its left.' },
    { name: 'Different combining rule', text: 'Replace the sum with a maximum, minimum, or product of the two entries above.' },
    { name: 'Edges with other values', text: 'Change the first and last entries of each row without changing the interior rule.' },
  ],
  patterns: [
    { name: 'Fixed edges, computed interior', text: 'The ends of every row are 1, so only the interior positions need a sum.' },
    { name: 'Each row depends only on the last', text: 'Rows are produced in order, and each one reads only the row directly above it.' },
  ],
};
