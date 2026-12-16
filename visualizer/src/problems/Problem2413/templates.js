// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template starts at n and doubles it only if it is odd, which gives the smallest positive even multiple.

const SIMILAR = [
  { number: 2652, title: 'Sum Multiples', relation: 'similar_to', pattern: 'multiples of a number, checked by a simple rule' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a direct check that needs no search' },
];

const CODE = `function smallestEvenMultiple(n) {
  let multiple = n
  while (multiple % 2 !== 0) {
    multiple += n
  }
  return multiple
}`;

export const template = {
  category: 'Math',
  pattern: 'Check the smallest multiples in order',
  templateName: 'smallest-even-multiple',
  title: 'Smallest even multiple',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Even input', text: 'If n is already even, n itself is returned.' },
    { name: 'Odd input', text: 'An odd n needs one more copy of n, so the answer is 2n.' },
    { name: 'Range', text: 'Only the parity of n matters, so the answer is n or 2n.' },
  ],
  patterns: [
    { name: 'Multiples in order', text: 'Multiples of n are tested from the smallest upward.' },
    { name: 'Parity test', text: 'A multiple is even when its remainder modulo two is zero.' },
    { name: 'Constant work', text: 'At most one extra step is needed.' },
  ],
};
