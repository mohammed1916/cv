// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the gcd reduction: the smallest value that survives the operations is the gcd, and its count decides the answer.

const SIMILAR = [
  { number: 1979, title: 'Find Greatest Common Divisor of Array', relation: 'similar_to', pattern: 'fold gcd across values' },
];

const CODE = `from math import gcd
from functools import reduce

def minimum_length(nums):
    g = reduce(gcd, nums)                 # the gcd is the smallest value that can remain
    if any(v % g for v in nums):
        return 1
    count = sum(1 for v in nums if v == g)
    return (count + 1) // 2
`;

export const template = {
  category: 'Number Theory',
  pattern: 'Gcd reduction and parity of counts',
  templateName: 'gcd-min-remaining',
  title: 'Minimize length of array using operations',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation', text: 'Change the final count formula when the operation removes a different number of items.' },
    { name: 'Modulo rule', text: 'Change the divisibility test to match the operation.' },
  ],
  patterns: [
    { name: 'Fold gcd', text: 'The gcd of the array is the smallest reachable value.' },
    { name: 'Count of the minimum', text: 'The answer depends on how many values already equal the gcd.' },
  ],
};
