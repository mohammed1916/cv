// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the interval table on a joined string: longest palindrome that uses characters from both words.

const SIMILAR = [
  { number: 516, title: 'Longest Palindromic Subsequence', relation: 'variation_of', pattern: 'interval table over a string, matching outer ends and shrinking inward' },
  { number: 1312, title: 'Minimum Insertion Steps to Make a String Palindrome', relation: 'similar_to', pattern: 'the same interval table, read as insertions instead of length' },
];

const CODE = `def max_palindrome(word1, word2):
    s = word1 + word2
    n = len(word1)
    total = len(s)
    dp = [[0] * total for _ in range(total)]
    for i in range(total - 1, -1, -1):
        dp[i][i] = 1
        for j in range(i + 1, total):
            if s[i] == s[j]:
                dp[i][j] = (dp[i + 1][j - 1] if i + 1 <= j - 1 else 0) + 2
            else:
                dp[i][j] = max(dp[i + 1][j], dp[i][j - 1])
    best = 0
    for i in range(n):                # left end in word1
        for j in range(n, total):     # right end in word2
            if s[i] == s[j]:
                best = max(best, dp[i + 1][j - 1] + 2 if i + 1 <= j - 1 else 2)
    return best
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Interval table with a cut point',
  templateName: 'interval-palindrome-cut',
  title: 'Longest palindrome that takes letters from two words',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Source constraint', text: 'Require the two ends to come from different parts by only reading pairs that cross the cut.' },
    { name: 'Length or count', text: 'Return the length, or the number of insertions needed, from the same table.' },
    { name: 'Scale', text: 'Small joined lengths allow the full table; longer inputs need a bounded window.' },
  ],
  patterns: [
    { name: 'Outer ends match', text: 'A palindrome grows when its two outer characters match and the inside is a palindrome.' },
    { name: 'Fill by length', text: 'Intervals are filled from the inside out, so each uses shorter ones already computed.' },
    { name: 'Cross pairs', text: 'Only pairs with one end in each word can use both sources, so the answer scans those pairs.' },
  ],
};
