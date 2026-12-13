// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the reverse-half method: rebuild the right half of the digits in reverse and compare it with the left half.

const SIMILAR = [
  { number: 7, title: 'Reverse Integer', relation: 'similar_to', pattern: 'peel digits off with mod 10 and div 10, building a reversed number one digit at a time' },
  { number: 125, title: 'Valid Palindrome', relation: 'similar_to', pattern: 'compare characters from both ends moving inward, the same palindrome test on a different input' },
  { number: 234, title: 'Palindrome Linked List', relation: 'similar_to', pattern: 'reverse the second half of a sequence, then compare it with the first half' },
];

const CODE = `def is_palindrome(x):
    if x < 0:
        return False
    if x != 0 and x % 10 == 0:
        return False
    rev = 0
    while x > rev:
        rev = rev * 10 + x % 10
        x //= 10
    return x == rev or x == rev // 10
`;

export const template = {
  category: 'Math',
  pattern: 'Reverse half of the digits',
  templateName: 'reverse-half-digits',
  title: 'Palindrome number without string conversion',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Sign', text: 'A negative number has a minus sign with no partner at the end, so it is rejected before any digit work.' },
    { name: 'Trailing zero', text: 'A non-zero number ending in 0 would need a leading 0 in its reverse, so it is rejected up front.' },
    { name: 'Odd length', text: 'Once the reversed half has caught up, the middle digit sits in rev, so dropping it with div 10 makes the comparison work.' },
  ],
  patterns: [
    { name: 'Half is enough', text: 'Reversing only the right half avoids overflow, because the reversed number never grows past the original.' },
    { name: 'Stop condition', text: 'Keep moving digits while x is larger than rev. That is the point where the halves meet.' },
    { name: 'Two length checks', text: 'Even length compares x with rev directly. Odd length compares x with rev div 10, which drops the middle digit.' },
  ],
};
