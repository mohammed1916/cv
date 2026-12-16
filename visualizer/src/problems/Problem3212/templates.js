// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the prefix count over a grid: for each submatrix corner, compare the X and Y counts with prefix sums.

const SIMILAR = [
  { number: 304, title: 'Range Sum Query 2D - Immutable', relation: 'similar_to', pattern: '2D prefix sums for submatrix totals' },
];

const CODE = `def count_equal_frequency(grid):
    rows, cols = len(grid), len(grid[0])
    px = [[0] * (cols + 1) for _ in range(rows + 1)]   # prefix counts of X
    py = [[0] * (cols + 1) for _ in range(rows + 1)]   # prefix counts of Y
    for r in range(rows):
        for c in range(cols):
            px[r + 1][c + 1] = px[r][c + 1] + px[r + 1][c] - px[r][c] + (grid[r][c] == "X")
            py[r + 1][c + 1] = py[r][c + 1] + py[r + 1][c] - py[r][c] + (grid[r][c] == "Y")
    count = 0
    for r in range(1, rows + 1):
        for c in range(1, cols + 1):
            x, y = px[r][c], py[r][c]
            if x == y and x > 0:             # equal counts and at least one X
                count += 1
    return count
`;

export const template = {
  category: 'Prefix Sums',
  pattern: '2D prefix counts',
  templateName: 'prefix-2d-equal-counts',
  title: 'Count submatrices with equal frequency of X and Y',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Symbols', text: 'Change the two symbols counted when the grid uses others.' },
    { name: 'Equality rule', text: 'Change the test when the counts need a different relation.' },
  ],
  patterns: [
    { name: 'Corner prefixes', text: 'Every submatrix is read from four prefix corners.' },
    { name: 'Equal counts', text: 'Compare two prefix counts to check the submatrix in constant time.' },
  ],
};
