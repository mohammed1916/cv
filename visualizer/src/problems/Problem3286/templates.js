// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a grid search with health: 0-1 BFS over cells, where a hazard costs one health and a safe cell costs none.

export const template = {
  category: 'Graph',
  pattern: '0-1 BFS with a cost per cell',
  templateName: 'grid-cost-01-bfs',
  title: 'Find a safe walk through a grid',
  similarProblems: [
    { number: 1091, title: 'Shortest Path in Binary Matrix', relation: 'similar_to', pattern: 'BFS over grid cells' },
    { number: 1971, title: 'Find if Path Exists in Graph', relation: 'similar_to', pattern: 'reachability over a grid or graph' },
  ],
  code: `from collections import deque

def can_reach(grid, health):
    rows, cols = len(grid), len(grid[0])
    best = [[-1] * cols for _ in range(rows)]
    dq = deque([(0, 0, health - grid[0][0])])
    best[0][0] = health - grid[0][0]
    while dq:
        r, c, h = dq.popleft()
        if (r, c) == (rows - 1, cols - 1):
            return h > 0
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols:
                nh = h - grid[nr][nc]
                if nh > 0 and nh > best[nr][nc]:
                    best[nr][nc] = nh
                    dq.append((nr, nc, nh))
    return False
`,
  commonChanges: [
    { name: 'Cost', text: 'Change the cell cost; the search keeps the best remaining value per cell.' },
  ],
  patterns: [
    { name: 'Best state per cell', text: 'Keep only the best remaining value at each cell to prune the search.' },
  ],
};
