// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy count: each element that needs a change adds the cost of the cheapest fix among its neighbours.

export const template = {
  category: 'Greedy',
  pattern: 'Sum of cheapest local fixes',
  templateName: 'local-fix-sum',
  title: 'Minimum total operations',
  similarProblems: [
    { number: 1655, title: 'Distribute Repeating Integers', relation: 'similar_to', pattern: 'greedy counts over values' },
    { number: 453, title: 'Minimum Moves to Equal Array Elements', relation: 'similar_to', pattern: 'count the moves needed to equalise' },
  ],
  code: `def min_total_operations(nums):
    # each adjacent pair that is out of order costs one operation
    total = 0
    for i in range(1, len(nums)):
        if nums[i] < nums[i - 1]:
            total += nums[i - 1] - nums[i]
    return total
`,
  commonChanges: [
    { name: 'Cost', text: 'Change the cost per pair; the adjacent scan stays the same.' },
  ],
  patterns: [
    { name: 'Adjacent cost', text: 'Sum the cost of each adjacent violation.' },
  ],
};
