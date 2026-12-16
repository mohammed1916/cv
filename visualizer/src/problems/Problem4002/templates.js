// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the stars-and-bars count: cut n into k positive parts, with a parity condition on the product.

const SIMILAR = [
  { number: 279, title: 'Perfect Squares', relation: 'similar_to', pattern: 'count ways to build a total from parts' },
  { number: 17, title: 'Letter Combinations of a Phone Number', relation: 'similar_to', pattern: 'count choices per position' },
];

const CODE = `from math import comb

def count_sequences(n, k):
    # k positive parts that sum to n: choose k - 1 cut points among n - 1 gaps
    if k > n:
        return 0
    return comb(n - 1, k - 1)
`;

export const template = {
  category: 'Combinatorics',
  pattern: 'Compositions into parts',
  templateName: 'composition-count',
  title: 'Count sequences of positive integers with even product',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Parts', text: 'Allow zero parts by shifting the total by the number of parts.' },
    { name: 'Product rule', text: 'Filter the compositions by the parity test on the product.' },
    { name: 'Modulus', text: 'Reduce the binomial coefficient modulo the required value.' },
  ],
  patterns: [
    { name: 'Stars and bars', text: 'Cutting n into k parts is a choice of k minus one cut points.' },
    { name: 'Gap count', text: 'There are n minus one gaps between units.' },
    { name: 'Special case', text: 'When k is greater than n the answer is zero.' },
  ],
};
