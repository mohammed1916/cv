// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `def number_of_right_triangles(grid):
    rows = [sum(row) for row in grid]
    cols = [sum(grid[r][c] for r in range(len(grid))) for c in range(len(grid[0]))]
    total = 0
    for r, row in enumerate(grid):
        for c, v in enumerate(row):
            if v == 1:
                # the corner uses one other one in its row and one other one in its column
                total += (rows[r] - 1) * (cols[c] - 1)
    return total
`;

export const template = {
  category: 'Counting',
  pattern: 'Row and column counts at each corner',
  templateName: 'row-column-corner-count',
  title: 'Right triangles',
  similarProblems: [
    { number: 447, title: 'Number of Boomerangs', relation: 'similar_to', pattern: 'count partners that share one pivot point' },
    { number: 1582, title: 'Special Positions in a Binary Matrix', relation: 'similar_to', pattern: 'count by row and column totals' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Diagonal allowed', text: 'Right triangles from diagonals need slopes and are a different count.' },
    { name: 'Weighted', text: 'Weight each one before multiplying.' },
  ],
  patterns: [
    { name: 'Row and column totals', text: 'Count ones in every row and column.' },
    { name: 'Corner at each one', text: 'For a corner, multiply the other ones in its row by those in its column.' },
  ],
};
