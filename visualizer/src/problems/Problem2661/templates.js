// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a position map: record where each value sits, then count painted cells per row and column.

const CODE = `def first_painted(arr, mat):
    rows, cols = len(mat), len(mat[0])
    where = {}
    for r in range(rows):
        for c in range(cols):
            where[mat[r][c]] = (r, c)
    row_count = [0] * rows
    col_count = [0] * cols
    for i, value in enumerate(arr):
        r, c = where[value]
        row_count[r] += 1
        col_count[c] += 1
        if row_count[r] == cols or col_count[c] == rows:
            return i
    return -1
`;

const SIMILAR = [
  { number: 1275, title: 'Find Winner on a Tic Tac Toe Game', relation: 'similar_to', pattern: 'row and column counters detect a complete line' },
  { number: 1582, title: 'Special Positions in a Binary Matrix', relation: 'general_pattern', pattern: 'row and column counts' },
];

export const template = {
  category: 'Arrays',
  pattern: 'Position map and line counts',
  templateName: 'position-map-line-counts',
  title: 'First completely painted row or column',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Shape', text: 'Change the matrix dimensions; the counters follow the rows and columns.' },
    { name: 'Stop rule', text: 'Return the first moment any line is full, which is the answer.' },
  ],
  patterns: [
    { name: 'Lookup table', text: 'A map from value to cell avoids searching the matrix each step.' },
    { name: 'Count per line', text: 'A line is complete when its count reaches its length.' },
  ],
};
