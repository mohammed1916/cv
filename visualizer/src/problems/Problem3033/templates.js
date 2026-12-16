// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Replace each -1 with the largest value in its column, found by scanning the column once.

const SIMILAR = [
  { number: 1572, title: 'Matrix Diagonal Sum', relation: 'similar_to', pattern: 'scan rows and columns' },
  { number: 48, title: 'Rotate Image', relation: 'similar_to', pattern: 'matrix index rule' },
  { number: 766, title: 'Toeplitz Matrix', relation: 'similar_to', pattern: 'check a rule over cells' },
];

const CODE = `for col in range(cols):
    col_max = max(matrix[row][col] for row in range(rows))
    for row in range(rows):
        if matrix[row][col] == -1:
            matrix[row][col] = col_max
`;

export const template = {
  category: 'Array',
  pattern: 'Column maximum fills the missing cells',
  templateName: 'column-max-fill',
  title: 'Modify the Matrix',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Column scope', text: 'Use the column maximum, not the row maximum.' },
    { name: 'Negative values', text: 'Only the marked -1 cells change.' },
    { name: 'Square matrix', text: 'Works for any rectangular shape.' },
  ],
  patterns: [
    { name: 'Column scan', text: 'One scan per column finds its maximum.' },
    { name: 'Fill in place', text: 'Replace each marked cell as you go.' },
    { name: 'Marked value', text: 'The -1 marker identifies the cells to change.' },
  ],
};
