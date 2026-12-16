// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy left-to-right pass: divide each value by its smallest divisor that keeps the array non-decreasing.

export const template = {
  category: 'Greedy',
  pattern: 'Divide by smallest divisor from the right',
  templateName: 'divide-to-sorted-greedy',
  title: 'Minimum division operations to make array non decreasing',
  similarProblems: [
    { number: 2367, title: 'Number of Arithmetic Triplets', relation: 'similar_to', pattern: 'scan a sorted order with a simple rule' },
    { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'one pass with a stored value' },
  ],
  code: `def min_divisions(nums):
    def smallest_prime_factor(x):
        for d in range(2, int(x ** 0.5) + 1):
            if x % d == 0:
                return d
        return x

    ops = 0
    # walk right to left: each value must not exceed the value to its right after division
    for i in range(len(nums) - 2, -1, -1):
        if nums[i] > nums[i + 1]:
            p = smallest_prime_factor(nums[i])
            if p > nums[i + 1]:
                return -1
            nums[i] = p
            ops += 1
    return ops
`,
  commonChanges: [
    { name: 'Operation', text: 'Change the division rule; the right-to-left pass stays the same.' },
  ],
  patterns: [
    { name: 'Right to left', text: 'Fixing values from the right keeps the rest of the array unchanged.' },
  ],
};
