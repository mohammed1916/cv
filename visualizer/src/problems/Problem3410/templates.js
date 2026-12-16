// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a removal-aware Kadane scan: try removing each value, then keep the best subarray sum found.

export const template = {
  category: 'Arrays',
  pattern: 'Best subarray after one removal',
  templateName: 'kadane-remove-value',
  title: 'Maximize subarray sum after removing all occurrences of one element',
  similarProblems: [
    { number: 53, title: 'Maximum Subarray', relation: 'variation_of', pattern: 'the same running best sum without removals' },
    { number: 1749, title: 'Maximum Absolute Sum of Any Subarray', relation: 'similar_to', pattern: 'a running best sum' },
  ],
  code: `def max_sum_after_removal(nums):
    best = float("-inf")
    for value in set(nums):
        kept = [x for x in nums if x != value]
        # Kadane over the array with every copy of value removed
        cur = 0
        for x in kept:
            cur = max(x, cur + x)
            best = max(best, cur)
    return best if best != float("-inf") else 0
`,
  commonChanges: [
    { name: 'Removal set', text: 'Remove a different group of values; the Kadane scan stays.' },
  ],
  patterns: [
    { name: 'Kadane scan', text: 'Track the best sum ending at each position.' },
  ],
};
