// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Mark each submatrix at its four corners in a difference grid, then take prefix sums to get each cell's count.

const SIMILAR = [
  { number: 1109, title: "Corporate Flight Bookings", relation: "similar_to", pattern: "difference array for range updates" },
  { number: 370, title: "Range Addition", relation: "similar_to", pattern: "add to a range by marking two ends" },
  { number: 304, title: "Range Sum Query 2D - Immutable", relation: "general_pattern", pattern: "two-dimensional prefix sums" },
];

const CODE = `def increment_submatrices(n, queries):
    diff = [[0] * (n + 1) for _ in range(n + 1)]
    for r1, c1, r2, c2 in queries:
        diff[r1][c1] += 1
        diff[r1][c2 + 1] -= 1
        diff[r2 + 1][c1] -= 1
        diff[r2 + 1][c2 + 1] += 1
    grid = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            up = grid[i - 1][j] if i else 0
            left = grid[i][j - 1] if j else 0
            corner = grid[i - 1][j - 1] if i and j else 0
            grid[i][j] = diff[i][j] + up + left - corner
    return grid
`;

export const template = {
  category: "Prefix Sum",
  pattern: "Two-dimensional difference array",
  templateName: "difference-grid-corners",
  title: "Increment submatrices by one",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Update type", text: "Subtract instead of add when the update removes a value." },
    { name: "Corners", text: "Mark other points when the region is not a rectangle." },
    { name: "Output", text: "Return only some cells when the statement asks for them." },
  ],
  patterns: [
    { name: "Corner marks", text: "Four marks describe one rectangle update." },
    { name: "Prefix spread", text: "Prefix sums spread each mark over the cells it covers." },
    { name: "One pass per query", text: "Each query costs constant time." },
  ],
};
