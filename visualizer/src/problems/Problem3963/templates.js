// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the cell-by-cell construction: start from blocked cells, then open only the cells on one route.

const SIMILAR = [
  { number: 62, title: 'Unique Paths', relation: 'similar_to', pattern: 'grid paths from top-left to bottom-right' },
  { number: 980, title: 'Unique Paths III', relation: 'similar_to', pattern: 'grid paths with fixed obstacles' },
];

const CODE = `def create_grid_with_one_path(rows, cols):
    grid = [["#"] * cols for _ in range(rows)]
    for c in range(cols):
        grid[0][c] = "."
    for r in range(rows):
        grid[r][cols - 1] = "."
    return ["".join(row) for row in grid]
`;

export const template = {
  category: 'Constructive',
  pattern: 'Build a grid with one route',
  templateName: 'single-route-grid',
  title: 'Create a grid with exactly one path',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Route shape', text: 'Change which row and column are kept open.' },
    { name: 'Size', text: 'Adjust the loops for the required height and width.' },
    { name: 'Check', text: 'Count paths on the built grid to confirm exactly one exists.' },
  ],
  patterns: [
    { name: 'Blocked default', text: 'Start with everything blocked, then open a chosen route.' },
    { name: 'One route', text: 'Open a single chain of cells so only one way remains.' },
    { name: 'Construct then verify', text: 'Build the answer and check the count.' },
  ],
};
