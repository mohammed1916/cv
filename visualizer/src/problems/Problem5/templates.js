// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the interval table over substrings: a window is a palindrome when its ends match and its inside is one.

const SIMILAR = [
  { number: 647, title: 'Palindromic Substrings', relation: 'variation_of', pattern: 'the same window table, but count the true cells instead of tracking the longest' },
  { number: 516, title: 'Longest Palindromic Subsequence', relation: 'similar_to', pattern: 'a table over index pairs where matching ends add two and a mismatch takes the best inner window' },
  { number: 131, title: 'Palindrome Partitioning', relation: 'similar_to', pattern: 'reuse the palindrome check for every window, then split the string at those windows' },
];

const CODE = `def longest_palindrome(s):
    n = len(s)
    start, max_length = 0, 1
    dp = [[False] * n for _ in range(n)]
    for i in range(n):                              # every single character is a palindrome
        dp[i][i] = True
    for length in range(2, n + 1):                  # window sizes, shortest first
        for i in range(n - length + 1):
            j = i + length - 1
            if s[i] == s[j] and (length <= 2 or dp[i + 1][j - 1]):
                dp[i][j] = True
                if length > max_length:
                    start, max_length = i, length
    return s[start:start + max_length]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Interval table over substrings',
  templateName: 'substring-palindrome-table',
  title: 'Longest palindromic substring',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Count instead of longest', text: 'Count the true cells of the table rather than tracking the best window.' },
    { name: 'Subsequence instead of substring', text: 'Allow gaps: matching ends add two to the inner best, and a mismatch takes the larger inner window.' },
    { name: 'Window check', text: 'Length 1 and 2 windows need no inside check; longer windows read the table one step inward.' },
  ],
  patterns: [
    { name: 'Shortest windows first', text: 'Each window reads only smaller windows inside it, so the table must fill by increasing length.' },
    { name: 'Track the best window', text: 'Keep the start and length of the longest true window; only a strictly longer one replaces it.' },
    { name: 'Ties keep the earlier window', text: 'A window of equal length does not replace the best, so the first one found is returned.' },
  ],
};
