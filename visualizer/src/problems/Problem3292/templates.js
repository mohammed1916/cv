// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the trie-based greedy cover, with a DP over target positions for the large case.

export const template = {
  category: 'Greedy',
  pattern: 'Trie cover with dynamic programming',
  templateName: 'trie-cover-dp',
  title: 'Minimum number of valid strings to form target II',
  similarProblems: [
    { number: 139, title: 'Word Break', relation: 'similar_to', pattern: 'a DP over positions that asks if a prefix can be formed' },
    { number: 322, title: 'Coin Change', relation: 'similar_to', pattern: 'minimum pieces with a DP over totals' },
  ],
  code: `def min_pieces(prefixes_of_words, target):
    INF = float("inf")
    n = len(target)
    # dp[i] = fewest pieces that build the first i characters
    dp = [0] + [INF] * n
    for i in range(n):
        if dp[i] == INF:
            continue
        for length in prefixes_of_words(target, i):
            dp[i + length] = min(dp[i + length], dp[i] + 1)
    return dp[n] if dp[n] < INF else -1
`,
  commonChanges: [
    { name: 'Lookup', text: 'The helper that returns valid prefix lengths can use a trie or a hash of prefixes.' },
  ],
  patterns: [
    { name: 'Positional DP', text: 'Each position stores the fewest pieces needed to reach it.' },
  ],
};
