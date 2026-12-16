// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template runs a 0-1 BFS: stepping onto an empty cell costs 0 and onto an obstacle costs 1.

const SIMILAR = [
  { number: 1293, title: 'Shortest Path in a Grid with Obstacles Elimination', relation: 'similar_to', pattern: 'grid BFS where obstacles spend a resource' },
  { number: 1091, title: 'Shortest Path in Binary Matrix', relation: 'similar_to', pattern: 'BFS over grid cells with unit moves' },
];

const CODE = `function minObstacles(grid) {
  const m = grid.length
  const n = grid[0].length
  const dist = Array.from({ length: m }, () => Array(n).fill(Infinity))
  dist[0][0] = 0
  const deque = [[0, 0]]
  while (deque.length) {
    const [r, c] = deque.shift()
    for (const [dr, dc] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
      const nr = r + dr
      const nc = c + dc
      if (nr < 0 || nc < 0 || nr >= m || nc >= n) continue
      const cost = dist[r][c] + grid[nr][nc]
      if (cost < dist[nr][nc]) {
        dist[nr][nc] = cost
        grid[nr][nc] === 0 ? deque.unshift([nr, nc]) : deque.push([nr, nc])
      }
    }
  }
  return dist[m - 1][n - 1]
}`;

export const template = {
  category: 'Graph',
  pattern: '0-1 BFS with a deque',
  templateName: 'zero-one-bfs-deque',
  title: 'Minimum obstacle removal to reach corner',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Obstacle cost', text: 'An obstacle costs 1 and an empty cell costs 0, so the deque front takes the cheaper moves first.' },
    { name: 'Start and goal', text: 'The top-left and bottom-right cells are empty, so the answer is always defined.' },
    { name: 'Grid size', text: 'The same code works for any rectangle; the visualization caps it for display.' },
  ],
  patterns: [
    { name: 'Front for zero edges', text: 'Zero-cost moves are pushed to the front, so cells are finished in cost order.' },
    { name: 'Relax only when better', text: 'A cell is updated only when a cheaper distance is found.' },
    { name: 'Dijkstra without heap', text: 'With only costs 0 and 1, a deque replaces the priority queue.' },
  ],
};
