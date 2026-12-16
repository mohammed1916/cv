// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is per-position boolean reasoning: each position is a pair of bits with a fixed OR result.

const SIMILAR = [
  { number: 1318, title: 'Minimum Flips to Make a OR b Equal to c', relation: 'variation_of', pattern: 'compare the bits position by position' },
  { number: 1342, title: 'Number of Steps to Reduce a Number to Zero', relation: 'similar_to', pattern: 'bit-by-bit decision on a binary value' },
];

const CODE = `def make_strings_equal(s, target):
    if s == target:
        return True
    if "1" not in s or "1" not in target:
        return False                  # all zeros can never change
    return True                       # any string with a one can reach any target with a one
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Boolean reasoning on bits',
  templateName: 'bit-pair-reachability',
  title: 'Apply bitwise operations to make strings equal',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation set', text: 'Add or remove an operation and redo the reachability check for that pair.' },
    { name: 'Equal case', text: 'Equal strings are always reachable, so check that first.' },
  ],
  patterns: [
    { name: 'Check the invariant', text: 'Find what cannot change, such as all-zero strings, and rule those out first.' },
    { name: 'Position independence', text: 'Each operation works on one pair, so compare the sets of ones and zeros.' },
  ],
};
