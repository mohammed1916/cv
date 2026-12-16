// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is grouping cells by diagonal and sorting each group in place.

const SIMILAR = [
  { number: 2711, title: 'Difference of Number of Distinct Values on Diagonals', relation: 'similar_to', pattern: 'walk each diagonal by moving along row minus column' },
  { number: 1329, title: 'Sort the Matrix Diagonally', relation: 'variation_of', pattern: 'sort each diagonal in ascending order' },
];

const CODE = `def sort_by_diagonals(grid):
    n = len(grid)
    for d in range(-(n - 1), n):
        cells = [(r, r - d) for r in range(n) if 0 <= r - d < n]
        vals = [grid[r][c] for r, c in cells]
        # on or below the main diagonal (d >= 0) sort non-increasing, above sort non-decreasing
        vals.sort(reverse=(d >= 0))
        for (r, c), v in zip(cells, vals):
            grid[r][c] = v
    return grid
`;

export const template = {
  category: 'Matrix',
  pattern: 'Sort each diagonal group',
  templateName: 'diagonal-group-sort',
  title: 'Sort a square matrix by diagonals',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Direction', text: 'Flip the reverse flag for the side that needs the other order.' },
    { name: 'Diagonal key', text: 'Change the key row minus column when cells group differently.' },
    { name: 'Non-square', text: 'Use the row and column limits separately for a rectangular grid.' },
  ],
  patterns: [
    { name: 'Group by key', text: 'Cells with the same row minus column sit on one diagonal.' },
    { name: 'Write back in order', text: 'Sorted values are written back to the same cell order.' },
  ],
};
