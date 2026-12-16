// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template enumerates the lines through pairs of points as bitmasks, then covers the points with memoised branching.

const SIMILAR = [
  { number: 149, title: 'Max Points on a Line', relation: 'variation_of', pattern: 'group points by the line through each pair' },
  { number: 1994, title: 'The Number of Good Subsets', relation: 'similar_to', pattern: 'bitmask state over a small set of items' },
];

const CODE = `function minLines(points) {
  const n = points.length
  const full = (1 << n) - 1
  const lines = []
  for (let i = 0; i < n; i++) lines.push(1 << i)
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      let mask = 0
      for (let k = 0; k < n; k++) if (onLine(points[i], points[j], points[k])) mask |= 1 << k
      lines.push(mask)
    }
  }
  const memo = new Map()
  const best = mask => {
    if (mask === full) return 0
    if (memo.has(mask)) return memo.get(mask)
    let low = 0
    while (mask & (1 << low)) low++
    let answer = Infinity
    for (const line of lines) {
      if (line & (1 << low)) answer = Math.min(answer, 1 + best(mask | line))
    }
    memo.set(mask, answer)
    return answer
  }
  return best(0)
}`;

export const template = {
  category: 'Bitmask',
  pattern: 'Cover points with lines as bitmasks',
  templateName: 'bitmask-line-cover',
  title: 'Minimum number of lines to cover points',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Point count', text: 'The mask has one bit per point, so the number of states doubles with each extra point.' },
    { name: 'Collinearity test', text: 'Use a cross product of integer differences; no division is needed.' },
    { name: 'Single-point lines', text: 'Each point also gets its own line, so every point can always be covered.' },
  ],
  patterns: [
    { name: 'Lowest uncovered point', text: 'Branch only on the lowest unset bit, so each state is expanded through lines that cover it.' },
    { name: 'Memoise masks', text: 'Each mask is solved once; repeated covers reuse the stored minimum.' },
    { name: 'Precomputed lines', text: 'Build every line mask up front, so the search only ORs bits.' },
  ],
};
