// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a factor score scan: for each removal, compute the product and the gcd of the rest, then take the best.

export const template = {
  category: 'Math',
  pattern: 'Score each removal with prefix and suffix data',
  templateName: 'factor-score-scan',
  title: 'Find the maximum factor score of array',
  similarProblems: [
    { number: 1819, title: 'Number of Different Subsequences GCDs', relation: 'similar_to', pattern: 'gcd over subsets' },
    { number: 1979, title: 'Find Greatest Common Divisor of Array', relation: 'similar_to', pattern: 'gcd of values in an array' },
  ],
  code: `from math import gcd, lcm
from functools import reduce

def max_factor_score(nums):
    def score(values):
        if not values:
            return 0
        g = reduce(gcd, values)
        l = reduce(lcm, values)
        return g * l
    best = score(nums)
    for i in range(len(nums)):
        best = max(best, score(nums[:i] + nums[i + 1:]))
    return best
`,
  commonChanges: [
    { name: 'Score', text: 'Change the score formula; the leave-one-out scan stays the same.' },
  ],
  patterns: [
    { name: 'Leave one out', text: 'Score the array with each element removed in turn.' },
  ],
};
