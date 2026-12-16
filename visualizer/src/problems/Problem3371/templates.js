// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sum-and-check: total the values, then find the one that is not a sum of the others.

export const template = {
  category: 'Arrays',
  pattern: 'Total minus candidates',
  templateName: 'total-minus-candidate',
  title: 'Identify the largest outlier in an array',
  similarProblems: [
    { number: 268, title: 'Missing Number', relation: 'similar_to', pattern: 'a sum identity reveals the odd value' },
    { number: 136, title: 'Single Number', relation: 'similar_to', pattern: 'one value stands out from the rest' },
  ],
  code: `from collections import Counter

def largest_outlier(nums):
    total = sum(nums)
    counts = Counter(nums)
    best = None
    for x in nums:
        # x is an outlier when the rest sum to x, so total - x - x is the sum of the others
        rest = total - x
        if rest - x in counts and (rest - x != x or counts[x] > 1):
            best = x if best is None else max(best, x)
    return best
`,
  commonChanges: [
    { name: 'Outlier rule', text: 'Change the equation tested for each value; the total stays the same.' },
  ],
  patterns: [
    { name: 'Total identity', text: 'Use the total to avoid checking every pair.' },
  ],
};
