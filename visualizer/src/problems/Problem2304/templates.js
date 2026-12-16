// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template runs a row-by-row DP: each cell adds its value to the cheapest reachable cell in the row above, using the move cost table.

const SIMILAR = [
  { number: 64, title: 'Minimum Path Sum', relation: 'variation_of', pattern: 'row-by-row DP with a best predecessor' },
  { number: 931, title: 'Minimum Falling Path Sum', relation: 'similar_to', pattern: 'step to one of three cells in the row above' },
];

const CODE = `function minPathCost(grid, moveCost) {
  const m = grid.length
  const n = grid[0].length
  let best = [...grid[0]]
  for (let r = 1; r < m; r++) {
    const next = Array(n).fill(Infinity)
    for (let prevC = 0; prevC < n; prevC++) {
      for (let c = 0; c < n; c++) {
        const cost = best[prevC] + moveCost[grid[r - 1][prevC]][c] + grid[r][c]
        next[c] = Math.min(next[c], cost)
      }
    }
    best = next
  }
  return Math.min(...best)
}`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Row DP with a move cost table',
  templateName: 'row-dp-move-cost',
  title: 'Minimum path cost in a grid',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Move cost table', text: 'The cost of stepping from value v to column c is looked up in moveCost[v][c].' },
    { name: 'Last row', text: 'Any cell of the last row can finish the path, so the answer is the minimum of that row.' },
    { name: 'Grid of one row', text: 'With one row, the answer is the smallest value in that row.' },
  ],
  patterns: [
    { name: 'Row by row', text: 'Each row depends only on the row above, so two arrays are enough.' },
    { name: 'Best predecessor', text: 'Each cell takes the cheapest reachable cell above it plus the move cost.' },
    { name: 'Table of moves', text: 'The lookup table is the only extra input, so the transition stays simple.' },
  ],
};
