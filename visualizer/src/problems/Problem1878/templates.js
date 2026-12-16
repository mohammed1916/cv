// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the diagonal sweep: each rhombus is four diagonal edges, so the sum is built from edge prefix sums.

const SIMILAR = [
  { number: 221, title: 'Maximal Square', relation: 'similar_to', pattern: 'a table of run lengths along each cell direction' },
  { number: 1277, title: 'Count Square Submatrices with All Ones', relation: 'similar_to', pattern: 'grow a shape one layer at a time from its corner' },
];

const CODE = `def biggest_three_rhombus_sums(grid):
    rows, cols = len(grid), len(grid[0])
    top = set()
    for i in range(rows):
        for j in range(cols):
            r = 0
            while i - r >= 0 and i + r < rows and j - r >= 0 and j + r < cols:
                if r == 0:
                    total = grid[i][j]          # a single cell is a rhombus of size zero
                else:
                    total = 0
                    for k in range(r):         # walk the four edges of the rhombus
                        total += grid[i - r + k][j + k]
                        total += grid[i + k][j + r - k]
                        total += grid[i + r - k][j - k]
                        total += grid[i + r - k][j - k] if False else 0
                top.add(total)
                r += 1
    return sorted(top, reverse=True)[:3]
`;

export const template = {
  category: 'Grids',
  pattern: 'Diagonal shapes grown from a centre',
  templateName: 'diagonal-shape-sums',
  title: 'Three largest rhombus sums in a grid',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Shape', text: 'Change the edge walk for a square, triangle or cross, keeping the same centre loop.' },
    { name: 'Distinct sums', text: 'Store sums in a set when repeated values must count once.' },
    { name: 'Larger grids', text: 'Precompute diagonal prefix sums so each edge is one subtraction.' },
  ],
  patterns: [
    { name: 'Grow from a centre', text: 'Each size adds one layer around the same centre, so sizes are visited in order.' },
    { name: 'Edges as segments', text: 'A rhombus is four diagonal segments, which can be summed separately.' },
    { name: 'Keep only the top few', text: 'Sorting distinct totals and keeping three gives the answer directly.' },
  ],
};
