// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template fills a table best[h][w] by trying every whole sale and every straight cut that splits the board.

const SIMILAR = [
  { number: 1547, title: 'Minimum Cost to Cut a Stick', relation: 'similar_to', pattern: 'interval DP over cut positions' },
  { number: 130, title: 'Surrounded Regions', relation: 'similar_to', pattern: 'split a grid into regions and reason about each' },
];

const CODE = `function sellingWood(m, n, prices) {
  const price = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))
  for (const [h, w, p] of prices) price[h][w] = Math.max(price[h][w], p)
  const best = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))
  for (let h = 1; h <= m; h++) {
    for (let w = 1; w <= n; w++) {
      best[h][w] = price[h][w]
      for (let k = 1; k < w; k++) best[h][w] = Math.max(best[h][w], best[h][k] + best[h][w - k])
      for (let k = 1; k < h; k++) best[h][w] = Math.max(best[h][w], best[k][w] + best[h - k][w])
    }
  }
  return best[m][n]
}`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Board cutting table',
  templateName: 'board-cut-dp',
  title: 'Selling pieces of wood',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Price table', text: 'Each listed size keeps its best price; sizes not listed sell for zero.' },
    { name: 'Cut direction', text: 'Cuts run edge to edge, so a board splits into two full-width or full-height pieces.' },
    { name: 'Unit board', text: 'A one-by-one board is sold as is, so the base case is its own price.' },
  ],
  patterns: [
    { name: 'Sell whole or cut', text: 'Each board is either sold whole or split into two smaller boards.' },
    { name: 'Smaller sizes first', text: 'Fill sizes in increasing order so each split uses finished values.' },
    { name: 'Both cut directions', text: 'Try vertical cuts and horizontal cuts for every board.' },
  ],
};
