// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the pair-difference count: each pair of positions must share one difference, so count the changes per candidate.

export const template = {
  category: 'Hashing',
  pattern: 'Count changes per candidate difference',
  templateName: 'candidate-difference-counts',
  title: 'Minimum array changes to make differences equal',
  similarProblems: [
    { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a hash map counts how often a required value appears' },
    { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'count prefix values seen so far with a map' },
  ],
  code: `def min_changes(nums, k):
    # every pair (i, i + half) must share one difference d
    half = len(nums) // 2
    best = {}
    for i in range(half):
        a, b = nums[i], nums[i + half]
        # keep the cheapest cost for each candidate difference
        for d in set([abs(a - b), a, b]):
            cost = 0 if abs(a - b) == d else 1
            best[d] = best.get(d, 0) + cost
    return min(best.values()) if best else 0
`,
  commonChanges: [
    { name: 'Pair shape', text: 'Change how positions pair up; the per-candidate cost table stays the same.' },
    { name: 'Allowed values', text: 'If values are bounded, only candidates inside the bound need to be tested.' },
  ],
  patterns: [
    { name: 'Candidate table', text: 'Accumulate cost for each candidate and take the minimum.' },
  ],
};
