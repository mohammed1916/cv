// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template builds binary palindromes from their first half, so each length is a sorted list searched by binary search.

const SIMILAR = [
  { number: 866, title: 'Prime Palindrome', relation: 'similar_to', pattern: 'build palindromes from their first half' },
  { number: 2217, title: 'Find Palindrome With Fixed Length', relation: 'similar_to', pattern: 'a palindrome is set by its first half' },
];

const CODE = `from bisect import bisect_right

def count_binary_palindromes(limit):
    total = 0
    for length in range(1, limit.bit_length() + 1):
        half = (length + 1) // 2
        palins = []
        for first in range(1 << (half - 1), 1 << half):
            s = bin(first)[2:]
            full = s + (s[::-1][1:] if length % 2 else s[::-1])
            palins.append(int(full, 2))
        palins.sort()
        total += bisect_right(palins, limit)  # count those not above limit
    return total
`;

export const template = {
  category: 'Math',
  pattern: 'Palindromes from the first half',
  templateName: 'half-palindrome-count',
  title: 'Count binary palindromic numbers',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Base', text: 'Change the base when the palindrome is taken in a different radix.' },
    { name: 'Range', text: 'Count between two bounds by subtracting prefix counts.' },
  ],
  patterns: [
    { name: 'Half decides all', text: 'A palindrome is fixed by its first half, so the search only builds halves.' },
    { name: 'Count by search', text: 'Sorted palindromes of one length are counted with one binary search.' },
  ],
};
