// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Alice wins exactly when the total number of flowers is odd, so count pairs with one odd and one even field.

const SIMILAR = [
  { number: 1025, title: 'Divisor Game', relation: 'similar_to', pattern: 'a parity rule decides the winner' },
  { number: 292, title: 'Nim Game', relation: 'similar_to', pattern: 'a win rule from a count' },
  { number: 1823, title: 'Find the Winner of the Circular Game', relation: 'similar_to', pattern: 'a rule over counts' },
];

const CODE = `def count_pairs(n, m):
    odd_n = (n + 1) // 2
    even_n = n // 2
    odd_m = (m + 1) // 2
    even_m = m // 2
    return odd_n * even_m + even_n * odd_m
`;

export const template = {
  category: 'Math',
  pattern: 'Count pairs with an odd total',
  templateName: 'odd-pairs-count',
  title: 'Alice and Bob Playing Flower Game',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Range', text: 'The two sides are counted separately.' },
    { name: 'Parity', text: 'Alice wins when the total is odd.' },
    { name: 'Large values', text: 'Counting avoids listing the pairs.' },
  ],
  patterns: [
    { name: 'Parity win', text: 'A total of odd size decides the game.' },
    { name: 'Counting pairs', text: 'Pairs with one odd and one even field work.' },
    { name: 'Closed form', text: 'Arithmetic replaces a double loop.' },
  ],
};
