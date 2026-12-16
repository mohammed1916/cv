// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the rotation-palindrome scan with mirror pairs: count the mismatched mirror pairs for each rotation.

const SIMILAR = [
  { number: 5, title: 'Longest Palindromic Substring', relation: 'similar_to', pattern: 'palindrome checks over substrings' },
  { number: 680, title: 'Valid Palindrome II', relation: 'similar_to', pattern: 'count the mismatches of a palindrome' },
];

const CODE = `def min_rotation_palindrome_ops(s):
    n = len(s)
    best = None
    for shift in range(n):
        t = s[shift:] + s[:shift]
        ops = sum(1 for i in range(n // 2) if t[i] != t[n - 1 - i])
        best = ops if best is None else min(best, ops)
    return best
`;

export const template = {
  category: 'Strings',
  pattern: 'Rotation then mirror pairs',
  templateName: 'rotation-mirror-scan',
  title: 'Minimum operations to make a rotated palindrome II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation', text: 'Change the cost of one mismatch to the cost the task gives.' },
    { name: 'Rotation set', text: 'Limit the rotations when fewer are allowed.' },
    { name: 'Output', text: 'Report the best cost or the rotation that gives it.' },
  ],
  patterns: [
    { name: 'Try rotations', text: 'Each rotation gives one candidate string.' },
    { name: 'Mirror pairs', text: 'A palindrome pairs each character with its mirror.' },
    { name: 'Best', text: 'Keep the smallest cost over all rotations.' },
  ],
};
