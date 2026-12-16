// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses prefix XOR values and the first index where each prefix value appeared.

const SIMILAR = [
  { number: 525, title: 'Contiguous Array', relation: 'variation_of', pattern: 'prefix balance with the first index of each balance value' },
  { number: 1442, title: 'Count Triplets That Can Form Two Arrays of Equal XOR', relation: 'similar_to', pattern: 'prefix XOR so that equal prefixes mean a zero-XOR range' },
];

const CODE = `def max_balanced_xor_length(nums):
    first = {0: -1}                   # prefix XOR value -> first index seen
    prefix = 0
    best = 0
    for i, x in enumerate(nums):
        prefix ^= x
        if prefix in first:
            best = max(best, i - first[prefix])
        else:
            first[prefix] = i
    return best
`;

export const template = {
  category: 'Prefix Hashing',
  pattern: 'First occurrence of a prefix value',
  templateName: 'prefix-xor-first-index',
  title: 'Maximum balanced XOR subarray length',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Balance rule', text: 'Replace the XOR update with the rule that defines a balanced subarray.' },
    { name: 'Store rule', text: 'Keep the first index only, because a later index gives a shorter length.' },
  ],
  patterns: [
    { name: 'Equal prefixes', text: 'Two equal prefix values mean the subarray between them has XOR zero.' },
    { name: 'First index', text: 'The earliest index gives the longest subarray for each prefix value.' },
  ],
};
