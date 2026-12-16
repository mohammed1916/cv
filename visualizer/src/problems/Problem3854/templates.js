// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts the positions with the wrong parity and takes the cheaper of the two alternating targets.

const SIMILAR = [
  { number: 2108, title: 'Find First Palindromic String in the Array', relation: 'similar_to', pattern: 'check two target patterns and choose the one that fits' },
];

const CODE = `def min_ops_alternating_parity(nums):
    even_start = 0                     # ops if positions alternate even, odd, even...
    odd_start = 0
    for i, x in enumerate(nums):
        want_even = (i % 2 == 0)
        is_even = (x % 2 == 0)
        if want_even != is_even:
            even_start += 1
        else:
            odd_start += 1
    return min(even_start, odd_start)
`;

export const template = {
  category: 'Greedy',
  pattern: 'Two target patterns',
  templateName: 'two-parity-pattern',
  title: 'Minimum operations to make array parity alternating',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target', text: 'Change the target pattern to the parity order in the statement.' },
    { name: 'Operation', text: 'Count the cost of each operation the statement allows.' },
  ],
  patterns: [
    { name: 'Two patterns', text: 'An alternating target has only two phases, so count both.' },
    { name: 'Mismatch count', text: 'Each position that breaks the target costs one operation.' },
  ],
};
