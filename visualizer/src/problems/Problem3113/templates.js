// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the monotonic stack count: for each element, count subarrays where it is the largest boundary value.

const SIMILAR = [
  { number: 907, title: 'Sum of Subarray Minimums', relation: 'similar_to', pattern: 'monotonic stack gives how far each value dominates' },
];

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
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Boundary', text: 'Change the boundary test to the rule in the statement.' },
    { name: 'Faster', text: 'Replace the inner scan with a monotonic stack when the input is large.' },
  ],
  patterns: [
    { name: 'Group by value', text: 'Subarrays are counted by the value they are bounded by.' },
    { name: 'Dominance range', text: 'A value only counts where no larger value sits between the ends.' },
  ],
};
