// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a set of XOR values built in two steps: pair XORs first, then XOR with each value.

const SIMILAR = [
  { number: 1310, title: 'XOR Queries of a Subarray', relation: 'similar_to', pattern: 'prefix XOR values' },
  { number: 421, title: 'Maximum XOR of Two Numbers in an Array', relation: 'similar_to', pattern: 'combine values with XOR and track the set' },
];

const CODE = `def unique_xor_triplets(nums):
    values = set(nums)
    pairs = {a ^ b for a in values for b in values}
    triplets = {p ^ c for p in pairs for c in values}
    return len(triplets)
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Set of pair XORs, then triple XORs',
  templateName: 'xor-set-two-step',
  title: 'Count distinct XOR triplets from a list',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Triplet size', text: 'Add another XOR step when more values are combined.' },
    { name: 'Repeats', text: 'Keep repeated values only once when the rule allows it.' },
    { name: 'Bit width', text: 'Limit the values to a bit width when the input is bounded.' },
  ],
  patterns: [
    { name: 'Set of results', text: 'Each step keeps the distinct results only.' },
    { name: 'Build in layers', text: 'Pair results are built first, then combined with each value.' },
  ],
};
