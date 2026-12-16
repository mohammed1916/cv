// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts cells by value and gives each the smallest label above its row and column maxima.

const SIMILAR = [
  { number: 1329, title: 'Sort the Matrix Diagonally', relation: 'similar_to', pattern: 'sort cells, then place them under a rule' },
  { number: 2017, title: 'Grid Game', relation: 'similar_to', pattern: 'row and column totals on a grid' },
];

const CODE = `function minimizeMax(grid) {
  const m = grid.length
  const n = grid[0].length
  const assigned = Array.from({ length: m }, () => Array(n).fill(0))
  const rowMax = Array(m).fill(0)
  const colMax = Array(n).fill(0)
  const cells = []
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) cells.push([r, c])
  cells.sort((a, b) => grid[a[0]][a[1]] - grid[b[0]][b[1]])
  for (const [r, c] of cells) {
    const value = Math.max(rowMax[r], colMax[c]) + 1
    assigned[r][c] = value
    rowMax[r] = value
    colMax[c] = value
  }
  return assigned
}`;

export const template = {
  category: 'Greedy',
  pattern: 'Sort cells and label by row and column maxima',
  templateName: 'sorted-cells-row-col-max',
  title: 'Minimize the maximum after rank assignment',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Equal values', text: 'Cells with equal values may share a rank when they are in different rows and columns.' },
    { name: 'Rectangular grid', text: 'Row and column count may differ; both arrays use their own length.' },
    { name: 'Output', text: 'The labelled grid is returned, not a single number.' },
  ],
  patterns: [
    { name: 'Sort once', text: 'Cells are processed from smallest to largest value.' },
    { name: 'Max of row and column', text: 'Each cell takes one more than the larger of its row and column maxima.' },
    { name: 'Track both maxima', text: 'The row and column maxima are updated together after each cell.' },
  ],
};
