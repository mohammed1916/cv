// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template checks every pair and keeps the best product among pairs whose bitwise AND is zero.

const SIMILAR = [
  { number: 318, title: 'Maximum Product of Word Lengths', relation: 'variation_of', pattern: 'best product over pairs with no shared bit' },
  { number: 421, title: 'Maximum XOR of Two Numbers in an Array', relation: 'similar_to', pattern: 'pairwise bit checks over an array' },
];

const CODE = `def max_product_no_common_bits(nums):
    best = 0
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            if nums[i] & nums[j] == 0:   # no bit is set in both
                best = max(best, nums[i] * nums[j])
    return best
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Pair check with a bitwise test',
  templateName: 'disjoint-bits-pairs',
  title: 'Maximum product of two integers with no common bits',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pair test', text: 'Replace the AND test when the pair must share exactly one bit.' },
    { name: 'Large input', text: 'Group values by their bit masks to avoid the full pair loop.' },
  ],
  patterns: [
    { name: 'Zero AND test', text: 'A zero AND means the two values share no set bit.' },
    { name: 'Check all pairs', text: 'Each unordered pair is tested once, and the best product is kept.' },
  ],
};
