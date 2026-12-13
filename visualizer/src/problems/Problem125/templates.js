// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the two-pointer inward scan: keep one pointer at each end of the cleaned text, skip characters that do not count, and compare mirrored pairs until the pointers meet.

const SIMILAR = [
  { number: 680, title: 'Valid Palindrome II', relation: 'variation_of', pattern: 'the same inward scan, but one mismatch is allowed once' },
  { number: 5, title: 'Longest Palindromic Substring', relation: 'similar_to', pattern: 'palindromes grow outward from a center rather than inward from the ends' },
  { number: 344, title: 'Reverse String', relation: 'similar_to', pattern: 'two pointers swap mirrored positions from both ends' },
];

const CODE = `def is_palindrome(s):
    left = 0
    right = len(s) - 1
    while left < right:
        if not s[left].isalnum():
            left += 1
        elif not s[right].isalnum():
            right -= 1
        elif s[left].lower() != s[right].lower():
            return False
        else:
            left += 1
            right -= 1
    return True
`;

export const template = {
  category: 'Two Pointers',
  pattern: 'Inward scan with skipped characters',
  templateName: 'inward-two-pointer-scan',
  title: 'Valid palindrome',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Skip rule', text: 'Change which characters count (letters only, digits only, or a custom set) by changing the test that moves a pointer past a character.' },
    { name: 'Mismatch budget', text: 'Allow one mismatch by branching once into a second scan that skips either end, and return True if either branch succeeds.' },
    { name: 'Return value', text: 'Return the mismatch position or the number of matched pairs instead of a boolean; the pointer movement stays the same.' },
  ],
  patterns: [
    { name: 'Mirror pairs', text: 'Position i on the left is compared with position n - 1 - i on the right, so each step checks one mirrored pair.' },
    { name: 'Skip before comparing', text: 'Pointers first advance past characters that do not count, so the comparison only sees meaningful characters.' },
    { name: 'Stop at the first mismatch', text: 'A single mismatched pair decides the answer, so the scan returns immediately and never needs to look further.' },
  ],
};
