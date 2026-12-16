// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a gcd table with sorted queries: count pairs whose gcd is at most each query value using a prefix count over values.

export const template = {
  category: 'Number Theory',
  pattern: 'Count pairs by gcd value',
  templateName: 'gcd-pair-count',
  title: 'Sorted GCD pair queries',
  similarProblems: [
    { number: 1979, title: 'Find Greatest Common Divisor of Array', relation: 'similar_to', pattern: 'gcd of values in an array' },
    { number: 2280, title: 'Minimum Lines to Represent a Line Chart', relation: 'similar_to', pattern: 'sorted values and a prefix count' },
  ],
  code: `from math import gcd
from collections import Counter

def gcd_pair_counts(nums):
    # count how many pairs have each gcd value, then build prefix counts
    freq = Counter()
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            freq[gcd(nums[i], nums[j])] += 1
    values = sorted(freq)
    prefix = []
    total = 0
    for g in values:
        total += freq[g]
        prefix.append((g, total))
    return prefix
`,
  commonChanges: [
    { name: 'Query type', text: 'Answer queries with a binary search over the prefix list.' },
  ],
  patterns: [
    { name: 'Prefix over sorted keys', text: 'Sort the keys and accumulate counts so each query is one lookup.' },
  ],
};
