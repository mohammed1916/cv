// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template compares each binary digit with its mirror; every mismatched pair needs both of its bits flipped.

const SIMILAR = [
  { number: 344, title: 'Reverse String', relation: 'similar_to', pattern: 'pair each position with its mirror from the two ends' },
  { number: 190, title: 'Reverse Bits', relation: 'similar_to', pattern: 'reversing a bit string compares mirror positions' },
];

const CODE = `def min_flips_to_reverse(s):
    n = len(s)
    flips = 0
    for i in range(n // 2):
        if s[i] != s[n - 1 - i]:         # a mismatched mirror pair
            flips += 2                   # both bits of the pair must change
    return flips
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Mirror pairs of bits',
  templateName: 'mirror-pair-mismatch',
  title: 'Minimum number of flips to reverse binary string',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Flip rule', text: 'Count one flip per pair when only one bit may change.' },
    { name: 'Middle bit', text: 'The middle bit of an odd string is never part of a pair.' },
  ],
  patterns: [
    { name: 'Compare mirrors', text: 'Each pair is compared once, from the two ends toward the middle.' },
    { name: 'Pair cost', text: 'A mismatched pair always costs the same number of flips.' },
  ],
};
