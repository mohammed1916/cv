// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a bit-pattern count: the distinct XOR values fill every value below a power of two.

const SIMILAR = [
  { number: 268, title: 'Missing Number', relation: 'similar_to', pattern: 'XOR and bit facts about a range of integers' },
  { number: 136, title: 'Single Number', relation: 'similar_to', pattern: 'XOR of values in a range' },
];

const CODE = `def unique_xor_triplets(n):
    # the top bit of n decides how many values are reachable
    if n == 1:
        return 1
    top = 1 << (n.bit_length())
    return top
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Highest bit gives the count',
  templateName: 'highest-bit-count',
  title: 'Count distinct XOR triplets of a permutation',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Range', text: 'Change the bit rule when the values are not 1 to n.' },
    { name: 'Triplet size', text: 'Change the count rule when more values are combined.' },
    { name: 'Check', text: 'Verify the formula on small n by listing the values.' },
  ],
  patterns: [
    { name: 'Highest bit', text: 'The highest set bit caps every XOR value.' },
    { name: 'Closed form', text: 'The answer is a formula in the bit length, so no search is needed.' },
  ],
};
