// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is inclusion-exclusion over the multiples of 3, 5 and 7 up to n.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'set membership over a range' },
  { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'shares the same core scan or search' },
];

const CODE = `def sumOfMultiples(n):
    total = 0
    for x in range(1, n + 1):
        if x % 3 == 0 or x % 5 == 0 or x % 7 == 0:
            total += x
    return total
`;

export const template = {
  category: 'Math',
  pattern: 'Filter by divisors',
  templateName: 'multiples-filter-sum',
  title: 'Sum multiples',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Divisor set', text: 'Change the list of divisors; the same test applies to each.' },
    { name: 'Closed form', text: 'Use inclusion-exclusion with arithmetic series for large n.' },
  ],
  patterns: [
    { name: 'Any divisor counts', text: 'Each number is added at most once, whichever divisor matches.' },
    { name: 'Overlaps', text: 'Multiples of two divisors need inclusion-exclusion if the loop is replaced.' },
  ],
};
