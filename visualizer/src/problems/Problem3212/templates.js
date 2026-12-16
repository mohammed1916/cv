// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 304, title: "Range Sum Query 2D - Immutable", relation: "similar_to", pattern: "2D prefix sums for submatrix totals" },
  { number: 1074, title: "Number of Submatrices That Sum to Target", relation: "similar_to", pattern: "count submatrices using prefix sums" },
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
    { name: "Anchor", text: "Here every submatrix starts at the top-left corner; a free anchor would need hashing over row pairs." },
    { name: "Presence rule", text: "Change the extra requirement, such as at least one X." },
    { name: "Letters", text: "Use another pair of letters or a difference of two counts." },
  ],
  patterns: [
    { name: "Two prefix tables", text: "One table counts X in every top-left rectangle, one counts Y." },
    { name: "Equal counts", text: "A rectangle counts when both totals are equal and at least one X exists." },
  ],
};
