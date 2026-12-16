// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy split: it extends each piece while the gcd stays above one, and starts a new piece when it drops to one.

const SIMILAR = [
  { number: 1489, title: 'Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree', relation: 'similar_to', pattern: 'greedy choices checked with a shared property' },
  { number: 1979, title: 'Find Greatest Common Divisor of Array', relation: 'similar_to', pattern: 'gcd over a list of values' },
];

const CODE = `function minSplits(nums) {
  let count = 0
  let g = 0
  for (const v of nums) {
    const next = g === 0 ? v : gcd(g, v)
    if (g !== 0 && next === 1) {
      count++
      g = v
    } else {
      g = next
    }
  }
  return g === 0 ? count : count + 1
}`;

export const template = {
  category: 'Greedy',
  pattern: 'Greedy gcd segments',
  templateName: 'greedy-gcd-segments',
  title: 'Minimum split into subarrays with GCD greater than one',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Gcd threshold', text: 'The rule is a gcd greater than one; a gcd of one closes the current piece.' },
    { name: 'Single element', text: 'A segment of one value keeps its gcd equal to that value.' },
    { name: 'Empty input', text: 'With no values there are no pieces to count.' },
  ],
  patterns: [
    { name: 'Greedy extension', text: 'Each piece is extended as long as possible, which minimises the count.' },
    { name: 'Running gcd', text: 'The gcd of the current piece is kept and updated one value at a time.' },
    { name: 'Close on one', text: 'A gcd of one forces a new piece, starting from the value that broke it.' },
  ],
};
