// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps a row of counts over displacements and advances it one step at a time, modulo 1000000007.

const SIMILAR = [
  { number: 62, title: 'Unique Paths', relation: 'similar_to', pattern: 'count ways to move with a fixed number of steps' },
  { number: 70, title: 'Climbing Stairs', relation: 'similar_to', pattern: 'each step extends counts from earlier steps' },
];

const CODE = `function numberOfWays(startPos, endPos, k) {
  const MOD = 1000000007n
  const d = Math.abs(endPos - startPos)
  const width = 2 * k + 1
  let ways = Array(width).fill(0n)
  ways[k] = 1n
  for (let s = 1; s <= k; s++) {
    const next = Array(width).fill(0n)
    for (let i = 0; i < width; i++) {
      if (i > 0) next[i] = (next[i] + ways[i - 1]) % MOD
      if (i + 1 < width) next[i] = (next[i] + ways[i + 1]) % MOD
    }
    ways = next
  }
  return Number(ways[d + k])
}`;

export const template = {
  category: 'Math',
  pattern: 'Counts over displacement after k steps',
  templateName: 'displacement-count-rows',
  title: 'Number of ways to reach a position after exactly k steps',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Distance', text: 'Only the distance between the two positions matters, so the code uses its absolute value.' },
    { name: 'Edge displacement', text: 'Displacement is kept inside a window of width 2k plus 1.' },
    { name: 'No path', text: 'If the distance exceeds k, the target entry is zero.' },
  ],
  patterns: [
    { name: 'Row per step', text: 'Each step updates the whole row of displacement counts.' },
    { name: 'Step left or right', text: 'Each count comes from its two neighbours one step earlier.' },
    { name: 'Modulo per addition', text: 'Counts are reduced modulo 1000000007 as they are added.' },
  ],
};
