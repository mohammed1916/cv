// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the DP over the last value with prefix sums, which keeps the count fast on large values.

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Prefix sums over last-value states',
  templateName: 'prefix-state-dp',
  title: 'Count monotonic pairs II',
  similarProblems: [
    { number: 3250, title: 'Count Monotonic Pairs I', relation: 'variation_of', pattern: 'same states, but the prefix update must be fast' },
    { number: 509, title: 'Fibonacci Number', relation: 'similar_to', pattern: 'each state adds up the previous states' },
  ],
  code: `def count_monotonic_pairs(nums):
    MOD = 10**9 + 7
    top = max(nums)
    dp = [1] * (top + 1)
    for i in range(1, len(nums)):
        # running prefix sums replace the inner loop over earlier values
        prefix = [0] * (top + 1)
        acc = 0
        for v in range(top + 1):
            acc = (acc + dp[v]) % MOD
            prefix[v] = acc
        dp = prefix
    return sum(dp) % MOD
`,
  commonChanges: [
    { name: 'Bounds', text: 'Change the value range; the prefix sum over the range stays the same.' },
    { name: 'Size', text: 'For a large range, the prefix pass is the part to keep linear.' },
  ],
  patterns: [
    { name: 'Prefix over states', text: 'A prefix sum over the last value turns each step into a single pass.' },
  ],
};
