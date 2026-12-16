// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `from collections import defaultdict

def count_boundary_max(nums):
    total = 0
    positions = defaultdict(list)       # value -> indices where it occurs
    for i, v in enumerate(nums):
        positions[v].append(i)
    for v, idx in positions.items():
        # for each pair of occurrences, count subarrays where both ends equal the maximum
        for a in range(len(idx)):
            for b in range(a, len(idx)):
                lo, hi = idx[a], idx[b]
                if all(nums[k] <= v for k in range(lo, hi + 1)):
                    total += 1
    return total
`;

export const template = {
  category: 'Monotonic Stack',
  pattern: 'Count by largest boundary',
  templateName: 'boundary-max-count',
  title: 'Count subarrays where boundary elements are maximum',
  similarProblems: [
    { number: 907, title: 'Sum of Subarray Minimums', relation: 'similar_to', pattern: 'monotonic stack to find each value reach' },
    { number: 2104, title: 'Sum of Subarray Ranges', relation: 'similar_to', pattern: 'count subarrays where an element is the extreme' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Both ends maximum', text: 'Only the ends of the subarray need to equal the max; a map from value to count handles this.' },
    { name: 'Minimum instead', text: 'Flip the comparison to count subarrays whose ends are the minimum.' },
  ],
  patterns: [
    { name: 'Stack of values', text: 'Keep a decreasing stack with counts of equal values.' },
    { name: 'Count pairs', text: 'Each time a value is pushed, it pairs with equal values on the stack to make subarrays.' },
  ],
};
