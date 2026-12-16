// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Slide a seven-cell hourglass across the grid, skipping two corner cells in the middle row, and keep the largest sum.

const SIMILAR = [
  { number: 1572, title: "Matrix Diagonal Sum", relation: "general_pattern", pattern: "sum a fixed set of cells" },
  { number: 2373, title: "Largest Local Values in a Matrix", relation: "general_pattern", pattern: "slide a window over a matrix" },
  { number: 304, title: "Range Sum Query 2D - Immutable", relation: "general_pattern", pattern: "prefix sums over a grid" },
];

const CODE = `def max_hourglass(grid):
    best = 0
    rows, cols = len(grid), len(grid[0])
    for r in range(rows - 2):
        for c in range(cols - 2):
            total = (grid[r][c] + grid[r][c + 1] + grid[r][c + 2]
                     + grid[r + 1][c + 1]
                     + grid[r + 2][c] + grid[r + 2][c + 1] + grid[r + 2][c + 2])
            best = max(best, total)
    return best
`;

export const template = {
  category: "Greedy",
  pattern: "Sliding fixed shape over a grid",
  templateName: "sliding-shape-grid-sum",
  title: "Maximum sum of an hourglass",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Shape", text: "Change the cell list when the shape differs." },
    { name: "Max or min", text: "Track the smallest sum when the statement asks for it." },
    { name: "Size", text: "Change the window size for a bigger shape." },
  ],
  patterns: [
    { name: "Fixed shape", text: "The same cells are summed at every placement." },
    { name: "Corner skip", text: "Some cells are left out of the sum by the shape rule." },
    { name: "Bounds", text: "Stop the slide before the shape leaves the grid." },
  ],
};
