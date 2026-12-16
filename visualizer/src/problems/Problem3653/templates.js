// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template applies each range query in order, then XORs the final values.

const SIMILAR = [
  { number: 136, title: 'Single Number', relation: 'similar_to', pattern: 'XOR all values to combine them' },
  { number: 1310, title: 'XOR Queries of a Subarray', relation: 'similar_to', pattern: 'XOR over ranges given by queries' },
];

const CODE = `def xor_after_range_multiplications(nums, queries, MOD=10**9 + 7):
    for l, r, k, v in queries:
        for idx in range(l, r + 1, k):   # the arithmetic progression of indices
            nums[idx] = nums[idx] * v % MOD
    answer = 0
    for x in nums:
        answer ^= x
    return answer
`;

export const template = {
  category: 'Simulation',
  pattern: 'Apply queries in order, then fold with XOR',
  templateName: 'apply-queries-then-xor',
  title: 'XOR after range multiplication queries',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Modulus', text: 'Change the modulus when the problem names a different prime.' },
    { name: 'Query size', text: 'Switch to a faster update when the number of queries is large.' },
  ],
  patterns: [
    { name: 'Apply in order', text: 'Each query changes the array before the next one reads it.' },
    { name: 'Fold once', text: 'XOR is applied once at the end, after all updates.' },
  ],
};
