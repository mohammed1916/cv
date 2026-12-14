// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def num_ways_to_form_target(words, target):\n    MOD = 10 ** 9 + 7\n    length = len(words[0])\n    m = len(target)\n    cnt = [[0] * 26 for _ in range(length)]\n    for word in words:\n        for k, ch in enumerate(word):\n            cnt[k][ord(ch) - 97] += 1\n    dp = [[0] * (length + 1) for _ in range(m + 1)]\n    for k in range(length + 1):\n        dp[0][k] = 1\n    for i in range(1, m + 1):\n        for k in range(1, length + 1):\n            use = dp[i - 1][k - 1] * cnt[k - 1][ord(target[i - 1]) - 97]\n            dp[i][k] = (dp[i][k - 1] + use) % MOD\n    return dp[m][length]\n";

export const template = {
  category: "String",
  pattern: "String + Math",
  templateName: "number-of-ways-to-form-a-target-string-given-a-dictionary",
  title: "Number of Ways to Form a Target String Given a Dictionary",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Characters are taken column by column from left to right, so a table of prefixes by columns counts every valid choice exactly once." }],
};
