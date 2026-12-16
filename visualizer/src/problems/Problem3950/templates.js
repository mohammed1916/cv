// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the bit-pattern count: scan the binary form and count adjacent positions that match a rule.

const SIMILAR = [
  { number: 191, title: 'Number of 1 Bits', relation: 'similar_to', pattern: 'scan the bits of a number' },
  { number: 762, title: 'Prime Number of Set Bits in Binary Representation', relation: 'similar_to', pattern: 'count set bits, then test a condition' },
];

const CODE = `def exactly_one_adjacent_pair(n):
    bits = bin(n)[2:]
    pairs = 0
    for i in range(len(bits) - 1):
        if bits[i] == "1" and bits[i + 1] == "1":
            pairs += 1
    return pairs
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Adjacent bit pairs',
  templateName: 'bit-pair-scan',
  title: 'Exactly one consecutive set-bits pair',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pair pattern', text: 'Change the adjacent pattern that counts as a match.' },
    { name: 'Exactly one', text: 'Compare the count with the required number of pairs.' },
    { name: 'Range', text: 'Loop over a range of numbers and count matches for each.' },
  ],
  patterns: [
    { name: 'Binary string', text: 'Converting to a bit string makes neighbours easy to compare.' },
    { name: 'Adjacent window', text: 'Look at two positions at a time.' },
    { name: 'Count, then test', text: 'Count the matches and compare the total with the target.' },
  ],
};
