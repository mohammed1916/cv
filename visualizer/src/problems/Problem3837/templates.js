// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps, for each value, the positions where it appeared so a delayed count is a lookup.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a hash map from each value to earlier positions' },
];

const CODE = `from collections import defaultdict
from bisect import bisect_left

def delayed_equal_count(nums, delay):
    where = defaultdict(list)
    for i, x in enumerate(nums):
        where[x].append(i)
    result = []
    for i, x in enumerate(nums):
        pos = where[x]
        lo = bisect_left(pos, i - delay)
        result.append(sum(1 for p in pos[lo:] if p < i))
    return result
`;

export const template = {
  category: 'Hashing',
  pattern: 'Positions per value',
  templateName: 'positions-per-value',
  title: 'Delayed count of equal elements',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Delay rule', text: 'Change the window of earlier positions to the delay in the statement.' },
    { name: 'Count', text: 'Use a prefix count or a binary search to avoid the inner loop when the input is large.' },
  ],
  patterns: [
    { name: 'Position lists', text: 'Each value keeps the sorted positions it appears at.' },
    { name: 'Range by search', text: 'A binary search finds the earliest position inside the delay window.' },
  ],
};
