// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the fixed-width bit-scan method: read the lowest bit, place it into the answer, then shift the input.

const SIMILAR = [
  { number: 191, title: 'Number of 1 Bits', relation: 'variation_of', pattern: 'scan the 32 bits one at a time with the same low-bit read and shift' },
  { number: 7, title: 'Reverse Integer', relation: 'similar_to', pattern: 'peel digits off one end and rebuild the answer at the other end' },
  { number: 338, title: 'Counting Bits', relation: 'similar_to', pattern: 'reuse bit facts from the shifted value to answer every query' },
];

const CODE = `def reverse_bits(n):
    result = 0
    for _ in range(32):
        result = (result << 1) | (n & 1)
        n >>= 1
    return result
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Fixed-width bit scan and rebuild',
  templateName: 'bit-scan-rebuild',
  title: 'Reverse bits',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Width', text: 'Change the loop count to match the bit width of the input; the same read, place and shift steps work for any fixed width.' },
    { name: 'Counted bits', text: 'Replace the placement step with a counter increment to count set bits, and the scan stays the same.' },
    { name: 'Bit order', text: 'Reading from the high end instead (shift left on n, place at the low end of the result) mirrors the answer and changes which bit is moved first.' },
  ],
  patterns: [
    { name: 'Read the low end first', text: 'Each step takes the lowest bit of the input, so the loop visits every bit exactly once from least to most significant.' },
    { name: 'Shift the answer before placing', text: 'Shifting the result left before OR-ing a bit in makes room on its right end, so earlier bits move further left.' },
    { name: 'Fixed iteration count', text: 'The loop runs for the full width rather than until the input is zero, so leading zeros are placed correctly in the result.' },
  ],
};
