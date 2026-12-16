// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the prefix-sum count: count subarrays whose sum meets a condition by storing earlier prefixes.

const SIMILAR = [
  { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'count earlier prefixes with a matching sum' },
  { number: 974, title: 'Subarray Sums Divisible by K', relation: 'similar_to', pattern: 'count earlier prefixes with a matching remainder' },
];

const CODE = `from collections import Counter

def count_matching_digit_subarrays(digits, x):
    seen = Counter({0: 1})
    total = 0
    count = 0
    for d in digits:
        total += d
        count += seen[total - x]
        seen[total] += 1
    return count
`;

export const template = {
  category: 'Prefix Sums',
  pattern: 'Count earlier matching prefixes',
  templateName: 'prefix-count-map',
  title: 'Count valid subarrays with matching digit sums',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target', text: 'Change the value that the earlier prefix must match.' },
    { name: 'Remainder', text: 'Store prefixes by remainder when the condition is modular.' },
    { name: 'Start and end digit', text: 'Add a check on the first and last digit before counting.' },
  ],
  patterns: [
    { name: 'Prefix map', text: 'Count each prefix once and look up the needed earlier value.' },
    { name: 'One pass', text: 'Update the map as the scan moves right.' },
    { name: 'Seed value', text: 'Seed the map with an empty prefix so subarrays from the start count.' },
  ],
};
