// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Find the best swap gain as a maximum subarray of differences, in each direction, and add it to the base sum.

const SIMILAR = [
  { number: 53, title: 'Maximum Subarray', relation: 'variation_of', pattern: 'Kadane scan for the best run' },
  { number: 918, title: 'Maximum Sum Circular Subarray', relation: 'similar_to', pattern: 'best subarray with wrap-around' },
  { number: 152, title: 'Maximum Product Subarray', relation: 'similar_to', pattern: 'track the best run as you scan' },
];

const CODE = `def best_gain(a, b):                  # best subarray of b - a, or 0
    cur = best = 0
    for x, y in zip(a, b):
        cur = max(0, cur + (y - x))
        best = max(best, cur)
    return best

return max(sum1 + best_gain(nums1, nums2), sum2 + best_gain(nums2, nums1))
`;

export const template = {
  category: 'Array',
  pattern: 'Best subarray of differences, both directions',
  templateName: 'best-splice-kadane',
  title: 'Maximum Score Of Spliced Array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Direction', text: 'Swap the two arrays to splice the other way.' },
    { name: 'Empty gain', text: 'A zero gain means keep the original sums.' },
    { name: 'Length limit', text: 'Keep the arrays the same length.' },
  ],
  patterns: [
    { name: 'Difference array', text: 'Swapping a range adds the difference over that range.' },
    { name: 'Kadane scan', text: 'The best contiguous gain is found in one pass.' },
    { name: 'Two directions', text: 'Check each direction and keep the larger total.' },
  ],
};
