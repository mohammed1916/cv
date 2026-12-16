// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a prefix-sum table by remainder: for each length divisible by k, keep the best prefix at each remainder.

export const template = {
  category: 'Prefix Sums',
  pattern: 'Best prefix per remainder',
  templateName: 'prefix-remainder-best',
  title: 'Maximum subarray sum with length divisible by K',
  similarProblems: [
    { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'best running sum' },
    { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'prefix sums stored in a map' },
  ],
  code: `def max_sum_divisible(nums, k):
    NEG = float("-inf")
    # best[r] = smallest prefix sum seen at an index with remainder r
    best = [NEG] * k
    best_index = [0] * k
    best[0] = 0
    prefix = 0
    result = NEG
    for i, x in enumerate(nums, start=1):
        prefix += x
        r = i % k
        if best[r] != NEG:
            result = max(result, prefix - best[r])
        if prefix < best[r] or best[r] == NEG:
            best[r] = prefix
    return result
`,
  commonChanges: [
    { name: 'Length rule', text: 'Change the remainder key to match another length rule.' },
  ],
  patterns: [
    { name: 'Remainder key', text: 'Prefixes with equal remainders give subarrays of the right length.' },
  ],
};
