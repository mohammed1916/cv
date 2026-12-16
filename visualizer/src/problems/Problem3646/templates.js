// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template scans upward from the start value and returns the first number that passes a digit-based test.

const SIMILAR = [
  { number: 9, title: 'Palindrome Number', relation: 'similar_to', pattern: 'a number that reads the same from both ends' },
  { number: 564, title: 'Find the Closest Palindrome', relation: 'similar_to', pattern: 'build palindromes from the digits of a number' },
];

const CODE = `from collections import Counter

def is_special(x):
    s = str(x)
    if s != s[::-1]:                     # must read the same both ways
        return False
    counts = Counter(s)
    return all(counts[str(d)] == d for d in set(map(int, s)))

def next_special_palindrome(n):
    x = n + 1
    while not is_special(x):             # scan upward until one qualifies
        x += 1
    return x
`;

export const template = {
  category: 'Math',
  pattern: 'Scan upward with a digit test',
  templateName: 'upward-scan-digit-test',
  title: 'Next special palindrome number',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Digit rule', text: 'Change the count test to match the new digit requirement.' },
    { name: 'Faster search', text: 'Generate palindromes by length instead of scanning when the gap is large.' },
  ],
  patterns: [
    { name: 'Check then accept', text: 'The first value that passes all tests is the answer, so the scan stops there.' },
    { name: 'Two-part test', text: 'A palindrome check comes first, then the digit count check.' },
  ],
};
