// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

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
  similarProblems: [
    { number: 2244, title: "Minimum Rounds to Complete All Tasks", relation: "variation_of", pattern: "same rule of groups of two or three per equal value" },
    { number: 347, title: "Top K Frequent Elements", relation: "similar_to", pattern: "count occurrences with a frequency map" },
    { number: 1207, title: "Unique Number of Occurrences", relation: "similar_to", pattern: "compare frequency counts" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Group sizes", text: "Change the allowed group sizes; the cover per count changes with them." },
    { name: "Impossible case", text: "Return -1 as soon as a count cannot be covered." },
  ],
  patterns: [
    { name: "Count first", text: "Each distinct value is handled by its frequency." },
    { name: "Cover with groups", text: "Use the largest allowed group first to keep the count low." },
    { name: "Ceil of three", text: "Use ceil(c / 3): it covers remainders 0, 1 and 2 because 4 = 2+2 and 5 = 3+2." },
  ],
};
