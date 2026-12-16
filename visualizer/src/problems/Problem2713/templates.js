// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the value-ordered sweep: cells are processed from smallest to largest, in batches of equal value, using the best row and column so far.

const SIMILAR = [
  { number: 329, title: 'Longest Increasing Path in a Matrix', relation: 'similar_to', pattern: 'longest chain in a grid, with cells ordered by value' },
  { number: 1632, title: 'Rank Transform of a Matrix', relation: 'similar_to', pattern: 'sweep cells by value with row and column bests, handling equal values together' },
];

const CODE = `def max_increasing_cells(mat):
    m, n = len(mat), len(mat[0])
    cells = sorted((mat[r][c], r, c) for r in range(m) for c in range(n))
    row_best = [0] * m                 # longest chain ending in each row so far
    col_best = [0] * n                 # longest chain ending in each column so far
    dp = [[0] * n for _ in range(m)]
    i = 0
    while i < len(cells):
        j = i
        while j < len(cells) and cells[j][0] == cells[i][0]:
            j += 1                     # equal values form one batch
        for k in range(i, j):
            _, r, c = cells[k]
            dp[r][c] = 1 + max(row_best[r], col_best[c])
        for k in range(i, j):
            _, r, c = cells[k]
            row_best[r] = max(row_best[r], dp[r][c])
            col_best[c] = max(col_best[c], dp[r][c])
        i = j
    return max(max(row) for row in dp)
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Sweep values in order with row and column bests',
  templateName: 'value-ordered-row-col-best',
  title: 'Longest strictly increasing run of cells in a matrix',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Direction', text: 'Change the sort to descending for a decreasing run.' },
    { name: 'Path rule', text: 'Restrict to adjacent cells by using the neighbour list instead of the row and column best.' },
    { name: 'Equal values', text: 'The batch step is what stops equal values from chaining.' },
  ],
  patterns: [
    { name: 'Order by value', text: 'Smaller cells are finished before larger ones use them.' },
    { name: 'Batch equal values', text: 'Cells of the same value are computed before any is recorded, so they cannot feed each other.' },
    { name: 'Row and column memory', text: 'Each row and column keeps its best so far in constant time.' },
  ],
};
