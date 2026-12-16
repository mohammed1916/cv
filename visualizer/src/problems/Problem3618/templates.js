// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is one pass that routes each value to one of two groups by its index, then compares the sums.

const SIMILAR = [
  { number: 2035, title: 'Partition Array Into Two Arrays to Minimize Sum Difference', relation: 'similar_to', pattern: 'split values into two groups and compare sums' },
  { number: 905, title: 'Sort Array By Parity', relation: 'similar_to', pattern: 'route each value to a side by a simple test' },
];

const CODE = `def split_by_prime_indices(nums):
    def is_prime(i):
        if i < 2:
            return False
        d = 2
        while d * d <= i:
            if i % d == 0:
                return False
            d += 1
        return True

    sum_a = sum_b = 0
    for i, v in enumerate(nums):
        if is_prime(i):
            sum_a += v                   # prime index joins group A
        else:
            sum_b += v                   # other indices join group B
    return abs(sum_a - sum_b)
`;

export const template = {
  category: 'Math',
  pattern: 'Route by index, compare group sums',
  templateName: 'index-routed-sums',
  title: 'Split array by prime indices',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Routing test', text: 'Replace is_prime with another index test; the two sums stay the same.' },
    { name: 'Output', text: 'Return the sum of the groups instead of the difference when that is asked for.' },
  ],
  patterns: [
    { name: 'Two running sums', text: 'Each value only needs its group total, so no lists are kept.' },
    { name: 'Test by index', text: 'The routing depends on the position, not the value.' },
  ],
};
