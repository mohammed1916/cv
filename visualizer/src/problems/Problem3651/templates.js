// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a layered DP: one layer per teleport count, with prefix minima for the teleport step.

const SIMILAR = [
  { number: 64, title: 'Minimum Path Sum', relation: 'variation_of', pattern: 'right and down DP over a grid' },
  { number: 62, title: 'Unique Paths', relation: 'similar_to', pattern: 'right and down moves, one layer at a time' },
];

const CODE = `def min_cost_with_teleports(grid, max_teleports):
    rows, cols = len(grid), len(grid[0])
    INF = float("inf")
    prev = [[INF] * cols for _ in range(rows)]
    prev[0][0] = grid[0][0]
    for r in range(rows):
        for c in range(cols):
            if r or c:
                best = INF
                if r: best = min(best, prev[r - 1][c])
                if c: best = min(best, prev[r][c - 1])
                prev[r][c] = best + grid[r][c]
    answer = prev[rows - 1][cols - 1]
    for _ in range(max_teleports):       # each layer allows one more teleport
        flat = sorted(((grid[r][c], prev[r][c]) for r in range(rows) for c in range(cols)))
        best_so_far, cur = INF, [[INF] * cols for _ in range(rows)]
        lookup = {}
        for value, cost in flat:
            best_so_far = min(best_so_far, cost)
            lookup[value] = best_so_far
        for r in range(rows):
            for c in range(cols):
                cur[r][c] = lookup.get(grid[r][c], INF)
        prev = cur
        answer = min(answer, prev[rows - 1][cols - 1])
    return answer
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Layered grid DP with teleports',
  templateName: 'layered-grid-teleport',
  title: 'Minimum cost path with teleportations',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Teleport limit', text: 'Change the number of layers to match the teleport budget.' },
    { name: 'Teleport target', text: 'Change the prefix minimum when a teleport has a different reach.' },
  ],
  patterns: [
    { name: 'One layer per count', text: 'Each teleport adds a layer, so the answer is the best layer at the goal.' },
    { name: 'Best reachable value', text: 'A prefix minimum over values gives the cheapest arrival for every cell.' },
  ],
};
