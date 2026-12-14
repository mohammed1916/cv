// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is segment counting: count the enemies in each row run and column run once, then each empty cell reads its two segment totals.

const SIMILAR = [
  { number: 304, title: "Range Sum Query 2D - Immutable", relation: 'similar_to', pattern: "precompute sums so each query reads a few stored values" },
  { number: 695, title: "Max Area of Island", relation: 'similar_to', pattern: "walk a grid and count cells in one connected region" },
  { number: 1020, title: "Number of Enclaves", relation: 'similar_to', pattern: "grid scan that stops at blocked cells" },
];

const CODE = `class Solution:
    def maxKilledEnemies(self, grid: List[List[str]]) -> int:
        if not grid: return 0
        m, n = len(grid), len(grid[0])
        col = [0] * n
        best = 0
        for r in range(m):
            row = 0
            for c in range(n):
                if c == 0 or grid[r][c - 1] == 'W':
                    row = 0
                    k = c
                    while k < n and grid[r][k] != 'W':
                        row += grid[r][k] == 'E'
                        k += 1
                if r == 0 or grid[r - 1][c] == 'W':
                    col[c] = 0
                    k = r
                    while k < m and grid[k][c] != 'W':
                        col[c] += grid[k][c] == 'E'
                        k += 1
                if grid[r][c] == '0':
                    best = max(best, row + col[c])
        return best
`;

export const template = {
  category: "Grid",
  pattern: "Precomputed run totals per row and column",
  templateName: "segment-totals",
  title: "Bomb enemy",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Count walls instead", text: "Count the blocked cells that each empty cell can reach, not enemies." },
    { name: "Longer range", text: "Add a range limit to each direction, so the segment stops after that many cells." },
    { name: "Diagonal directions", text: "Use the same segment idea along each diagonal line." },
  ],
  patterns: [
    { name: "Segments are reused", text: "A run of cells between walls is counted once and shared by every empty cell inside it." },
    { name: "Two directions per cell", text: "Each empty cell adds one row total and one column total, so it needs no further scan." },
  ],
};
