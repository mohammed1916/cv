// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the rotation scan: try every rotation and count the changes needed to make it a palindrome.

const SIMILAR = [
  { number: 5, title: 'Longest Palindromic Substring', relation: 'similar_to', pattern: 'palindrome checks over substrings' },
  { number: 680, title: 'Valid Palindrome II', relation: 'similar_to', pattern: 'count the mismatches of a palindrome' },
];

const CODE = `def min_operations_rotated_palindrome(s):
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
  pattern: 'Rotation then palindrome check',
  templateName: 'rotation-palindrome-scan',
  title: 'Minimum operations to make a rotated palindrome',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation', text: 'Change the cost of a mismatch to the cost the task gives.' },
    { name: 'Rotation', text: 'Limit the rotations when the task allows fewer.' },
    { name: 'Output', text: 'Report the best rotation or the cost only.' },
  ],
  patterns: [
    { name: 'Try rotations', text: 'Each rotation gives one candidate string.' },
    { name: 'Mirror pairs', text: 'A palindrome matches each character with its mirror.' },
    { name: 'Best', text: 'Keep the smallest cost across rotations.' },
  ],
};
