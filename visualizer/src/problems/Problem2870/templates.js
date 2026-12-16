// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a frequency split: each value with count c takes operations for groups of 2 and 3, and an impossible count gives -1.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'count values with a dictionary' },
  { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'shares the same core scan or search' },
];

const CODE = `from collections import Counter

def min_operations_to_empty(nums):
    ops = 0
    for c in Counter(nums).values():
        if c == 1:
            return -1                   # a single copy cannot be removed in a group
        ops += -(-c // 3)               # ceiling division: groups of 3 first, then one more if needed
    return ops
`;

export const template = {
  category: 'Counting',
  pattern: 'Group counts by size',
  templateName: 'frequency-group-cover',
  title: 'Minimum number of operations to make array empty',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Group sizes', text: 'Change the allowed group sizes; the cover per count changes with them.' },
    { name: 'Impossible case', text: 'Return -1 as soon as a count cannot be covered.' },
  ],
  patterns: [
    { name: 'Count first', text: 'Each distinct value is handled by its frequency.' },
    { name: 'Cover with groups', text: 'Use the largest allowed group first to keep the count low.' },
  ],
};
