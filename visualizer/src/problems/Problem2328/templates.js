// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template memoises the number of strictly increasing paths that start at each cell, adding up over all starts.

const SIMILAR = [
  { number: 329, title: 'Longest Increasing Path in a Matrix', relation: 'variation_of', pattern: 'memoised DFS over strictly larger neighbours' },
  { number: 1575, title: 'Count All Possible Routes', relation: 'similar_to', pattern: 'memoised count of paths on a graph' },
];

const CODE = `function countIncreasingPaths(grid) {
  const MOD = 1000000007n
  const rows = grid.length
  const cols = grid[0].length
  const memo = Array.from({ length: rows }, () => Array(cols).fill(null))
  const ways = (r, c) => {
    if (memo[r][c] !== null) return memo[r][c]
    let count = 1n
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr
      const nc = c + dc
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] > grid[r][c]) {
        count = (count + ways(nr, nc)) % MOD
      }
    }
    memo[r][c] = count
    return count
  }
  let total = 0n
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) total = (total + ways(r, c)) % MOD
  return total
}`;

export const template = {
  category: 'Graph',
  pattern: 'Memoised paths on a DAG',
  templateName: 'memo-path-count-grid',
  title: 'Number of increasing paths in a grid',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Path direction', text: 'Only strictly larger neighbours are allowed, so the graph has no cycles.' },
    { name: 'Single cell path', text: 'Each cell alone counts as one path, which is the starting value of count.' },
    { name: 'Modulo', text: 'Counts are reduced modulo 1000000007 at every addition.' },
  ],
  patterns: [
    { name: 'Memoise per cell', text: 'Each cell count is computed once and reused by all paths through it.' },
    { name: 'Strict increase', text: 'Moving only to larger values makes the grid a directed acyclic graph.' },
    { name: 'Sum over starts', text: 'Every cell is a possible starting point, so the answer adds all of them.' },
  ],
};
