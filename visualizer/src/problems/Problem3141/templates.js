// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// For each number, find the partner in the array whose m-bit form differs in the most positions, by XOR-ing pairs and counting set bits.

const SIMILAR = [
  { number: 461, title: 'Hamming Distance', relation: 'similar_to', pattern: 'count differing bits with XOR' },
  { number: 477, title: 'Total Hamming Distance', relation: 'similar_to', pattern: 'count differing bits per position' },
  { number: 421, title: 'Maximum XOR of Two Numbers in an Array', relation: 'similar_to', pattern: 'XOR over pairs' },
];

const CODE = `answer = []
for x in nums:
    best = max(popcount(x ^ y) for y in nums)   # Hamming distance is the count of set bits in XOR
    answer.append(best)
return answer
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'XOR pairs and bit counts',
  templateName: 'xor-popcount-pairs',
  title: 'Maximum Hamming Distances',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Bit width', text: 'Use the number of bits m from the rule.' },
    { name: 'Self pair', text: 'Comparing a value with itself gives zero.' },
    { name: 'Small arrays', text: 'A double scan is fine for small input.' },
  ],
  patterns: [
    { name: 'XOR marks differences', text: 'Each set bit in XOR is one differing position.' },
    { name: 'Count bits', text: 'Popcount measures the distance.' },
    { name: 'Best partner', text: 'Each value keeps its farthest partner.' },
  ],
};
