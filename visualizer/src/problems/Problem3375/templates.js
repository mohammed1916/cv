// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy from the smallest value: each operation lifts all values that are below k to a level, counting distinct levels.

export const template = {
  category: 'Greedy',
  pattern: 'Count distinct values above the target',
  templateName: 'distinct-level-count',
  title: 'Minimum operations to make array values equal to K',
  similarProblems: [
    { number: 2341, title: 'Maximum Number of Pairs in Array', relation: 'similar_to', pattern: 'count distinct values' },
    { number: 453, title: 'Minimum Moves to Equal Array Elements', relation: 'similar_to', pattern: 'count the moves needed to reach a common value' },
  ],
  code: `def min_operations(nums, k):
    # every value above k must be lowered; each distinct value above k costs one operation
    if any(v < k for v in nums):
        return -1
    distinct = {v for v in nums if v > k}
    return len(distinct)
`,
  commonChanges: [
    { name: 'Operation', text: 'Change the operation rule; counting the distinct levels stays.' },
  ],
  patterns: [
    { name: 'Distinct levels', text: 'Each distinct level above the target needs one operation.' },
  ],
};
