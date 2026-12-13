// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the lowest-set-bit loop: n AND (n - 1) clears the lowest 1 bit, and the loop counts how many clears it takes to reach zero.

const SIMILAR = [
  { number: 338, title: 'Counting Bits', relation: 'variation_of', pattern: 'the same bit counts, but reported for every number from 0 to n' },
  { number: 231, title: 'Power of Two', relation: 'similar_to', pattern: 'after clearing the lowest bit, a power of two has nothing left' },
  { number: 190, title: 'Reverse Bits', relation: 'similar_to', pattern: 'inspect the 32 bit positions of an unsigned value one at a time' },
];

const CODE = `def hamming_weight(n):
    count = 0
    while n:
        n &= n - 1
        count += 1
    return count
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Clear the lowest set bit until zero',
  templateName: 'clear-lowest-set-bit-loop',
  title: 'Number of 1 bits',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Bit width', text: 'Keep the input within the stated number of bits; the loop only needs the value, so the width matters only for how the input is read.' },
    { name: 'Counted target', text: 'Count zeros instead of ones by counting set bits of the complement, or by counting clears of the inverted value.' },
    { name: 'Per-value counts', text: 'Run the same clear loop for each number in a range, or reuse earlier counts when the question asks about every value up to n.' },
  ],
  patterns: [
    { name: 'Clear, do not test', text: 'n AND (n - 1) removes the lowest set bit in one step, so the loop runs once per set bit instead of once per bit position.' },
    { name: 'Stop at zero', text: 'The loop ends when no set bit remains, so its length equals the number of ones in the input.' },
    { name: 'Count the operations', text: 'Each pass adds exactly one to the count, which turns the clearing steps into the answer.' },
  ],
};
