// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a pair check: the first and last picks must leave enough room, then the best product of such a pair.

const SIMILAR = [
  { number: 1458, title: 'Max Dot Product of Two Subsequences', relation: 'similar_to', pattern: 'a choice of indices with a gap rule' },
  { number: 152, title: 'Maximum Product Subarray', relation: 'similar_to', pattern: 'track the best product for the chosen range' },
];

const CODE = `def max_first_last_product(nums, m):
    best = float("-inf")
    n = len(nums)
    for i in range(n):
        for j in range(i + m - 1, n):
            # the subsequence needs room for m - 2 picks between the first and last
            best = max(best, nums[i] * nums[j])
    return best
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Index pairs with a gap rule',
  templateName: 'gap-pair-product',
  title: 'Largest product of first and last picks with room between',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Gap', text: 'Change the minimum index gap when the length rule differs.' },
    { name: 'Product', text: 'Change the combine step to a sum or other function when needed.' },
    { name: 'Speed', text: 'Use prefix extremes when the input is large.' },
  ],
  patterns: [
    { name: 'Index gap', text: 'The first and last picks must be far enough apart to fit the rest.' },
    { name: 'Best pair', text: 'The answer is the best pair among the allowed index pairs.' },
  ],
};
