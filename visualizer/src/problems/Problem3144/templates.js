// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `def min_partitions(s):
    n = len(s)
    dp = [0] + [float("inf")] * n        # fewest parts for each prefix
    for end in range(1, n + 1):
        counts = {}
        best_ok = False
        for start in range(end - 1, -1, -1):
            ch = s[start]
            counts[ch] = counts.get(ch, 0) + 1
            if len(set(counts.values())) == 1:    # all letters in the segment appear equally often
                dp[end] = min(dp[end], dp[start] + 1)
    return dp[n]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Prefix DP with a segment test',
  templateName: 'prefix-dp-segment-test',
  title: 'Minimum substring partition of equal character frequency',
  similarProblems: [
    { number: 132, title: 'Palindrome Partitioning II', relation: 'similar_to', pattern: 'minimum pieces by prefix DP' },
    { number: 139, title: 'Word Break', relation: 'similar_to', pattern: 'dynamic programming over prefixes' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Different piece rule', text: 'Swap the balanced test for another piece rule.' },
    { name: 'Count ways', text: 'Count partitions instead of the minimum.' },
  ],
  patterns: [
    { name: 'Prefix table', text: 'best[i] is the fewest pieces for the first i letters.' },
    { name: 'Balanced piece', text: 'A piece is balanced when every letter in it appears the same number of times.' },
  ],
};
