// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts the values and compares the sum of the largest k with the sum of the smallest k.

const SIMILAR = [
  { number: 215, title: 'Kth Largest Element in an Array', relation: 'similar_to', pattern: 'order statistics picked from a sorted or selected list' },
  { number: 1913, title: 'Maximum Product Difference Between Two Pairs', relation: 'similar_to', pattern: 'compare the largest and smallest values of the array' },
];

const CODE = `def abs_diff_max_min_k(nums, k):
    nums = sorted(nums)
    largest = sum(nums[-k:])          # sum of the k largest values
    smallest = sum(nums[:k])          # sum of the k smallest values
    return abs(largest - smallest)
`;

export const template = {
  category: 'Sorting',
  pattern: 'Top k against bottom k',
  templateName: 'sorted-top-bottom-k',
  title: 'Absolute difference between maximum and minimum K elements',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Selection', text: 'Change which k values are compared, such as distinct values only.' },
    { name: 'Sign', text: 'Keep the absolute value or drop it when the statement asks for a signed difference.' },
  ],
  patterns: [
    { name: 'Sort once', text: 'Sorting puts the extremes at both ends.' },
    { name: 'Two sums', text: 'Two prefix and suffix sums give the answer without repeated scans.' },
  ],
};
