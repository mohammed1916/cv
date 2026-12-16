// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the DP over the last value: count sequences where the first array never falls and the second never rises.

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Count sequences by last value',
  templateName: 'last-value-count-dp',
  title: 'Count monotonic pairs',
  similarProblems: [
    { number: 1143, title: 'Longest Common Subsequence', relation: 'similar_to', pattern: 'state is a small value over positions' },
    { number: 509, title: 'Fibonacci Number', relation: 'similar_to', pattern: 'each state adds up the previous states' },
  ],
  code: `def count_monotonic_pairs(nums):
    MOD = 10**9 + 7
    top = max(nums)
    # dp[v] = ways to end with first value v
    dp = [1] * (top + 1)
    for i in range(1, len(nums)):
        prefix = [0] * (top + 1)
        for v in range(top + 1):
            prefix[v] = (prefix[v - 1] if v else 0) + dp[v]
        dp = [prefix[v] % MOD for v in range(top + 1)]
    return sum(dp) % MOD
`,
  commonChanges: [
    { name: 'Bounds', text: 'Change the value range; the prefix sum over the range stays the same.' },
    { name: 'Size', text: 'For a large range, replace the scan with a prefix array updated across positions.' },
  ],
  patterns: [
    { name: 'Prefix over states', text: 'A prefix sum over the last value turns each step into a single pass.' },
  ],
};
