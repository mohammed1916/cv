// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the marker-set method: scan the original grid once to record which rows and columns must be cleared,
// then sweep the grid again and clear every cell that lies in a recorded row or column.

const SIMILAR = [
  { number: 289, title: 'Game of Life', relation: 'similar_to', pattern: 'update a grid in place while every decision reads the original state' },
  { number: 1252, title: 'Cells with Odd Values in a Matrix', relation: 'variation_of', pattern: 'mark whole rows and columns from a list of operations, then count the cells that match' },
  { number: 36, title: 'Valid Sudoku', relation: 'similar_to', pattern: 'sweep rows, columns and boxes while keeping per-line sets of seen values' },
];

const CODE = `def set_zeroes(matrix):
    rows = set()
    cols = set()
    for r in range(len(matrix)):
        for c in range(len(matrix[0])):
            if matrix[r][c] == 0:
                rows.add(r)
                cols.add(c)
    for r in range(len(matrix)):
        for c in range(len(matrix[0])):
            if r in rows or c in cols:
                matrix[r][c] = 0
    return matrix
`;

export const template = {
  category: 'Matrix',
  pattern: 'Record marks in a first pass, apply them in a second pass',
  templateName: 'marker-sets-two-pass',
  title: 'Set matrix zeroes',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Mark storage', text: 'Replace the two sets with boolean arrays of length rows and columns when the sizes are fixed, which keeps the same two-pass structure with constant-time lookups.' },
    { name: 'In-place space', text: 'To avoid extra marker storage, reuse the first row and first column as flags, but record separately whether they held a zero before the flags are written.' },
    { name: 'Mark rule', text: 'Change what marks a line (a value above a limit, a non-empty cell, a particular symbol) while the record-then-apply order stays the same.' },
  ],
  patterns: [
    { name: 'Two passes, one source', text: 'The first pass reads only the original grid, so writes made later cannot create new marks.' },
    { name: 'Record, then apply', text: 'Collecting the affected rows and columns first lets the second pass clear each cell with a single membership test.' },
    { name: 'Sets of indices', text: 'Storing indices instead of cells keeps the memory cost proportional to the number of marked lines, not the grid size.' },
  ],
};
