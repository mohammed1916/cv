// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts the subarrays that satisfy the good condition with a sliding window and a count map.

const SIMILAR = [
  { number: 1248, title: 'Count Number of Nice Subarrays', relation: 'similar_to', pattern: 'count windows that meet a condition with a prefix count' },
];

const CODE = `from collections import Counter

def count_good_subarrays(nums, k):
    seen = Counter({0: 1})
    prefix = 0
    total = 0
    for x in nums:
        prefix += 1 if x % 2 else 0
        total += seen[prefix - k]
        seen[prefix] += 1
    return total
`;

export const template = {
  category: 'Prefix Hashing',
  pattern: 'Count prefix differences',
  templateName: 'prefix-difference-count',
  title: 'Count good subarrays',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Good condition', text: 'Change the prefix value to the quantity the condition uses.' },
    { name: 'Target', text: 'Change the difference to the target in the statement.' },
  ],
  patterns: [
    { name: 'Prefix difference', text: 'A subarray meets the target when two prefixes differ by the target.' },
    { name: 'Count map', text: 'A count map gives every match in one pass.' },
  ],
};
