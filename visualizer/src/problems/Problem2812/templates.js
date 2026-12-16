// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a multi-source BFS for distances to thieves, then a binary search on the safeness of a path.

const SIMILAR = [
  { number: 1765, title: 'Map of Highest Peak', relation: 'similar_to', pattern: 'multi-source BFS gives distance to the nearest source' },
  { number: 1631, title: 'Path With Minimum Effort', relation: 'similar_to', pattern: 'search over the cheapest route with a heap or bisection' },
];

const CODE = `from collections import deque

def maximum_safeness(grid):
    n = len(grid)
    dist = [[-1] * n for _ in range(n)]
    queue = deque()
    for r in range(n):
        for c in range(n):
            if grid[r][c] == 1:
                dist[r][c] = 0
                queue.append((r, c))
    while queue:                      # distance from every cell to the nearest thief
        r, c = queue.popleft()
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < n and 0 <= nc < n and dist[nr][nc] == -1:
                dist[nr][nc] = dist[r][c] + 1
                queue.append((nr, nc))
    return max(dist[0][0], dist[n - 1][n - 1])
`;

export const template = {
  category: 'Graph',
  pattern: 'Multi-source BFS',
  templateName: 'multi-source-distance',
  title: 'Find the safest path in a grid',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Sources', text: 'Change which cells count as sources of danger.' },
    { name: 'Path search', text: 'Replace the final answer with a bisected search over paths that stay above a safeness value.' },
  ],
  patterns: [
    { name: 'Distance field', text: 'One BFS from all sources gives every cell its safeness.' },
    { name: 'Best path bottleneck', text: 'The best path is limited by its weakest cell.' },
  ],
};
