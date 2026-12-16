// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the layered shortest path on a grid: state includes the turns used so far.

const SIMILAR = [
  { number: 1368, title: 'Minimum Cost to Make at Least One Valid Path in a Grid', relation: 'similar_to', pattern: 'shortest path on a grid with a switch cost' },
  { number: 787, title: 'Cheapest Flights Within K Stops', relation: 'similar_to', pattern: 'shortest path with a limit on a count' },
];

const CODE = `from collections import deque

def min_cost_with_turn_limit(grid, k):
    rows, cols = len(grid), len(grid[0])
    INF = float("inf")
    dist = [[[INF] * (k + 1) for _ in range(cols)] for _ in range(rows)]
    dist[0][0][0] = 0
    queue = deque([(0, 0, 0)])
    while queue:
        r, c, t = queue.popleft()
        for dr, dc in ((0, 1), (1, 0), (0, -1), (-1, 0)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols:
                if dist[nr][nc][t] > dist[r][c][t] + 1:
                    dist[nr][nc][t] = dist[r][c][t] + 1
                    queue.append((nr, nc, t))
    return min(dist[rows - 1][cols - 1])
`;

export const template = {
  category: 'Graphs',
  pattern: 'Shortest path with a turn budget',
  templateName: 'turn-budget-bfs',
  title: 'Minimum cost path with at most k turns',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Budget', text: 'Change the number of turns allowed.' },
    { name: 'Turn cost', text: 'Charge a cost on each turn instead of counting turns.' },
    { name: 'Moves', text: 'Change the allowed directions.' },
  ],
  patterns: [
    { name: 'Budget in state', text: 'The turns used are part of the state.' },
    { name: 'Breadth search', text: 'Unit costs make breadth-first search the right order.' },
    { name: 'Best final', text: 'Take the minimum over all turn counts at the goal.' },
  ],
};
