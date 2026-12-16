// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Column-by-column counting table.
const CODE = "def num_ways_to_form_target(words, target):\n    MOD = 10 ** 9 + 7\n    length = len(words[0])\n    m = len(target)\n    cnt = [[0] * 26 for _ in range(length)]\n    for word in words:\n        for k, ch in enumerate(word):\n            cnt[k][ord(ch) - 97] += 1\n    dp = [[0] * (length + 1) for _ in range(m + 1)]\n    for k in range(length + 1):\n        dp[0][k] = 1\n    for i in range(1, m + 1):\n        for k in range(1, length + 1):\n            use = dp[i - 1][k - 1] * cnt[k - 1][ord(target[i - 1]) - 97]\n            dp[i][k] = (dp[i][k - 1] + use) % MOD\n    return dp[m][length]\n";

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Column-by-column counting table',
  templateName: 'number-of-ways-to-form-a-target-string-given-a-dictionary',
  title: 'Number of Ways to Form a Target String Given a Dictionary',
  similarProblems: [
    { number: 115, title: 'Distinct Subsequences', relation: 'similar_to', pattern: 'count ways to pick characters in order' },
    { number: 940, title: 'Distinct Subsequences II', relation: 'general_pattern', pattern: 'counting table over a string' },
    { number: 1143, title: 'Longest Common Subsequence', relation: 'general_pattern', pattern: 'table over two prefixes' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Reuse columns', text: 'If a column may be used more than once, the transition no longer moves to the next column.' },
    { name: 'Space', text: 'Use one row and update it from right to left.' },
    { name: 'Modulus', text: 'Take the sum modulo the prime at every step.' },
  ],
  patterns: [
    { name: 'Count letters per column', text: 'cnt[k][c] says how many words have letter c in column k.' },
    { name: 'Skip or use a column', text: 'Either skip the column or use it for the next target letter.' },
    { name: 'Counts multiply', text: 'Multiply by the letter count for the chosen column.' },
  ],
};
