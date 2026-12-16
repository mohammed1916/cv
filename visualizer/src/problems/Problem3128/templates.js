// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the row and column count: a cell is the right angle corner when its row or column has another one.

const SIMILAR = [
  { number: 447, title: 'Number of Boomerangs', relation: 'similar_to', pattern: 'count partners that share a row or column' },
];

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
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Shape', text: 'Change the product when the corner needs a different pair of partners.' },
    { name: 'Value', text: 'Count only cells with a chosen value in the statement.' },
  ],
  patterns: [
    { name: 'Precomputed counts', text: 'Row and column totals are computed once.' },
    { name: 'Corner product', text: 'Each corner multiplies its row partners by its column partners.' },
  ],
};
