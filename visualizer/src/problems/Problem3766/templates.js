// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template compares the two ends of a string and counts the mismatched pairs.

const SIMILAR = [
  { number: 680, title: 'Valid Palindrome II', relation: 'similar_to', pattern: 'two pointers from both ends, counting mismatches' },
  { number: 125, title: 'Valid Palindrome', relation: 'similar_to', pattern: 'compare mirrored positions from both ends' },
];

const CODE = `def min_operations_binary_palindrome(s):
    lo, hi = 0, len(s) - 1
    ops = 0
    while lo < hi:
        if s[lo] != s[hi]:            # each mismatched pair needs one flip
            ops += 1
        lo += 1
        hi -= 1
    return ops
`;

export const template = {
  category: 'Two Pointers',
  pattern: 'Mirror pair mismatch',
  templateName: 'mirror-pair-count',
  title: 'Minimum operations to make a binary palindrome',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation cost', text: 'If a flip costs more or the operation can change both ends, change the per-pair cost.' },
    { name: 'Allowed changes', text: 'If the operation can also change the length, handle the middle separately.' },
  ],
  patterns: [
    { name: 'Pair ends', text: 'A palindrome is decided by pairs of mirror positions.' },
    { name: 'Middle position', text: 'The centre character of an odd string never needs a pair partner.' },
  ],
};
