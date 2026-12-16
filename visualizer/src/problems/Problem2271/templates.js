// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts the tiles and, for each starting tile, slides the carpet while a prefix sum gives the covered length.

const SIMILAR = [
  { number: 1094, title: 'Car Pooling', relation: 'similar_to', pattern: 'sorted ranges with a running sum over positions' },
  { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'sort intervals by start, then scan them in order' },
];

const CODE = `function maxCovered(tiles, carpetLength) {
  const sorted = [...tiles].sort((a, b) => a[0] - b[0])
  const prefix = [0]
  for (const [l, r] of sorted) prefix.push(prefix[prefix.length - 1] + r - l + 1)
  let best = 0
  let right = 0
  for (let i = 0; i < sorted.length; i++) {
    const end = sorted[i][0] + carpetLength - 1
    while (right + 1 < sorted.length && sorted[right + 1][0] <= end) right++
    const full = prefix[right + 1] - prefix[i]
    const last = Math.min(sorted[right][1], end)
    const partial = Math.max(0, last - sorted[right][0] + 1)
    best = Math.max(best, full - (sorted[right][1] - sorted[right][0] + 1) + partial)
  }
  return best
}`;

export const template = {
  category: 'Greedy',
  pattern: 'Sorted tiles with a sliding carpet',
  templateName: 'sorted-carpet-window',
  title: 'Maximum white tiles covered by a carpet',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Carpet length', text: 'The carpet end is start plus length minus one; every window is built from it.' },
    { name: 'Partial last tile', text: 'The last tile may be cut by the carpet, so only its covered part is counted.' },
    { name: 'Single tile', text: 'A carpet inside one long tile is covered by the same rule with right equal to i.' },
  ],
  patterns: [
    { name: 'Start at a tile edge', text: 'An optimal carpet starts at the beginning of some tile.' },
    { name: 'Prefix sums', text: 'Full tiles inside the window are summed in constant time.' },
    { name: 'Two pointers', text: 'The right end only moves forward as the start moves forward.' },
  ],
};
