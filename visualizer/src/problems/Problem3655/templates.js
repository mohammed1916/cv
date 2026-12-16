// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template applies each progression update in order; the modulus keeps every product small.

const SIMILAR = [
  { number: 136, title: 'Single Number', relation: 'similar_to', pattern: 'XOR all values to combine them' },
  { number: 2425, title: 'Bitwise XOR of All Pairings', relation: 'similar_to', pattern: 'XOR combines values across a structured set' },
];

const CODE = `def xor_after_multiplications(nums, queries, MOD=10**9 + 7):
    for l, r, k, v in queries:
        for idx in range(l, r + 1, k): # step through the progression
            nums[idx] = nums[idx] * v % MOD
    result = 0
    for x in nums:
        result ^= x
    return result
`;

export const template = {
  category: 'Simulation',
  pattern: 'Ordered range updates, then XOR',
  templateName: 'ordered-progression-updates',
  title: 'XOR after range multiplication queries II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Step size', text: 'Change the step when a query walks a different pattern of indices.' },
    { name: 'Large input', text: 'Group queries by step size when the number of updates is large.' },
  ],
  patterns: [
    { name: 'Keep the modulus', text: 'Reducing after each multiply keeps values within range.' },
    { name: 'XOR at the end', text: 'The final fold reads the array only once.' },
  ],
};
