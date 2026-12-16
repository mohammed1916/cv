// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a flood fill over a grid: from each water cell, DFS collects the connected total.

const SIMILAR = [
  { number: 695, title: 'Max Area of Island', relation: 'similar_to', pattern: 'DFS sums a connected region of cells' },
  { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'flood fill from each unvisited cell' },
];

const CODE = `def max_fish(grid):
    rows, cols = len(grid), len(grid[0])
    seen = [[False] * cols for _ in range(rows)]
    def dfs(r, c):
        if r < 0 or c < 0 or r >= rows or c >= cols or seen[r][c] or grid[r][c] == 0:
            return 0
        seen[r][c] = True
        return grid[r][c] + dfs(r + 1, c) + dfs(r - 1, c) + dfs(r, c + 1) + dfs(r, c - 1)
    best = 0
    for r in range(rows):
        for c in range(cols):
            best = max(best, dfs(r, c))
    return best
`;

export const template = {
  category: 'Graph',
  pattern: 'Flood fill with sums',
  templateName: 'region-sum-dfs',
  title: 'Maximum number of fish in a grid',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Connectivity', text: 'Use diagonal moves by adding those directions to the search.' },
    { name: 'Region value', text: 'Change the value collected per cell, and the same search still works.' },
  ],
  patterns: [
    { name: 'Visit once', text: 'Mark cells as seen so each region is counted once.' },
    { name: 'Best region', text: 'Take the maximum over all regions.' },
  ],
};
