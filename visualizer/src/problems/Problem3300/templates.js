// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a map-and-minimum: replace each number with its digit sum, then take the smallest value.

export const template = {
  category: 'Math',
  pattern: 'Transform each value then take the minimum',
  templateName: 'digit-sum-minimum',
  title: 'Minimum element after replacement with digit sum',
  similarProblems: [
    { number: 2544, title: 'Alternating Digit Sum', relation: 'similar_to', pattern: 'work with the digits of each number' },
    { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'one pass over values' },
  ],
  code: `def min_after_digit_sum(nums):
    def digit_sum(x):
        return sum(int(d) for d in str(x))
    return min(digit_sum(x) for x in nums)
`,
  commonChanges: [
    { name: 'Transform', text: 'Replace digit sum with another per-value map; the minimum stays the same.' },
  ],
  patterns: [
    { name: 'Map then reduce', text: 'Transform each element once, then reduce with min.' },
  ],
};
