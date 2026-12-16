// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the pair scan: check every pair that meets the strong condition, keep the best XOR.

const SIMILAR = [
  { number: 421, title: 'Maximum XOR of Two Numbers in an Array', relation: 'similar_to', pattern: 'best XOR over pairs of values' },
];

const CODE = `def maximum_strong_pair_xor(nums):
    best = 0
    n = len(nums)
    for i in range(n):
        for j in range(n):                   # ordered pairs may reuse one value
            x, y = nums[i], nums[j]
            if abs(x - y) <= min(x, y):      # strong pair condition
                best = max(best, x ^ y)
    return best
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Pair check with a condition',
  templateName: 'pair-scan-xor',
  title: 'Maximum strong pair XOR',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pair rule', text: 'Change the if-test to the new pair condition.' },
    { name: 'Distinct pairs', text: 'Start the inner loop at i + 1 when a value cannot pair with itself.' },
  ],
  patterns: [
    { name: 'Brute check', text: 'With small inputs, test every pair directly before optimising.' },
    { name: 'Best so far', text: 'Keep the best value while scanning pairs.' },
  ],
};
