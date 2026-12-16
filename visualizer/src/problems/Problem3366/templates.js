// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy on sorted values: pair the smallest with the largest so the total stays minimal.

export const template = {
  category: 'Greedy',
  pattern: 'Sorted pairing',
  templateName: 'sorted-pair-sum',
  title: 'Minimum array sum',
  similarProblems: [
    { number: 1464, title: 'Maximum Product of Two Elements in an Array', relation: 'similar_to', pattern: 'sorted extremes decide the best pair' },
    { number: 561, title: 'Array Partition', relation: 'similar_to', pattern: 'sort and pair neighbours for the best sum' },
  ],
  code: `def min_array_sum(nums):
    values = sorted(nums)
    total = 0
    # pair the smallest with the largest so the larger values are paired with small ones
    i, j = 0, len(values) - 1
    while i < j:
        total += min(values[i], values[j])
        i += 1
        j -= 1
    return total
`,
  commonChanges: [
    { name: 'Pairing', text: 'Change the pairing rule when the sum should use neighbours instead.' },
  ],
  patterns: [
    { name: 'Sorted extremes', text: 'Pairing extremes spreads the values evenly across the sum.' },
  ],
};
