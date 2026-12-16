// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template squares the values, sorts them, and alternates signs so the largest squares carry the positive places.

const SIMILAR = [
  { number: 977, title: 'Squares of a Sorted Array', relation: 'similar_to', pattern: 'squares ordered after a sort of absolute values' },
  { number: 905, title: 'Sort Array By Parity', relation: 'similar_to', pattern: 'reorder values by a simple rule' },
];

const CODE = `def max_alternating_sum_of_squares(nums):
    squares = sorted(x * x for x in nums)
    total = 0
    for i, s in enumerate(reversed(squares)):   # largest squares first
        total += s if i % 2 == 0 else -s
    return total
`;

export const template = {
  category: 'Sorting',
  pattern: 'Sort, then alternate by rank',
  templateName: 'sorted-alternating-sum',
  title: 'Maximum alternating sum of squares',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Sign pattern', text: 'Change the alternation when the signs follow another rule.' },
    { name: 'Function', text: 'Replace the square with another function of each value.' },
  ],
  patterns: [
    { name: 'Rank decides sign', text: 'After sorting, the position in the order fixes each square sign.' },
    { name: 'Largest first', text: 'The biggest values take the positive places.' },
  ],
};
