// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template applies each update to a 2D array and answers each query by scanning the stored rectangle.

const SIMILAR = [
  { number: 304, title: 'Range Sum Query 2D - Immutable', relation: 'similar_to', pattern: 'rectangle queries over a grid' },
  { number: 303, title: 'Range Sum Query - Immutable', relation: 'similar_to', pattern: 'prefix sums answer range queries' },
];

const CODE = `class SubrectangleQueries:
    def __init__(self, rectangle):
        self.grid = [row[:] for row in rectangle]

    def updateSubrectangle(self, row1, col1, row2, col2, newValue):
        for r in range(row1, row2 + 1):
            for c in range(col1, col2 + 1):
                self.grid[r][c] = newValue

    def getValue(self, row, col):
        return self.grid[row][col]
`;

export const template = {
  category: 'Design',
  pattern: 'Grid with rectangle updates',
  templateName: 'grid-rectangle-update',
  title: 'Rectangle update and point query on a grid',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Query type', text: 'Answer a sum or maximum over the rectangle instead of a single point.' },
    { name: 'Update volume', text: 'When updates are frequent, keep a log of updates and replay the latest matching one for each query.' },
    { name: 'Bounds', text: 'Check that the rectangle corners lie inside the grid before writing.' },
  ],
  patterns: [
    { name: 'Store the grid', text: 'Copy the input once so later updates do not change the caller data.' },
    { name: 'Rectangle loops', text: 'An update touches only the inclusive row and column range.' },
    { name: 'Latest update wins', text: 'Overlapping updates resolve to the newest value at each cell.' },
  ],
};
