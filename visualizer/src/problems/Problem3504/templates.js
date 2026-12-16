// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a palindrome DP over the glued string, extending a palindrome from the center outward.

const SIMILAR = [
  { number: 5, title: 'Longest Palindromic Substring', relation: 'similar_to', pattern: 'expand from each center to find the longest palindrome' },
  { number: 516, title: 'Longest Palindromic Subsequence', relation: 'similar_to', pattern: 'interval DP for palindromes' },
];

const CODE = `def longest_palindrome_concat(s, t):
    best = 0
    # a palindrome may use a substring of s followed by a substring of t
    for i in range(len(s) + 1):
        for j in range(len(s) + 1):
            left = s[i:j]
            for a in range(len(t) + 1):
                for b in range(a, len(t) + 1):
                    cand = left + t[a:b]
                    if cand == cand[::-1]:
                        best = max(best, len(cand))
    return best
`;

export const template = {
  category: 'String',
  pattern: 'Palindrome check over glued parts',
  templateName: 'palindrome-glued-parts',
  title: 'Longest palindrome from two glued substrings',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Parts', text: 'Change how the two substrings are chosen when one is fixed to a prefix or suffix.' },
    { name: 'Center expansion', text: 'Expand from each center when only one string must be used.' },
    { name: 'Empty part', text: 'Keep the empty choice in range so one part may be empty.' },
  ],
  patterns: [
    { name: 'Center expansion', text: 'A palindrome grows outward from its center.' },
    { name: 'Check by reversal', text: 'A candidate is a palindrome when it equals its reverse.' },
  ],
};
