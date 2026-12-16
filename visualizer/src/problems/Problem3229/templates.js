// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the difference-array greedy: each element must change by a fixed delta, so track the running offset.

export const template = {
  category: 'Greedy',
  pattern: 'Difference of consecutive targets',
  templateName: 'target-difference-walk',
  title: 'Minimum operations to make array equal to target',
  similarProblems: [
    { number: 1526, title: 'Minimum Number of Increments on Subarrays to Form a Target Array', relation: 'variation_of', pattern: 'sum the positive rises between consecutive target values' },
    { number: 1094, title: 'Car Pooling', relation: 'similar_to', pattern: 'a difference array tracks net change across positions' },
  ],
  code: `def min_operations(nums, target):
    # the cost is the total rise of the needed change between neighbours
    need_prev = 0
    total = 0
    for x, t in zip(nums, target):
        need = t - x
        if need * need_prev < 0:
            total += abs(need)
        elif abs(need) > abs(need_prev):
            total += abs(need) - abs(need_prev)
        need_prev = need
    return total
`,
  commonChanges: [
    { name: 'Operation type', text: 'If an operation adds to a range, keep the difference walk and count only the rises.' },
    { name: 'Sign rule', text: 'A sign flip starts a new cost; keep that rule when the operation allows negatives.' },
  ],
  patterns: [
    { name: 'Difference walk', text: 'Only the change between neighbours decides how many operations are needed.' },
  ],
};
